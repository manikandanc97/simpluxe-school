import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import type { PrismaService } from '../database/prisma.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { ClassesService } from './classes.service.js';

const schoolId = '22222222-2222-4222-8222-222222222222';
const otherSchoolId = '33333333-3333-4333-8333-333333333333';
const userId = '11111111-1111-4111-8111-111111111111';
const academicYearId = '44444444-4444-4444-8444-444444444444';
const classId = '55555555-5555-4555-8555-555555555555';
const sectionId = '66666666-6666-4666-8666-666666666666';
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

function classRecord(overrides: Record<string, unknown> = {}) {
  return {
    id: classId,
    name: 'Grade 1',
    displayOrder: 1,
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

function sectionRecord(overrides: Record<string, unknown> = {}) {
  return {
    id: sectionId,
    academicYearId,
    classId,
    name: 'A',
    capacity: 30,
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

function setup(overrides: Record<string, unknown> = {}) {
  const tx = {
    academicYear: {
      findMany: vi.fn().mockResolvedValue([]),
      findFirst: vi.fn().mockResolvedValue({ id: academicYearId }),
    },
    class: {
      findMany: vi.fn().mockResolvedValue([]),
      findFirst: vi.fn().mockResolvedValue(null),
      create: vi.fn().mockResolvedValue(classRecord()),
      update: vi.fn().mockResolvedValue(classRecord()),
      delete: vi.fn().mockResolvedValue(classRecord()),
    },
    section: {
      findMany: vi.fn().mockResolvedValue([]),
      findFirst: vi.fn().mockResolvedValue(null),
      count: vi.fn().mockResolvedValue(0),
      create: vi.fn().mockResolvedValue(sectionRecord()),
      update: vi.fn().mockResolvedValue(sectionRecord()),
      delete: vi.fn().mockResolvedValue(sectionRecord()),
    },
    studentEnrollment: {
      groupBy: vi.fn().mockResolvedValue([]),
      count: vi.fn().mockResolvedValue(0),
    },
    teacherSectionAssignment: {
      count: vi.fn().mockResolvedValue(0),
    },
    auditLog: {
      create: vi.fn().mockResolvedValue({ id: 'audit-id' }),
    },
    ...overrides,
  };

  const runInTenantTransaction = vi.fn(
    async (
      context: unknown,
      fn: (transaction: typeof tx) => Promise<unknown>,
    ) => fn(tx),
  );
  const prisma = { runInTenantTransaction } as unknown as PrismaService;
  return {
    service: new ClassesService(prisma),
    runInTenantTransaction,
    tx,
  };
}

describe('ClassesService', () => {
  it('rejects users without the School Admin role', async () => {
    const { service, runInTenantTransaction } = setup();
    await expect(
      service.list({ ...tenant, activeRoles: ['TEACHER'] }),
    ).rejects.toThrow(ForbiddenException);
    expect(runInTenantTransaction).not.toHaveBeenCalled();
  });

  it('defaults to the current academic year and aggregates real section and student counts', async () => {
    const { service, runInTenantTransaction, tx } = setup();
    const prevYearId = '77777777-7777-4777-8777-777777777777';
    tx.academicYear.findMany.mockResolvedValue([
      { id: academicYearId, name: '2026-2027', isCurrent: true },
      { id: prevYearId, name: '2025-2026', isCurrent: false },
    ]);
    tx.class.findMany.mockResolvedValue([classRecord()]);
    tx.section.findMany.mockResolvedValue([sectionRecord()]);
    tx.studentEnrollment.groupBy.mockResolvedValue([
      { sectionId, _count: { _all: 18 } },
    ]);

    const result = await service.list(tenant);

    expect(result.selectedAcademicYearId).toBe(academicYearId);
    expect(result.summary).toEqual({
      totalClasses: 1,
      totalSections: 1,
      totalEnrolledStudents: 18,
    });
    expect(result.items[0]).toMatchObject({
      id: classId,
      name: 'Grade 1',
      sectionCount: 1,
      enrolledStudentCount: 18,
    });
    expect(result.items[0].sections[0].enrolledStudentCount).toBe(18);
    expect(runInTenantTransaction).toHaveBeenCalledWith(
      { userId, schoolId, isSuperAdmin: false },
      expect.any(Function),
    );
  });

  it('creates, updates, and deletes a class with audit events', async () => {
    const { service, tx } = setup();

    const created = await service.createClass(tenant, {
      name: 'Grade 1',
      displayOrder: 1,
    });
    expect(created.name).toBe('Grade 1');
    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          schoolId,
          action: 'CLASS_CREATED',
          entityType: 'class',
          entityId: classId,
        }),
      }),
    );

    tx.class.findFirst
      .mockResolvedValueOnce(classRecord())
      .mockResolvedValueOnce(null);
    tx.class.update.mockResolvedValueOnce(
      classRecord({ name: 'Grade 1A', displayOrder: 2 }),
    );
    const updated = await service.updateClass(tenant, classId, {
      name: 'Grade 1A',
      displayOrder: 2,
    });
    expect(updated.name).toBe('Grade 1A');
    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          action: 'CLASS_UPDATED',
          entityType: 'class',
        }),
      }),
    );

    tx.class.findFirst.mockResolvedValueOnce(classRecord());
    const deleted = await service.deleteClass(tenant, classId);
    expect(deleted).toEqual({ deleted: true, id: classId });
    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          action: 'CLASS_DELETED',
          entityType: 'class',
        }),
      }),
    );
  });

  it('rejects duplicate class names and prevents deleting classes with sections', async () => {
    const duplicate = setup();
    duplicate.tx.class.findFirst.mockResolvedValueOnce({ id: classId });
    await expect(
      duplicate.service.createClass(tenant, { name: 'Grade 1', displayOrder: 1 }),
    ).rejects.toThrow(ConflictException);

    const inUse = setup();
    inUse.tx.class.findFirst.mockResolvedValueOnce(classRecord());
    inUse.tx.section.count.mockResolvedValueOnce(2);
    await expect(inUse.service.deleteClass(tenant, classId)).rejects.toThrow(
      ConflictException,
    );
    expect(inUse.tx.class.delete).not.toHaveBeenCalled();
  });

  it('creates, updates, and deletes a section with validation and audit events', async () => {
    const { service, tx } = setup();
    tx.class.findFirst.mockResolvedValueOnce(classRecord());
    tx.academicYear.findFirst.mockResolvedValueOnce({ id: academicYearId });

    const created = await service.createSection(tenant, classId, {
      academicYearId,
      name: 'A',
      capacity: 30,
    });
    expect(created.name).toBe('A');
    expect(created.enrolledStudentCount).toBe(0);
    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          schoolId,
          action: 'SECTION_CREATED',
          entityType: 'section',
          entityId: sectionId,
        }),
      }),
    );

    tx.section.findFirst
      .mockResolvedValueOnce(sectionRecord())
      .mockResolvedValueOnce(null);
    tx.studentEnrollment.count.mockResolvedValueOnce(10);
    tx.section.update.mockResolvedValueOnce(
      sectionRecord({ name: 'B', capacity: 35 }),
    );
    const updated = await service.updateSection(tenant, sectionId, {
      name: 'B',
      capacity: 35,
    });
    expect(updated.name).toBe('B');
    expect(updated.enrolledStudentCount).toBe(10);

    tx.section.findFirst.mockResolvedValueOnce(sectionRecord());
    tx.studentEnrollment.count.mockResolvedValueOnce(0);
    tx.teacherSectionAssignment.count.mockResolvedValueOnce(0);
    const deleted = await service.deleteSection(tenant, sectionId);
    expect(deleted).toEqual({ deleted: true, id: sectionId });
    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          action: 'SECTION_DELETED',
          entityType: 'section',
        }),
      }),
    );
  });

  it('rejects duplicate section names, capacity below enrolled count, and deleting referenced sections', async () => {
    const duplicate = setup();
    duplicate.tx.class.findFirst.mockResolvedValueOnce(classRecord());
    duplicate.tx.academicYear.findFirst.mockResolvedValueOnce({
      id: academicYearId,
    });
    duplicate.tx.section.findFirst.mockResolvedValueOnce({ id: sectionId });
    await expect(
      duplicate.service.createSection(tenant, classId, {
        academicYearId,
        name: 'A',
        capacity: 30,
      }),
    ).rejects.toThrow(ConflictException);

    const lowCapacity = setup();
    lowCapacity.tx.section.findFirst.mockResolvedValueOnce(sectionRecord());
    lowCapacity.tx.studentEnrollment.count.mockResolvedValueOnce(25);
    await expect(
      lowCapacity.service.updateSection(tenant, sectionId, { capacity: 20 }),
    ).rejects.toThrow(BadRequestException);

    const enrolled = setup();
    enrolled.tx.section.findFirst.mockResolvedValueOnce(sectionRecord());
    enrolled.tx.studentEnrollment.count.mockResolvedValueOnce(1);
    await expect(
      enrolled.service.deleteSection(tenant, sectionId),
    ).rejects.toThrow(ConflictException);
    expect(enrolled.tx.section.delete).not.toHaveBeenCalled();

    const assigned = setup();
    assigned.tx.section.findFirst.mockResolvedValueOnce(sectionRecord());
    assigned.tx.teacherSectionAssignment.count.mockResolvedValueOnce(1);
    await expect(
      assigned.service.deleteSection(tenant, sectionId),
    ).rejects.toThrow(ConflictException);
    expect(assigned.tx.section.delete).not.toHaveBeenCalled();
  });

  it('enforces cross-school isolation on reads and mutations', async () => {
    const otherTenant: TenantContext = {
      ...tenant,
      activeSchoolId: otherSchoolId,
    };
    const { service, runInTenantTransaction, tx } = setup();

    await expect(service.list(otherTenant, academicYearId)).rejects.toThrow(
      NotFoundException,
    );
    expect(runInTenantTransaction).toHaveBeenCalledWith(
      { userId, schoolId: otherSchoolId, isSuperAdmin: false },
      expect.any(Function),
    );
    expect(tx.academicYear.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { schoolId: otherSchoolId } }),
    );

    tx.class.findFirst.mockResolvedValueOnce(null);
    await expect(
      service.updateClass(otherTenant, classId, { name: 'Hacked' }),
    ).rejects.toThrow(NotFoundException);

    tx.section.findFirst.mockResolvedValueOnce(null);
    await expect(service.deleteSection(otherTenant, sectionId)).rejects.toThrow(
      NotFoundException,
    );
  });
});
