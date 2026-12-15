import { ConflictException, ForbiddenException, NotFoundException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { MembershipRole, MembershipStatus, UserStatus } from '../../generated/prisma/enums.js';
import { SupabaseClientsService } from '../auth/supabase-clients.service.js';
import { createTestEncryptionService, mockEncryptedUserFields } from '../crypto/crypto-test.helpers.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { SchoolAdministratorsService } from './school-administrators.service.js';

const schoolId = '22222222-2222-4222-8222-222222222222';
const actorId = '11111111-1111-4111-8111-111111111111';
const userId = '33333333-3333-4333-8333-333333333333';
const membershipId = '44444444-4444-4444-8444-444444444444';
const assignedAt = new Date('2026-12-15T10:00:00Z');

const tenant: TenantContext = {
  user: { id: actorId, email: 'dummy.super@example.test', fullName: 'Dummy Super', status: UserStatus.ACTIVE, isPlatformSuperAdmin: true },
  isSuperAdmin: true,
  memberships: [],
  activeSchoolId: null,
  activeRoles: [],
};

function harness(tx: Record<string, any>) {
  const encryption = createTestEncryptionService();
  const inviteUserByEmail = vi.fn();
  const deleteUser = vi.fn();
  const runInContext = vi.fn(async (_tenant, callback) => callback(tx));
  const service = new SchoolAdministratorsService(
    { runInContext } as unknown as TenantContextService,
    encryption,
    {
      getAdminClient: () => ({ auth: { admin: { inviteUserByEmail, deleteUser } } }),
    } as unknown as SupabaseClientsService,
    { get: vi.fn(() => 'http://localhost:3000/school-admin/setup-password') } as any,
  );
  return { service, encryption, inviteUserByEmail, deleteUser, runInContext };
}

describe('SchoolAdministratorsService', () => {
  it('invites a new dummy user, encrypts PII, assigns fixed SCHOOL_ADMIN, and sanitizes audit metadata', async () => {
    const tx = {
      school: { findUnique: vi.fn().mockResolvedValue({ id: schoolId }) },
      user: {
        findUnique: vi.fn().mockResolvedValue(null),
        create: vi.fn().mockImplementation(({ data }) => Promise.resolve({ id: data.id })),
      },
      schoolMembership: {
        create: vi.fn().mockResolvedValue({ id: membershipId, status: MembershipStatus.ACTIVE, createdAt: assignedAt }),
      },
      auditLog: { create: vi.fn().mockResolvedValue({ id: 'audit-dummy' }) },
    };
    const h = harness(tx);
    h.inviteUserByEmail.mockImplementation(async (_email, options) => ({
      data: { user: { id: userId, created_at: new Date().toISOString(), user_metadata: options.data } },
      error: null,
    }));

    const result = await h.service.assign(tenant, schoolId, {
      fullName: 'Dummy Admin',
      email: 'Dummy.Admin@Example.test',
      phone: '+91 90000 00000',
    });

    expect(h.inviteUserByEmail).toHaveBeenCalledWith(
      'dummy.admin@example.test',
      expect.objectContaining({ redirectTo: expect.stringContaining('/school-admin/setup-password') }),
    );
    const userData = tx.user.create.mock.calls[0][0].data;
    expect(userData.emailEncrypted).toMatch(/^enc:v1:/);
    expect(userData.fullNameEncrypted).toMatch(/^enc:v1:/);
    expect(JSON.stringify(userData)).not.toContain('Dummy Admin');
    expect(tx.schoolMembership.create).toHaveBeenCalledWith({
      data: expect.objectContaining({ schoolId, userId, role: MembershipRole.SCHOOL_ADMIN, status: MembershipStatus.ACTIVE }),
    });
    const metadata = tx.auditLog.create.mock.calls[0][0].data.metadata;
    expect(JSON.stringify(metadata)).not.toContain('dummy.admin@example.test');
    expect(result.provisioning).toBe('INVITED');
  });

  it('assigns an eligible existing dummy user without issuing another Auth invitation', async () => {
    const encryption = createTestEncryptionService();
    const encrypted = mockEncryptedUserFields(encryption, userId, {
      email: 'existing@example.test',
      fullName: 'Existing Dummy',
      phone: null,
    });
    const tx = {
      school: { findUnique: vi.fn().mockResolvedValue({ id: schoolId }) },
      user: { findUnique: vi.fn().mockResolvedValue({ id: userId, ...encrypted, status: UserStatus.ACTIVE, isPlatformSuperAdmin: false, memberships: [] }) },
      schoolMembership: { create: vi.fn().mockResolvedValue({ id: membershipId, status: MembershipStatus.ACTIVE, createdAt: assignedAt }) },
      auditLog: { create: vi.fn().mockResolvedValue({ id: 'audit-dummy' }) },
    };
    const inviteUserByEmail = vi.fn();
    const service = new SchoolAdministratorsService(
      { runInContext: async (_tenant: unknown, callback: any) => callback(tx) } as TenantContextService,
      encryption,
      { getAdminClient: () => ({ auth: { admin: { inviteUserByEmail } } }) } as unknown as SupabaseClientsService,
      { get: vi.fn() } as any,
    );
    const result = await service.assign(tenant, schoolId, {
      fullName: 'Ignored Submitted Name',
      email: 'existing@example.test',
      phone: null,
    });
    expect(inviteUserByEmail).not.toHaveBeenCalled();
    expect(result.fullName).toBe('Existing Dummy');
    expect(result.provisioning).toBe('EXISTING_USER');
  });

  it('blocks duplicate membership and unauthorized role escalation', async () => {
    const encrypted = mockEncryptedUserFields(createTestEncryptionService(), userId, {
      email: 'duplicate@example.test',
      fullName: 'Duplicate Dummy',
    });
    const tx = {
      school: { findUnique: vi.fn().mockResolvedValue({ id: schoolId }) },
      user: { findUnique: vi.fn().mockResolvedValue({ id: userId, ...encrypted, status: UserStatus.ACTIVE, isPlatformSuperAdmin: false, memberships: [{ id: membershipId }] }) },
    };
    const h = harness(tx);
    await expect(h.service.assign(tenant, schoolId, {
      fullName: 'Duplicate Dummy',
      email: 'duplicate@example.test',
      phone: null,
    })).rejects.toBeInstanceOf(ConflictException);

    await expect(h.service.assign({ ...tenant, isSuperAdmin: false }, schoolId, {
      fullName: 'Unauthorized Dummy',
      email: 'unauthorized@example.test',
      phone: null,
    })).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('scopes status updates to the requested school to prevent cross-school access', async () => {
    const tx = { schoolMembership: { findFirst: vi.fn().mockResolvedValue(null) } };
    const h = harness(tx);
    await expect(h.service.updateStatus(tenant, schoolId, membershipId, { status: MembershipStatus.SUSPENDED }))
      .rejects.toBeInstanceOf(NotFoundException);
    expect(tx.schoolMembership.findFirst).toHaveBeenCalledWith(expect.objectContaining({
      where: expect.objectContaining({ id: membershipId, schoolId, role: MembershipRole.SCHOOL_ADMIN }),
    }));
  });

  it('suspends and audits a school-scoped administrator membership without plaintext PII', async () => {
    const tx: Record<string, any> = {
      schoolMembership: {
        findFirst: vi.fn(),
        update: vi.fn().mockResolvedValue({ id: membershipId, status: MembershipStatus.SUSPENDED, createdAt: assignedAt }),
      },
      auditLog: { create: vi.fn().mockResolvedValue({ id: 'audit-status-dummy' }) },
    };
    const h = harness(tx);
    const encrypted = mockEncryptedUserFields(h.encryption, userId, {
      email: 'status-dummy@example.test',
      fullName: 'Status Dummy',
    });
    tx.schoolMembership.findFirst.mockResolvedValue({
      id: membershipId,
      status: MembershipStatus.ACTIVE,
      createdAt: assignedAt,
      user: { id: userId, ...encrypted, status: UserStatus.ACTIVE, isPlatformSuperAdmin: false },
    });

    const result = await h.service.updateStatus(tenant, schoolId, membershipId, {
      status: MembershipStatus.SUSPENDED,
    });
    expect(result.membershipStatus).toBe(MembershipStatus.SUSPENDED);
    expect(tx.schoolMembership.update).toHaveBeenCalledWith(expect.objectContaining({
      where: { id: membershipId },
      data: { status: MembershipStatus.SUSPENDED },
    }));
    const audit = tx.auditLog.create.mock.calls[0][0].data;
    expect(audit.action).toBe('SCHOOL_ADMIN_SUSPENDED');
    expect(JSON.stringify(audit.metadata)).not.toContain('status-dummy@example.test');
  });

  it('deletes only the newly invited Auth user when the database transaction fails', async () => {
    const tx = {
      school: { findUnique: vi.fn().mockResolvedValue({ id: schoolId }) },
      user: { findUnique: vi.fn().mockResolvedValue(null), create: vi.fn().mockRejectedValue(new Error('dummy db failure')) },
    };
    const h = harness(tx);
    h.inviteUserByEmail.mockImplementation(async (_email, options) => ({
      data: { user: { id: userId, created_at: new Date().toISOString(), user_metadata: options.data } },
      error: null,
    }));
    h.deleteUser.mockResolvedValue({ data: {}, error: null });
    await expect(h.service.assign(tenant, schoolId, {
      fullName: 'Compensation Dummy',
      email: 'compensation@example.test',
      phone: null,
    })).rejects.toThrow('dummy db failure');
    expect(h.deleteUser).toHaveBeenCalledWith(userId);
  });
});
