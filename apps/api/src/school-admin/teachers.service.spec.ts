import {
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import {
  MembershipRole,
  MembershipStatus,
  UserStatus,
} from '../../generated/prisma/enums.js';
import { SupabaseClientsService } from '../auth/supabase-clients.service.js';
import {
  createTestEncryptionService,
  mockEncryptedUserFields,
} from '../crypto/crypto-test.helpers.js';
import { encryptTeacherEmployeeId } from '../crypto/encrypted-fields.helper.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { TeacherStatusFilter } from './dto/teachers.dto.js';
import { TeachersService } from './teachers.service.js';

const schoolId = '22222222-2222-4222-8222-222222222222';
const otherSchoolId = '99999999-9999-4999-8999-999999999999';
const actorId = '11111111-1111-4111-8111-111111111111';
const userId = '33333333-3333-4333-8333-333333333333';
const membershipId = '44444444-4444-4444-8444-444444444444';
const academicYearId = '55555555-5555-4555-8555-555555555555';
const sectionId = '66666666-6666-4666-8666-666666666666';
const classId = '77777777-7777-4777-8777-777777777777';
const assignmentId = '88888888-8888-4888-8888-888888888888';
const now = new Date('2026-12-15T10:00:00Z');

const schoolAdminTenant: TenantContext = {
  user: {
    id: actorId,
    email: 'admin@school.test',
    fullName: 'School Admin',
    status: UserStatus.ACTIVE,
    isPlatformSuperAdmin: false,
  },
  isSuperAdmin: false,
  memberships: [
    {
      membershipId: 'aaaa1111-1111-4111-8111-111111111111',
      schoolId,
      schoolName: 'Demo School',
      schoolCode: 'DEMO',
      role: MembershipRole.SCHOOL_ADMIN,
      status: MembershipStatus.ACTIVE,
    },
  ],
  activeSchoolId: schoolId,
  activeRoles: [MembershipRole.SCHOOL_ADMIN],
};

function harness(tx: Record<string, any>, encryption = createTestEncryptionService()) {
  const createUser = vi.fn();
  const deleteUser = vi.fn();
  const runInContext = vi.fn(async (_tenant, callback) => callback(tx));
  const service = new TeachersService(
    { runInContext } as unknown as TenantContextService,
    encryption,
    {
      getAdminClient: () => ({
        auth: { admin: { createUser, deleteUser } },
      }),
    } as unknown as SupabaseClientsService,
  );
  return { service, encryption, createUser, deleteUser, runInContext };
}

describe('TeachersService', () => {
  it('provisions a new teacher with encrypted PII, blind index, fixed TEACHER role, and sanitized audit log', async () => {
    const tx = {
      school: { findUnique: vi.fn().mockResolvedValue({ id: schoolId }) },
      user: {
        findUnique: vi.fn().mockResolvedValue(null),
        create: vi
          .fn()
          .mockImplementation(({ data }) => Promise.resolve({ id: data.id })),
      },
      schoolMembership: {
        findFirst: vi.fn().mockResolvedValue(null),
        create: vi.fn().mockResolvedValue({
          id: membershipId,
          status: MembershipStatus.ACTIVE,
          createdAt: now,
          updatedAt: now,
        }),
      },
      auditLog: { create: vi.fn().mockResolvedValue({ id: 'audit-1' }) },
    };
    const h = harness(tx);
    h.createUser.mockImplementation(async (options) => ({
      data: {
        user: {
          id: userId,
          created_at: new Date().toISOString(),
          user_metadata: options.user_metadata,
        },
      },
      error: null,
    }));

    const result = await h.service.create(schoolAdminTenant, {
      fullName: 'Anita Sharma',
      employeeId: 'TCH-001',
      email: 'Anita.Sharma@Gmail.com',
      phone: '+91 98765 43210',
    });

    expect(h.createUser).toHaveBeenCalledWith(
      expect.objectContaining({
        email: 'anita.sharma@gmail.com',
        email_confirm: true,
      }),
    );
    const userData = tx.user.create.mock.calls[0][0].data;
    expect(userData.emailEncrypted).toMatch(/^enc:v1:/);
    expect(userData.fullNameEncrypted).toMatch(/^enc:v1:/);
    expect(userData.phoneEncrypted).toMatch(/^enc:v1:/);
    expect(JSON.stringify(userData)).not.toContain('Anita Sharma');
    expect(JSON.stringify(userData)).not.toContain('anita.sharma@gmail.com');

    expect(tx.schoolMembership.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        schoolId,
        userId,
        role: MembershipRole.TEACHER,
        status: MembershipStatus.ACTIVE,
        employeeIdEncrypted: expect.stringMatching(/^enc:v1:/),
        employeeIdHash: expect.stringMatching(/^v1:[0-9a-f]{64}$/),
        invitedBy: actorId,
      }),
    });

    const auditMeta = tx.auditLog.create.mock.calls[0][0].data.metadata;
    expect(JSON.stringify(auditMeta)).not.toContain('anita.sharma@gmail.com');
    expect(JSON.stringify(auditMeta)).not.toContain('TCH-001');
    expect(result.provisioning).toBe('PROVISIONED');
    expect(result.employeeId).toBe('TCH-001');
    expect(result.email).toBe('anita.sharma@gmail.com');
  });

  it('reuses an eligible existing account without creating a duplicate identity', async () => {
    const encryption = createTestEncryptionService();
    const encrypted = mockEncryptedUserFields(encryption, userId, {
      email: 'existing.teacher@gmail.com',
      fullName: 'Existing Teacher',
      phone: null,
    });
    const tx = {
      school: { findUnique: vi.fn().mockResolvedValue({ id: schoolId }) },
      user: {
        findUnique: vi.fn().mockResolvedValue({
          id: userId,
          ...encrypted,
          status: UserStatus.ACTIVE,
          isPlatformSuperAdmin: false,
          memberships: [],
        }),
      },
      schoolMembership: {
        findFirst: vi.fn().mockResolvedValue(null),
        create: vi.fn().mockResolvedValue({
          id: membershipId,
          status: MembershipStatus.ACTIVE,
          createdAt: now,
          updatedAt: now,
        }),
      },
      auditLog: { create: vi.fn().mockResolvedValue({ id: 'audit-2' }) },
    };
    const h = harness(tx, encryption);

    const result = await h.service.create(schoolAdminTenant, {
      fullName: 'Ignored Name',
      employeeId: 'TCH-002',
      email: 'existing.teacher@gmail.com',
      phone: null,
    });

    expect(h.createUser).not.toHaveBeenCalled();
    expect(result.provisioning).toBe('EXISTING_USER');
    expect(result.employeeId).toBe('TCH-002');
    expect(result.fullName).toBe('Existing Teacher');
  });

  it('blocks duplicate teacher membership and unauthorized role escalation', async () => {
    const encryption = createTestEncryptionService();
    const encrypted = mockEncryptedUserFields(encryption, userId, {
      email: 'dup@gmail.com',
      fullName: 'Dup Teacher',
    });
    const tx = {
      school: { findUnique: vi.fn().mockResolvedValue({ id: schoolId }) },
      user: {
        findUnique: vi
          .fn()
          .mockResolvedValueOnce({
            id: userId,
            ...encrypted,
            status: UserStatus.ACTIVE,
            isPlatformSuperAdmin: false,
            memberships: [{ id: membershipId }],
          })
          .mockResolvedValueOnce({
            id: userId,
            ...encrypted,
            status: UserStatus.ACTIVE,
            isPlatformSuperAdmin: true,
            memberships: [],
          }),
      },
      schoolMembership: {
        findFirst: vi.fn().mockResolvedValue(null),
      },
    };
    const h = harness(tx, encryption);

    await expect(
      h.service.create(schoolAdminTenant, {
        fullName: 'Dup Teacher',
        employeeId: 'TCH-003',
        email: 'dup@gmail.com',
      }),
    ).rejects.toThrow(ConflictException);

    await expect(
      h.service.create(schoolAdminTenant, {
        fullName: 'Super Admin',
        employeeId: 'TCH-004',
        email: 'super@gmail.com',
      }),
    ).rejects.toThrow(ForbiddenException);

    const teacherCaller: TenantContext = {
      ...schoolAdminTenant,
      activeRoles: [MembershipRole.TEACHER],
    };
    await expect(
      h.service.list(teacherCaller, {}),
    ).rejects.toThrow(ForbiddenException);
  });

  it('lists teachers with real summary counts, search, status filter, and pagination', async () => {
    const encryption = createTestEncryptionService();
    const u1 = mockEncryptedUserFields(encryption, userId, {
      email: 'a@gmail.com',
      fullName: 'Aarav Patel',
      phone: '9999900001',
    });
    const u2Id = '33333333-3333-4333-8333-333333333334';
    const u2 = mockEncryptedUserFields(encryption, u2Id, {
      email: 'b@gmail.com',
      fullName: 'Bhavna Rao',
      phone: null,
    });
    const emp1 = encryptTeacherEmployeeId(
      encryption,
      schoolId,
      membershipId,
      'TCH-101',
    );
    const tx = {
      academicYear: {
        findMany: vi
          .fn()
          .mockResolvedValue([
            { id: academicYearId, name: '2026-2027', isCurrent: true },
          ]),
      },
      schoolMembership: {
        findMany: vi.fn().mockResolvedValue([
          {
            id: membershipId,
            status: MembershipStatus.ACTIVE,
            employeeIdEncrypted: emp1.employeeIdEncrypted,
            employeeIdHash: emp1.employeeIdHash,
            createdAt: now,
            updatedAt: now,
            user: { id: userId, ...u1 },
            teacherAssignments: [
              {
                id: assignmentId,
                sectionId,
                subjectName: 'Mathematics',
                isClassTeacher: true,
                createdAt: now,
                section: {
                  id: sectionId,
                  name: 'A',
                  academicYearId,
                  class: { id: classId, name: 'Grade 5' },
                },
              },
            ],
          },
          {
            id: '44444444-4444-4444-8444-444444444445',
            status: MembershipStatus.SUSPENDED,
            employeeIdEncrypted: null,
            employeeIdHash: null,
            createdAt: now,
            updatedAt: now,
            user: { id: u2Id, ...u2 },
            teacherAssignments: [],
          },
        ]),
      },
    };
    const service = new TeachersService(
      {
        runInContext: async (_tenant: unknown, cb: any) => cb(tx),
      } as TenantContextService,
      encryption,
      { getAdminClient: vi.fn() } as unknown as SupabaseClientsService,
    );

    const res = await service.list(schoolAdminTenant, {
      search: 'tch-101',
      status: TeacherStatusFilter.ACTIVE,
      page: 1,
      pageSize: 10,
    });

    expect(res.summary).toEqual({
      totalTeachers: 2,
      activeTeachers: 1,
      inactiveTeachers: 1,
      suspendedTeachers: 1,
      invitedTeachers: 0,
      assignedTeachersInYear: 1,
    });
    expect(res.pagination.totalItems).toBe(1);
    expect(res.items[0].fullName).toBe('Aarav Patel');
    expect(res.items[0].employeeId).toBe('TCH-101');
    expect(res.items[0].assignments[0].subjectName).toBe('Mathematics');
  });

  it('rejects duplicate Employee IDs in the same school and allows legacy teachers without Employee ID to update profile', async () => {
    const encryption = createTestEncryptionService();
    const u1 = mockEncryptedUserFields(encryption, userId, {
      email: 'legacy@gmail.com',
      fullName: 'Legacy Teacher',
      phone: null,
    });
    const tx = {
      school: { findUnique: vi.fn().mockResolvedValue({ id: schoolId }) },
      user: {
        findUnique: vi.fn().mockResolvedValue(null),
        update: vi.fn().mockResolvedValue({ id: userId }),
      },
      schoolMembership: {
        findFirst: vi
          .fn()
          .mockResolvedValueOnce({ id: 'other-membership' }) // duplicate employeeId on create
          .mockResolvedValueOnce({
            id: membershipId,
            status: MembershipStatus.ACTIVE,
            employeeIdEncrypted: null,
            createdAt: now,
            updatedAt: now,
            user: {
              id: userId,
              ...u1,
              isPlatformSuperAdmin: false,
            },
          }),
        update: vi.fn(),
      },
      auditLog: { create: vi.fn().mockResolvedValue({ id: 'audit-legacy' }) },
    };
    const h = harness(tx, encryption);

    await expect(
      h.service.create(schoolAdminTenant, {
        fullName: 'New Teacher',
        employeeId: 'TCH-DUP',
        email: 'new@gmail.com',
      }),
    ).rejects.toThrow(ConflictException);
    expect(h.createUser).not.toHaveBeenCalled();

    const updated = await h.service.update(schoolAdminTenant, membershipId, {
      fullName: 'Legacy Teacher Updated',
      phone: '9876543210',
    });
    expect(updated.fullName).toBe('Legacy Teacher Updated');
    expect(updated.employeeId).toBeNull();
    expect(tx.schoolMembership.update).not.toHaveBeenCalled();
  });

  it('suspends and reactivates a teacher membership with audit logging', async () => {
    const encryption = createTestEncryptionService();
    const u1 = mockEncryptedUserFields(encryption, userId, {
      email: 'teacher@gmail.com',
      fullName: 'Teacher One',
      phone: null,
    });
    const tx = {
      schoolMembership: {
        findFirst: vi
          .fn()
          .mockResolvedValueOnce({
            id: membershipId,
            status: MembershipStatus.ACTIVE,
            createdAt: now,
            updatedAt: now,
            user: {
              id: userId,
              ...u1,
              status: UserStatus.ACTIVE,
              isPlatformSuperAdmin: false,
            },
          })
          .mockResolvedValueOnce({
            id: membershipId,
            status: MembershipStatus.SUSPENDED,
            createdAt: now,
            updatedAt: now,
            user: {
              id: userId,
              ...u1,
              status: UserStatus.ACTIVE,
              isPlatformSuperAdmin: false,
            },
          }),
        update: vi
          .fn()
          .mockResolvedValueOnce({
            id: membershipId,
            status: MembershipStatus.SUSPENDED,
            createdAt: now,
            updatedAt: now,
          })
          .mockResolvedValueOnce({
            id: membershipId,
            status: MembershipStatus.ACTIVE,
            createdAt: now,
            updatedAt: now,
          }),
      },
      auditLog: { create: vi.fn().mockResolvedValue({ id: 'audit-status' }) },
    };
    const service = new TeachersService(
      {
        runInContext: async (_tenant: unknown, cb: any) => cb(tx),
      } as TenantContextService,
      encryption,
      { getAdminClient: vi.fn() } as unknown as SupabaseClientsService,
    );

    const suspended = await service.updateStatus(
      schoolAdminTenant,
      membershipId,
      { status: MembershipStatus.SUSPENDED },
    );
    expect(suspended.membershipStatus).toBe(MembershipStatus.SUSPENDED);
    expect(tx.auditLog.create.mock.calls[0][0].data.action).toBe(
      'TEACHER_SUSPENDED',
    );

    const reactivated = await service.updateStatus(
      schoolAdminTenant,
      membershipId,
      { status: MembershipStatus.ACTIVE },
    );
    expect(reactivated.membershipStatus).toBe(MembershipStatus.ACTIVE);
    expect(tx.auditLog.create.mock.calls[1][0].data.action).toBe(
      'TEACHER_REACTIVATED',
    );
  });

  it('creates section assignments, prevents duplicates, blocks suspended teachers, and enforces cross-school isolation', async () => {
    const tx = {
      schoolMembership: {
        findFirst: vi
          .fn()
          .mockResolvedValueOnce({ id: membershipId, status: MembershipStatus.ACTIVE })
          .mockResolvedValueOnce({ id: membershipId, status: MembershipStatus.ACTIVE })
          .mockResolvedValueOnce({ id: membershipId, status: MembershipStatus.SUSPENDED })
          .mockResolvedValueOnce({ id: membershipId, status: MembershipStatus.ACTIVE }),
      },
      section: {
        findFirst: vi
          .fn()
          .mockResolvedValueOnce({
            id: sectionId,
            name: 'A',
            academicYearId,
            class: { id: classId, name: 'Grade 1' },
          })
          .mockResolvedValueOnce({
            id: sectionId,
            name: 'A',
            academicYearId,
            class: { id: classId, name: 'Grade 1' },
          })
          .mockResolvedValueOnce({
            id: sectionId,
            name: 'A',
            academicYearId,
            class: { id: classId, name: 'Grade 1' },
          })
          .mockResolvedValueOnce(null),
      },
      teacherSectionAssignment: {
        findFirst: vi
          .fn()
          .mockResolvedValueOnce(null)
          .mockResolvedValueOnce({ id: assignmentId }),
        create: vi.fn().mockResolvedValue({
          id: assignmentId,
          sectionId,
          subjectName: 'Science',
          isClassTeacher: true,
          createdAt: now,
        }),
      },
      auditLog: { create: vi.fn().mockResolvedValue({ id: 'audit-assign' }) },
    };
    const h = harness(tx);

    const created = await h.service.createAssignment(
      schoolAdminTenant,
      membershipId,
      { sectionId, subjectName: 'Science', isClassTeacher: true },
    );
    expect(created.className).toBe('Grade 1');
    expect(created.isClassTeacher).toBe(true);

    // Duplicate assignment
    await expect(
      h.service.createAssignment(schoolAdminTenant, membershipId, {
        sectionId,
        subjectName: 'Science',
      }),
    ).rejects.toThrow(ConflictException);

    // Suspended teacher
    await expect(
      h.service.createAssignment(schoolAdminTenant, membershipId, {
        sectionId,
        subjectName: 'Math',
      }),
    ).rejects.toThrow(ConflictException);

    // Cross-school section (section.findFirst scoped to schoolId returns null)
    await expect(
      h.service.createAssignment(
        {
          ...schoolAdminTenant,
          activeSchoolId: otherSchoolId,
        },
        membershipId,
        { sectionId },
      ),
    ).rejects.toThrow(NotFoundException);
  });
});
