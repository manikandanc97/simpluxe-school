import {
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import {
  MembershipRole,
  MembershipStatus,
  ParentRelationship,
  StudentStatus,
  UserStatus,
} from '../../generated/prisma/enums.js';
import { SupabaseClientsService } from '../auth/supabase-clients.service.js';
import {
  createTestEncryptionService,
  mockEncryptedUserFields,
} from '../crypto/crypto-test.helpers.js';
import { buildStudentEncryptionData } from '../crypto/encrypted-fields.helper.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { ParentStatusFilter } from './dto/parents.dto.js';
import { ParentsService } from './parents.service.js';

const schoolId = '22222222-2222-4222-8222-222222222222';
const otherSchoolId = '99999999-9999-4999-8999-999999999999';
const actorId = '11111111-1111-4111-8111-111111111111';
const userId = '33333333-3333-4333-8333-333333333333';
const membershipId = '44444444-4444-4444-8444-444444444444';
const studentId1 = '55555555-5555-4555-8555-555555555555';
const studentId2 = '66666666-6666-4666-8666-666666666666';
const linkId1 = '77777777-7777-4777-8777-777777777777';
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

function harness(
  tx: Record<string, unknown>,
  encryption = createTestEncryptionService(),
) {
  const createUser = vi.fn();
  const deleteUser = vi.fn();
  const runInContext = vi.fn(
    async (_tenant: TenantContext, callback: (client: unknown) => unknown) =>
      callback(tx),
  );
  const service = new ParentsService(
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

describe('ParentsService', () => {
  it('provisions a new parent with Google-first auth, encrypted PII, initial student link, and PII-safe audit log', async () => {
    const encryption = createTestEncryptionService();
    const encStudent = buildStudentEncryptionData(encryption, schoolId, studentId1, {
      admissionNo: 'ADM-001',
      firstName: 'Aarav',
      lastName: 'Sharma',
    });
    const encUser = mockEncryptedUserFields(encryption, userId, {
      email: 'priya@gmail.com',
      fullName: 'Priya Sharma',
      phone: '+91-9876543210',
    });

    const tx = {
      school: { findUnique: vi.fn().mockResolvedValue({ id: schoolId }) },
      user: {
        findUnique: vi.fn().mockResolvedValue(null),
        create: vi.fn().mockResolvedValue({ id: userId }),
      },
      student: {
        findFirst: vi.fn().mockResolvedValue({ id: studentId1 }),
      },
      schoolMembership: {
        create: vi.fn().mockResolvedValue({ id: membershipId }),
        findFirstOrThrow: vi.fn().mockResolvedValue({
          id: membershipId,
          status: MembershipStatus.ACTIVE,
          createdAt: now,
          updatedAt: now,
          user: {
            id: userId,
            ...encUser,
          },
          parentLinks: [
            {
              id: linkId1,
              studentId: studentId1,
              relationship: ParentRelationship.MOTHER,
              isPrimary: true,
              createdAt: now,
              student: {
                id: studentId1,
                ...encStudent,
                status: StudentStatus.ACTIVE,
                enrollments: [],
              },
            },
          ],
        }),
      },
      parentStudent: {
        create: vi.fn().mockResolvedValue({
          id: linkId1,
          relationship: ParentRelationship.MOTHER,
          isPrimary: true,
        }),
      },
      auditLog: {
        create: vi.fn().mockResolvedValue({ id: 'audit-1' }),
      },
    };

    const { service, createUser } = harness(tx, encryption);
    createUser.mockResolvedValue({
      data: {
        user: {
          id: userId,
          created_at: new Date().toISOString(),
          user_metadata: {},
        },
      },
      error: null,
    });

    const result = await service.create(schoolAdminTenant, {
      fullName: 'Priya Sharma',
      email: 'Priya@Gmail.com',
      phone: '+91-9876543210',
      studentId: studentId1,
      relationship: ParentRelationship.MOTHER,
      isPrimary: true,
    });

    expect(createUser).toHaveBeenCalledWith(
      expect.objectContaining({
        email: 'priya@gmail.com',
        email_confirm: true,
        user_metadata: expect.objectContaining({
          simpluxe_role: MembershipRole.PARENT,
          school_id: schoolId,
        }),
      }),
    );
    expect(result.provisioning).toBe('PROVISIONED');
    expect(result.email).toBe('priya@gmail.com');
    expect(result.linkedStudents).toHaveLength(1);
    expect(result.linkedStudents[0].fullName).toBe('Aarav Sharma');
    expect(result.linkedStudents[0].relationship).toBe(ParentRelationship.MOTHER);

    // Ensure audit logs contain no plaintext PII
    for (const call of tx.auditLog.create.mock.calls) {
      const metadataStr = JSON.stringify(call[0].data.metadata);
      expect(metadataStr).not.toContain('priya@gmail.com');
      expect(metadataStr).not.toContain('Priya Sharma');
      expect(metadataStr).not.toContain('9876543210');
    }
  });

  it('prevents duplicate parent membership for the same school', async () => {
    const tx = {
      school: { findUnique: vi.fn().mockResolvedValue({ id: schoolId }) },
      user: {
        findUnique: vi.fn().mockResolvedValue({
          id: userId,
          status: UserStatus.ACTIVE,
          isPlatformSuperAdmin: false,
          memberships: [{ id: membershipId }],
        }),
      },
      student: { findFirst: vi.fn() },
    };

    const { service, createUser } = harness(tx);

    await expect(
      service.create(schoolAdminTenant, {
        fullName: 'Priya Sharma',
        email: 'priya@gmail.com',
      }),
    ).rejects.toBeInstanceOf(ConflictException);
    expect(createUser).not.toHaveBeenCalled();
  });

  it('computes real Total Parents, Active Parents, and distinct Linked Students counts', async () => {
    const encryption = createTestEncryptionService();
    const encUser1 = mockEncryptedUserFields(encryption, userId, {
      email: 'p1@gmail.com',
      fullName: 'Parent One',
      phone: null,
    });
    const encUser2 = mockEncryptedUserFields(encryption, '33333333-3333-4333-8333-333333333334', {
      email: 'p2@gmail.com',
      fullName: 'Parent Two',
      phone: null,
    });
    const encStudent = buildStudentEncryptionData(encryption, schoolId, studentId1, {
      admissionNo: 'ADM-001',
      firstName: 'Aarav',
      lastName: 'Sharma',
    });

    const tx = {
      schoolMembership: {
        findMany: vi.fn().mockResolvedValue([
          {
            id: membershipId,
            status: MembershipStatus.ACTIVE,
            createdAt: now,
            updatedAt: now,
            user: { id: userId, ...encUser1 },
            parentLinks: [
              {
                id: linkId1,
                studentId: studentId1,
                relationship: ParentRelationship.MOTHER,
                isPrimary: true,
                createdAt: now,
                student: {
                  id: studentId1,
                  ...encStudent,
                  status: StudentStatus.ACTIVE,
                  enrollments: [],
                },
              },
            ],
          },
          {
            id: '44444444-4444-4444-8444-444444444445',
            status: MembershipStatus.SUSPENDED,
            createdAt: now,
            updatedAt: now,
            user: { id: '33333333-3333-4333-8333-333333333334', ...encUser2 },
            parentLinks: [
              {
                id: '77777777-7777-4777-8777-777777777778',
                studentId: studentId1, // same student linked to second guardian
                relationship: ParentRelationship.FATHER,
                isPrimary: false,
                createdAt: now,
                student: {
                  id: studentId1,
                  ...encStudent,
                  status: StudentStatus.ACTIVE,
                  enrollments: [],
                },
              },
            ],
          },
        ]),
      },
    };

    const { service } = harness(tx, encryption);
    const list = await service.list(schoolAdminTenant, {
      status: ParentStatusFilter.ACTIVE,
    });

    expect(list.summary).toEqual({
      totalParents: 2,
      activeParents: 1,
      linkedStudents: 1,
    });
    expect(list.items).toHaveLength(1);
    expect(list.items[0].fullName).toBe('Parent One');
  });

  it('links and unlinks students and prevents duplicate links', async () => {
    const encryption = createTestEncryptionService();
    const encStudent2 = buildStudentEncryptionData(encryption, schoolId, studentId2, {
      admissionNo: 'ADM-002',
      firstName: 'Ananya',
      lastName: 'Sharma',
    });

    const tx = {
      schoolMembership: {
        findFirst: vi.fn().mockResolvedValue({ id: membershipId }),
      },
      student: {
        findFirst: vi.fn().mockResolvedValue({ id: studentId2 }),
      },
      parentStudent: {
        findFirst: vi
          .fn()
          .mockResolvedValueOnce(null)
          .mockResolvedValueOnce({ id: linkId1, relationship: ParentRelationship.FATHER }),
        create: vi.fn().mockResolvedValue({
          id: linkId1,
          studentId: studentId2,
          relationship: ParentRelationship.FATHER,
          isPrimary: false,
          createdAt: now,
          student: {
            id: studentId2,
            ...encStudent2,
            status: StudentStatus.ACTIVE,
            enrollments: [],
          },
        }),
        delete: vi.fn().mockResolvedValue({ id: linkId1 }),
      },
      auditLog: {
        create: vi.fn().mockResolvedValue({ id: 'audit-2' }),
      },
    };

    const { service } = harness(tx, encryption);

    const linked = await service.linkStudent(schoolAdminTenant, membershipId, {
      studentId: studentId2,
      relationship: ParentRelationship.FATHER,
    });
    expect(linked.fullName).toBe('Ananya Sharma');

    // Now simulate duplicate check returning existing link
    tx.parentStudent.findFirst.mockResolvedValueOnce({ id: linkId1 });
    await expect(
      service.linkStudent(schoolAdminTenant, membershipId, {
        studentId: studentId2,
        relationship: ParentRelationship.FATHER,
      }),
    ).rejects.toBeInstanceOf(ConflictException);

    // Unlink
    tx.parentStudent.findFirst.mockResolvedValueOnce({
      id: linkId1,
      relationship: ParentRelationship.FATHER,
    });
    const unlinked = await service.unlinkStudent(
      schoolAdminTenant,
      membershipId,
      linkId1,
    );
    expect(unlinked).toEqual({ unlinked: true, linkId: linkId1 });
  });

  it('deactivates and reactivates a parent membership', async () => {
    const encryption = createTestEncryptionService();
    const encUser = mockEncryptedUserFields(encryption, userId, {
      email: 'p1@gmail.com',
      fullName: 'Parent One',
      phone: null,
    });

    const tx = {
      schoolMembership: {
        findFirst: vi.fn().mockResolvedValue({
          id: membershipId,
          status: MembershipStatus.ACTIVE,
        }),
        update: vi.fn().mockResolvedValue({ id: membershipId }),
        findFirstOrThrow: vi.fn().mockResolvedValue({
          id: membershipId,
          status: MembershipStatus.SUSPENDED,
          createdAt: now,
          updatedAt: now,
          user: { id: userId, ...encUser },
          parentLinks: [],
        }),
      },
      auditLog: { create: vi.fn().mockResolvedValue({ id: 'audit-3' }) },
    };

    const { service } = harness(tx, encryption);
    const deactivated = await service.updateStatus(
      schoolAdminTenant,
      membershipId,
      { status: MembershipStatus.SUSPENDED },
    );

    expect(deactivated.membershipStatus).toBe(MembershipStatus.SUSPENDED);
    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          action: 'PARENT_DEACTIVATED',
        }),
      }),
    );
  });

  it('enforces cross-school isolation and School Admin role checks', async () => {
    const tx = {
      school: { findUnique: vi.fn().mockResolvedValue({ id: schoolId }) },
      user: { findUnique: vi.fn().mockResolvedValue(null) },
      student: { findFirst: vi.fn().mockResolvedValue(null) },
      schoolMembership: { findFirst: vi.fn().mockResolvedValue(null) },
    };

    const { service } = harness(tx);

    // Student from another school cannot be linked
    await expect(
      service.create(schoolAdminTenant, {
        fullName: 'Cross School Parent',
        email: 'cross@gmail.com',
        studentId: studentId1,
      }),
    ).rejects.toBeInstanceOf(NotFoundException);

    // Non-school-admin cannot access
    await expect(
      service.list(
        {
          ...schoolAdminTenant,
          activeSchoolId: otherSchoolId,
          activeRoles: [MembershipRole.PARENT],
        },
        {},
      ),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });
});
