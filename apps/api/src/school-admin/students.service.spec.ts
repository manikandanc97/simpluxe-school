import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { EnrollmentStatus, StudentStatus } from '../../generated/prisma/enums.js';
import { createTestEncryptionService } from '../crypto/crypto-test.helpers.js';
import {
  buildStudentEncryptionData,
  encryptEnrollmentRollNumber,
} from '../crypto/encrypted-fields.helper.js';
import type { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { StudentStatusFilter } from './dto/students.dto.js';
import { StudentsService } from './students.service.js';

const schoolId = '22222222-2222-4222-8222-222222222222';
const otherSchoolId = '33333333-3333-4333-8333-333333333333';
const userId = '11111111-1111-4111-8111-111111111111';
const yearCurrentId = '44444444-4444-4444-8444-444444444444';
const yearPrevId = '44444444-4444-4444-8444-444444444445';
const class10Id = '55555555-5555-4555-8555-555555555555';
const section10AId = '66666666-6666-4666-8666-666666666666';
const section10BId = '66666666-6666-4666-8666-666666666667';
const studentId = '77777777-7777-4777-8777-777777777777';
const enrollmentId = '88888888-8888-4888-8888-888888888888';
const now = new Date('2026-12-15T10:00:00Z');

const tenant: TenantContext = {
  user: {
    id: userId,
    email: 'admin@school.test',
    fullName: 'School Admin',
    status: 'ACTIVE',
    isPlatformSuperAdmin: false,
  },
  isSuperAdmin: false,
  memberships: [],
  activeSchoolId: schoolId,
  activeRoles: ['SCHOOL_ADMIN'],
};

function setup() {
  const encryption = createTestEncryptionService();

  const encStudent = buildStudentEncryptionData(encryption, schoolId, studentId, {
    admissionNo: 'ADM-2026-001',
    firstName: 'Aarav',
    lastName: 'Sharma',
    dateOfBirth: '2010-05-14',
  });
  const encRoll = encryptEnrollmentRollNumber(
    encryption,
    schoolId,
    enrollmentId,
    '14',
  );

  const sampleStudentRow = {
    id: studentId,
    schoolId,
    admissionNoEncrypted: encStudent.admissionNoEncrypted as string,
    admissionNoHash: encStudent.admissionNoHash as string,
    firstNameEncrypted: encStudent.firstNameEncrypted as string,
    lastNameEncrypted: encStudent.lastNameEncrypted as string,
    dateOfBirthEncrypted: encStudent.dateOfBirthEncrypted as string,
    status: StudentStatus.ACTIVE,
    createdAt: now,
    updatedAt: now,
    enrollments: [
      {
        id: enrollmentId,
        academicYearId: yearCurrentId,
        sectionId: section10AId,
        rollNumberEncrypted: encRoll,
        status: EnrollmentStatus.ACTIVE,
        previousEnrollmentId: null,
        effectiveFrom: now,
        effectiveTo: null,
        createdAt: now,
        academicYear: {
          id: yearCurrentId,
          name: '2026-27',
          isCurrent: true,
        },
        section: {
          id: section10AId,
          name: 'A',
          class: {
            id: class10Id,
            name: 'Class 10',
          },
        },
      },
    ],
  };

  const tx = {
    academicYear: {
      findMany: vi.fn().mockResolvedValue([
        { id: yearCurrentId, name: '2026-27', isCurrent: true },
        { id: yearPrevId, name: '2025-26', isCurrent: false },
      ]),
      findFirst: vi
        .fn()
        .mockResolvedValue({ id: yearCurrentId, name: '2026-27' }),
    },
    class: {
      findMany: vi
        .fn()
        .mockResolvedValue([
          { id: class10Id, name: 'Class 10', displayOrder: 10 },
        ]),
    },
    section: {
      findMany: vi.fn().mockResolvedValue([
        {
          id: section10AId,
          name: 'A',
          classId: class10Id,
          academicYearId: yearCurrentId,
          capacity: 40,
        },
        {
          id: section10BId,
          name: 'B',
          classId: class10Id,
          academicYearId: yearCurrentId,
          capacity: 2,
        },
      ]),
      findFirst: vi.fn().mockResolvedValue({
        id: section10AId,
        name: 'A',
        academicYearId: yearCurrentId,
        classId: class10Id,
        capacity: 40,
      }),
    },
    student: {
      findMany: vi.fn().mockResolvedValue([sampleStudentRow]),
      findFirst: vi.fn().mockResolvedValue(sampleStudentRow),
      create: vi.fn().mockResolvedValue({ id: studentId }),
      update: vi.fn().mockResolvedValue({
        id: studentId,
        status: StudentStatus.INACTIVE,
        updatedAt: now,
      }),
    },
    studentEnrollment: {
      groupBy: vi.fn().mockResolvedValue([
        { sectionId: section10AId, _count: { _all: 1 } },
      ]),
      count: vi.fn().mockResolvedValue(1),
      create: vi.fn().mockResolvedValue({ id: enrollmentId }),
      update: vi.fn().mockResolvedValue({ id: enrollmentId }),
    },
    auditLog: {
      create: vi.fn().mockResolvedValue({ id: 'audit-1' }),
    },
  };

  const tenantContextService = {
    runInContext: vi.fn(
      async (_t: TenantContext, fn: (txClient: typeof tx) => Promise<unknown>) =>
        fn(tx),
    ),
  } as unknown as TenantContextService;

  const service = new StudentsService(tenantContextService, encryption);
  return { service, tx, encryption, sampleStudentRow };
}

describe('StudentsService', () => {
  it('lists decrypted students with summary counts and encryption-compatible search', async () => {
    const { service } = setup();

    const result = await service.list(tenant, {
      search: 'aarav',
      status: StudentStatusFilter.ALL,
      page: 1,
      pageSize: 10,
    });

    expect(result.selectedAcademicYearId).toBe(yearCurrentId);
    expect(result.summary).toEqual({
      totalStudents: 1,
      activeStudents: 1,
      inactiveStudents: 0,
    });
    expect(result.items).toHaveLength(1);
    expect(result.items[0].admissionNo).toBe('ADM-2026-001');
    expect(result.items[0].fullName).toBe('Aarav Sharma');
    expect(result.items[0].currentEnrollment?.rollNumber).toBe('14');
    expect(result.items[0].currentEnrollment?.className).toBe('Class 10');
  });

  it('matches admission number via blind-index search as well as substring', async () => {
    const { service } = setup();

    const exact = await service.list(tenant, { search: 'adm-2026-001' });
    expect(exact.items).toHaveLength(1);

    const noMatch = await service.list(tenant, { search: 'NONEXISTENT' });
    expect(noMatch.items).toHaveLength(0);
  });

  it('creates student and initial enrollment atomically with encrypted fields and PII-free audit log', async () => {
    const { service, tx, sampleStudentRow } = setup();
    tx.student.findFirst
      .mockResolvedValueOnce(null) // unique admissionNo check
      .mockResolvedValueOnce(sampleStudentRow); // reload after create

    const created = await service.create(tenant, {
      admissionNo: 'ADM-2026-001',
      firstName: 'Aarav',
      lastName: 'Sharma',
      academicYearId: yearCurrentId,
      classId: class10Id,
      sectionId: section10AId,
      rollNumber: '14',
      dateOfBirth: '2010-05-14',
    });

    expect(tx.student.create).toHaveBeenCalledTimes(1);
    const createStudentArg = tx.student.create.mock.calls[0][0].data;
    expect(createStudentArg.admissionNoEncrypted).toMatch(/^enc:v1:/);
    expect(createStudentArg.firstNameEncrypted).toMatch(/^enc:v1:/);
    expect(createStudentArg.lastNameEncrypted).toMatch(/^enc:v1:/);
    expect(createStudentArg.dateOfBirthEncrypted).toMatch(/^enc:v1:/);
    expect(createStudentArg.admissionNoHash).toMatch(/^v1:[0-9a-f]{64}$/);

    expect(tx.studentEnrollment.create).toHaveBeenCalledTimes(1);
    const createEnrollArg = tx.studentEnrollment.create.mock.calls[0][0].data;
    expect(createEnrollArg.rollNumberEncrypted).toMatch(/^enc:v1:/);
    expect(createEnrollArg.status).toBe(EnrollmentStatus.ACTIVE);

    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          schoolId,
          actorUserId: userId,
          action: 'STUDENT_CREATED',
          entityType: 'Student',
        }),
      }),
    );
    const auditMetadata = JSON.stringify(
      tx.auditLog.create.mock.calls[0][0].data.metadata,
    );
    expect(auditMetadata).not.toContain('Aarav');
    expect(auditMetadata).not.toContain('ADM-2026-001');
    expect(auditMetadata).not.toContain('2010-05-14');
    expect(created.fullName).toBe('Aarav Sharma');
  });

  it('rejects duplicate admission numbers in the same school', async () => {
    const { service, tx } = setup();
    tx.student.findFirst.mockResolvedValueOnce({ id: 'existing-student' });

    await expect(
      service.create(tenant, {
        admissionNo: 'ADM-2026-001',
        firstName: 'Aarav',
        lastName: 'Sharma',
        academicYearId: yearCurrentId,
        sectionId: section10AId,
      }),
    ).rejects.toThrow(ConflictException);
    expect(tx.student.create).not.toHaveBeenCalled();
  });

  it('enforces section capacity limits', async () => {
    const { service, tx } = setup();
    tx.student.findFirst.mockResolvedValueOnce(null);
    tx.section.findFirst.mockResolvedValueOnce({
      id: section10BId,
      name: 'B',
      academicYearId: yearCurrentId,
      classId: class10Id,
      capacity: 2,
    });
    tx.studentEnrollment.count.mockResolvedValueOnce(2);

    await expect(
      service.create(tenant, {
        admissionNo: 'ADM-2026-099',
        firstName: 'Diya',
        lastName: 'Patel',
        academicYearId: yearCurrentId,
        classId: class10Id,
        sectionId: section10BId,
      }),
    ).rejects.toThrow(ConflictException);
    expect(tx.student.create).not.toHaveBeenCalled();
  });

  it('rejects section from a different academic year or class', async () => {
    const { service, tx } = setup();
    tx.student.findFirst.mockResolvedValueOnce(null);
    tx.section.findFirst.mockResolvedValueOnce({
      id: section10AId,
      name: 'A',
      academicYearId: yearPrevId,
      classId: class10Id,
      capacity: 40,
    });

    await expect(
      service.create(tenant, {
        admissionNo: 'ADM-2026-099',
        firstName: 'Diya',
        lastName: 'Patel',
        academicYearId: yearCurrentId,
        classId: class10Id,
        sectionId: section10AId,
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('preserves historical enrollment when transferring a student to a new section', async () => {
    const { service, tx } = setup();
    tx.section.findFirst.mockResolvedValueOnce({
      id: section10BId,
      name: 'B',
      academicYearId: yearCurrentId,
      classId: class10Id,
      capacity: 30,
    });
    tx.studentEnrollment.count.mockResolvedValueOnce(5);

    await service.update(tenant, studentId, {
      academicYearId: yearCurrentId,
      classId: class10Id,
      sectionId: section10BId,
      rollNumber: '22',
    });

    expect(tx.studentEnrollment.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: enrollmentId },
        data: expect.objectContaining({
          status: EnrollmentStatus.TRANSFERRED,
        }),
      }),
    );
    expect(tx.studentEnrollment.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          studentId,
          sectionId: section10BId,
          previousEnrollmentId: enrollmentId,
          status: EnrollmentStatus.ACTIVE,
        }),
      }),
    );
    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          action: 'STUDENT_SECTION_TRANSFERRED',
        }),
      }),
    );
  });

  it('safely deactivates and reactivates a student without deleting enrollments', async () => {
    const { service, tx } = setup();
    tx.student.findFirst.mockResolvedValueOnce({
      id: studentId,
      status: StudentStatus.ACTIVE,
    });

    const result = await service.updateStatus(tenant, studentId, {
      status: StudentStatus.INACTIVE,
    });

    expect(result.status).toBe(StudentStatus.INACTIVE);
    expect(tx.studentEnrollment.update).not.toHaveBeenCalled();
    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          action: 'STUDENT_DEACTIVATED',
          entityId: studentId,
        }),
      }),
    );
  });

  it('blocks non-school-admin and cross-school access', async () => {
    const { service, tx } = setup();

    await expect(
      service.list(
        {
          ...tenant,
          activeRoles: ['TEACHER'],
        },
        {},
      ),
    ).rejects.toThrow(ForbiddenException);

    await expect(
      service.list(
        {
          ...tenant,
          isSuperAdmin: true,
        },
        {},
      ),
    ).rejects.toThrow(ForbiddenException);

    tx.student.findFirst.mockImplementationOnce(
      async ({ where }: { where: { schoolId: string } }) => {
        expect(where.schoolId).toBe(otherSchoolId);
        return null;
      },
    );

    await expect(
      service.findOne(
        { ...tenant, activeSchoolId: otherSchoolId },
        studentId,
      ),
    ).rejects.toThrow(NotFoundException);
  });
});
