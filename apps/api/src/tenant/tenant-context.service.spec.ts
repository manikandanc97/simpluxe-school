import { ForbiddenException } from '@nestjs/common';
import {
  MembershipRole,
  MembershipStatus,
  UserStatus,
} from '../../generated/prisma/enums.js';
import {
  createTestEncryptionService,
  mockEncryptedSchoolFields,
  mockEncryptedUserFields,
} from '../crypto/crypto-test.helpers.js';
import type { PrismaService } from '../database/prisma.service.js';
import { TenantContextService } from './tenant-context.service.js';

describe('TenantContextService', () => {
  const userId = '11111111-1111-4111-8111-111111111111';
  const schoolAId = '22222222-2222-4222-8222-222222222222';
  const schoolBId = '33333333-3333-4333-8333-333333333333';
  const spoofedSchoolId = '44444444-4444-4444-8444-444444444444';

  function createServiceWithMockDb(dbState: {
    user: {
      id: string;
      email: string;
      fullName: string;
      status: UserStatus;
      isPlatformSuperAdmin: boolean;
    } | null;
    memberships: Array<{
      id: string;
      schoolId: string;
      role: MembershipRole;
      status: MembershipStatus;
      school: { id: string; name: string; code: string };
    }>;
  }) {
    const encryption = createTestEncryptionService();
    const txUser =
      dbState.user === null
        ? null
        : {
            id: dbState.user.id,
            ...mockEncryptedUserFields(encryption, dbState.user.id, {
              email: dbState.user.email,
              fullName: dbState.user.fullName,
            }),
            status: dbState.user.status,
            isPlatformSuperAdmin: dbState.user.isPlatformSuperAdmin,
          };
    const txMemberships = dbState.memberships.map((m) => ({
      ...m,
      school: {
        id: m.school.id,
        ...mockEncryptedSchoolFields(encryption, m.school.id, {
          name: m.school.name,
          code: m.school.code,
          city: 'Coimbatore',
        }),
      },
    }));

    const runInTenantTransaction = vi.fn(
      async (
        _ctx: unknown,
        fn: (tx: {
          user: { findUnique: () => Promise<typeof txUser> };
          schoolMembership: {
            findMany: () => Promise<typeof txMemberships>;
          };
        }) => Promise<unknown>,
      ) => {
        const tx = {
          user: {
            findUnique: vi.fn(async () => txUser),
          },
          schoolMembership: {
            findMany: vi.fn(async () => txMemberships),
          },
        };
        return fn(tx);
      },
    );

    const prisma = {
      runInTenantTransaction,
    } as unknown as PrismaService;

    return {
      service: new TenantContextService(prisma, encryption),
      runInTenantTransaction,
    };
  }

  it('rejects missing or DISABLED users with ForbiddenException (403)', async () => {
    const missing = createServiceWithMockDb({ user: null, memberships: [] });
    await expect(
      missing.service.resolveTenantContext(userId, schoolAId),
    ).rejects.toThrow(ForbiddenException);

    const disabled = createServiceWithMockDb({
      user: {
        id: userId,
        email: 'disabled@school.edu',
        fullName: 'Disabled User',
        status: UserStatus.DISABLED,
        isPlatformSuperAdmin: true,
      },
      memberships: [],
    });
    await expect(
      disabled.service.resolveTenantContext(userId, schoolAId),
    ).rejects.toThrow(ForbiddenException);
  });

  it('rejects non-super-admin users with zero active memberships', async () => {
    const { service } = createServiceWithMockDb({
      user: {
        id: userId,
        email: 'user@school.edu',
        fullName: 'No Membership',
        status: UserStatus.ACTIVE,
        isPlatformSuperAdmin: false,
      },
      memberships: [],
    });

    await expect(service.resolveTenantContext(userId)).rejects.toThrow(
      ForbiddenException,
    );
  });

  it('rejects spoofed or unauthorized school IDs with ForbiddenException (403)', async () => {
    const { service } = createServiceWithMockDb({
      user: {
        id: userId,
        email: 'teacher@school.edu',
        fullName: 'Teacher A',
        status: UserStatus.ACTIVE,
        isPlatformSuperAdmin: false,
      },
      memberships: [
        {
          id: 'mem-1',
          schoolId: schoolAId,
          role: MembershipRole.TEACHER,
          status: MembershipStatus.ACTIVE,
          school: { id: schoolAId, name: 'School A', code: 'SCH-A' },
        },
      ],
    });

    await expect(
      service.resolveTenantContext(userId, spoofedSchoolId),
    ).rejects.toThrow(ForbiddenException);

    await expect(
      service.resolveTenantContext(userId, 'not-a-uuid'),
    ).rejects.toThrow(ForbiddenException);
  });

  it('resolves multiple school memberships and isolates roles per requested school', async () => {
    const { service } = createServiceWithMockDb({
      user: {
        id: userId,
        email: 'multi@school.edu',
        fullName: 'Multi Role User',
        status: UserStatus.ACTIVE,
        isPlatformSuperAdmin: false,
      },
      memberships: [
        {
          id: 'mem-1',
          schoolId: schoolAId,
          role: MembershipRole.SCHOOL_ADMIN,
          status: MembershipStatus.ACTIVE,
          school: { id: schoolAId, name: 'School A', code: 'SCH-A' },
        },
        {
          id: 'mem-2',
          schoolId: schoolAId,
          role: MembershipRole.PARENT,
          status: MembershipStatus.ACTIVE,
          school: { id: schoolAId, name: 'School A', code: 'SCH-A' },
        },
        {
          id: 'mem-3',
          schoolId: schoolBId,
          role: MembershipRole.TEACHER,
          status: MembershipStatus.ACTIVE,
          school: { id: schoolBId, name: 'School B', code: 'SCH-B' },
        },
      ],
    });

    const ctxA = await service.resolveTenantContext(userId, schoolAId);
    expect(ctxA.activeSchoolId).toBe(schoolAId);
    expect(ctxA.activeRoles).toEqual([
      MembershipRole.SCHOOL_ADMIN,
      MembershipRole.PARENT,
    ]);
    expect(ctxA.memberships).toHaveLength(3);

    const ctxB = await service.resolveTenantContext(userId, schoolBId);
    expect(ctxB.activeSchoolId).toBe(schoolBId);
    expect(ctxB.activeRoles).toEqual([MembershipRole.TEACHER]);
  });

  it('resolves active Super Admin privileges without requiring school memberships', async () => {
    const { service } = createServiceWithMockDb({
      user: {
        id: userId,
        email: 'super@platform.edu',
        fullName: 'Super Admin',
        status: UserStatus.ACTIVE,
        isPlatformSuperAdmin: true,
      },
      memberships: [],
    });

    const ctx = await service.resolveTenantContext(userId);
    expect(ctx.isSuperAdmin).toBe(true);
    expect(ctx.activeSchoolId).toBeNull();
    expect(ctx.activeRoles).toEqual([]);
  });
});
