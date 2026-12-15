import { ForbiddenException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import {
  MembershipRole,
  SchoolStatus,
  StudentStatus,
} from '../../generated/prisma/enums.js';
import {
  createTestEncryptionService,
  mockEncryptedSchoolFields,
  mockEncryptedUserFields,
} from '../crypto/crypto-test.helpers.js';
import type { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { SuperAdminDashboardService } from './dashboard.service.js';

const SUPER_ADMIN_TENANT: TenantContext = {
  user: {
    id: '11111111-1111-4111-8111-111111111111',
    email: 'superadmin@simpluxe.edu',
    fullName: 'Platform Super Admin',
    status: 'ACTIVE',
    isPlatformSuperAdmin: true,
  },
  isSuperAdmin: true,
  memberships: [],
  activeSchoolId: null,
  activeRoles: [],
};

const NON_SUPER_ADMIN_TENANT: TenantContext = {
  ...SUPER_ADMIN_TENANT,
  user: {
    ...SUPER_ADMIN_TENANT.user,
    isPlatformSuperAdmin: false,
  },
  isSuperAdmin: false,
};

const testEncryption = createTestEncryptionService();

function createServiceWithTx(tx: Record<string, unknown>) {
  const tenantContextService = {
    runInContext: vi.fn(
      async (
        _tenant: TenantContext,
        fn: (txClient: unknown) => Promise<unknown>,
      ) => fn(tx),
    ),
  } as unknown as TenantContextService;

  return new SuperAdminDashboardService(tenantContextService, testEncryption);
}

describe('SuperAdminDashboardService', () => {
  it('rejects non-super-admin users on all endpoints', async () => {
    const service = createServiceWithTx({});

    await expect(service.getOverview(NON_SUPER_ADMIN_TENANT)).rejects.toThrow(
      ForbiddenException,
    );
    await expect(
      service.getSubscriptions(NON_SUPER_ADMIN_TENANT),
    ).rejects.toThrow(ForbiddenException);
    await expect(
      service.getAnalytics(NON_SUPER_ADMIN_TENANT, '6m'),
    ).rejects.toThrow(ForbiddenException);
    await expect(
      service.getAccessRoles(NON_SUPER_ADMIN_TENANT),
    ).rejects.toThrow(ForbiddenException);
    await expect(service.getSettings(NON_SUPER_ADMIN_TENANT)).rejects.toThrow(
      ForbiddenException,
    );
  });

  it('computes overview metrics and 6-month onboarding chart from real DB counts', async () => {
    const now = new Date();
    const tx = {
      school: {
        count: vi.fn().mockResolvedValueOnce(3).mockResolvedValueOnce(2),
        findMany: vi
          .fn()
          .mockResolvedValueOnce([{ createdAt: now }, { createdAt: now }])
          .mockResolvedValueOnce([
            {
              id: 's-1',
              ...mockEncryptedSchoolFields(testEncryption, 's-1', {
                name: 'Alpha',
                code: 'ALP-01',
                city: 'Coimbatore',
              }),
              status: SchoolStatus.ACTIVE,
              createdAt: now,
              _count: { students: 50 },
            },
          ]),
      },
      student: {
        count: vi.fn().mockResolvedValueOnce(60).mockResolvedValueOnce(50),
      },
    };

    const service = createServiceWithTx(tx);
    const overview = await service.getOverview(SUPER_ADMIN_TENANT);

    expect(overview.metrics).toEqual({
      totalSchools: 3,
      activeSchools: 2,
      totalStudents: 60,
      eligibleStudents: 50,
      annualPlanValueInr: 10000,
      ratePerStudentInr: 200,
    });
    expect(overview.onboardingByMonth).toHaveLength(6);
    expect(
      overview.onboardingByMonth.find((m) => m.isCurrent)?.schools,
    ).toBe(2);
    expect(overview.statusDistribution).toEqual({
      total: 3,
      active: 2,
      inactive: 1,
    });
    expect(overview.recentSchools[0].studentCount).toBe(50);
  });

  it('supports 3m and 12m ranges in getOverview', async () => {
    const now = new Date();
    const createMockTx = () => ({
      school: {
        count: vi.fn().mockResolvedValueOnce(1).mockResolvedValueOnce(1),
        findMany: vi
          .fn()
          .mockResolvedValueOnce([{ createdAt: now }])
          .mockResolvedValueOnce([]),
      },
      student: {
        count: vi.fn().mockResolvedValueOnce(10).mockResolvedValueOnce(10),
      },
    });

    const service3m = createServiceWithTx(createMockTx());
    const overview3m = await service3m.getOverview(SUPER_ADMIN_TENANT, '3m');
    expect(overview3m.range).toBe('3m');
    expect(overview3m.onboardingByMonth).toHaveLength(3);

    const service12m = createServiceWithTx(createMockTx());
    const overview12m = await service12m.getOverview(SUPER_ADMIN_TENANT, '12m');
    expect(overview12m.range).toBe('12m');
    expect(overview12m.onboardingByMonth).toHaveLength(12);

    const serviceAll = createServiceWithTx(createMockTx());
    const overviewAll = await serviceAll.getOverview(SUPER_ADMIN_TENANT, 'all');
    expect(overviewAll.range).toBe('all');
    expect(overviewAll.onboardingByMonth.length).toBeGreaterThanOrEqual(1);
  });

  it('computes subscriptions estimated plan value from active schools and marks billingAvailable=false', async () => {
    const tx = {
      school: {
        findMany: vi.fn().mockResolvedValue([
          {
            id: 's-1',
            ...mockEncryptedSchoolFields(testEncryption, 's-1', {
              name: 'Active School',
              code: 'ACT-01',
              city: 'Chennai',
            }),
            status: SchoolStatus.ACTIVE,
            academicYears: [{ name: '2026-2027' }],
            _count: { students: 10 },
          },
          {
            id: 's-2',
            ...mockEncryptedSchoolFields(testEncryption, 's-2', {
              name: 'Suspended School',
              code: 'SUS-01',
              city: 'Salem',
            }),
            status: SchoolStatus.SUSPENDED,
            academicYears: [],
            _count: { students: 25 },
          },
        ]),
      },
      academicYear: {
        findMany: vi.fn().mockResolvedValue([{ name: '2026-2027' }]),
      },
    };

    const service = createServiceWithTx(tx);
    const result = await service.getSubscriptions(SUPER_ADMIN_TENANT);

    expect(result.billingAvailable).toBe(false);
    expect(result.summary).toEqual({
      estimatedAnnualPlanValueInr: 2000,
      activeSchoolsCount: 1,
      totalSchoolsCount: 2,
      totalEligibleStudents: 10,
    });
    expect(result.items[1].estimatedAnnualPlanInr).toBe(0);
    expect(tx.school.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        select: expect.objectContaining({
          _count: {
            select: {
              students: { where: { status: StudentStatus.ACTIVE } },
            },
          },
        }),
      }),
    );
  });

  it('preserves genuine zero subscription metrics for an empty database', async () => {
    const tx = {
      school: { findMany: vi.fn().mockResolvedValue([]) },
      academicYear: { findMany: vi.fn().mockResolvedValue([]) },
    };

    const service = createServiceWithTx(tx);
    const result = await service.getSubscriptions(SUPER_ADMIN_TENANT);

    expect(result).toMatchObject({
      billingAvailable: false,
      academicYears: [],
      summary: {
        estimatedAnnualPlanValueInr: 0,
        activeSchoolsCount: 0,
        totalSchoolsCount: 0,
        totalEligibleStudents: 0,
      },
      items: [],
    });
  });

  it('propagates subscription data-source errors instead of returning zero metrics', async () => {
    const tx = {
      school: { findMany: vi.fn().mockRejectedValue(new Error('DB offline')) },
      academicYear: { findMany: vi.fn().mockResolvedValue([]) },
    };

    const service = createServiceWithTx(tx);

    await expect(service.getSubscriptions(SUPER_ADMIN_TENANT)).rejects.toThrow(
      'DB offline',
    );
  });

  it('returns real users and memberships for access-roles with mutationsAvailable=false', async () => {
    const now = new Date();
    const tx = {
      user: {
        findMany: vi.fn().mockResolvedValue([
          {
            id: 'u-1',
            ...mockEncryptedUserFields(testEncryption, 'u-1', {
              email: 'sa@simpluxe.in',
              fullName: 'Super Admin',
              phone: null,
            }),
            isPlatformSuperAdmin: true,
            status: 'ACTIVE',
            createdAt: now,
            memberships: [],
          },
          {
            id: 'u-2',
            ...mockEncryptedUserFields(testEncryption, 'u-2', {
              email: 'admin@school.in',
              fullName: 'School Admin',
              phone: '+91 90000 00001',
            }),
            isPlatformSuperAdmin: false,
            status: 'ACTIVE',
            createdAt: now,
            memberships: [
              {
                id: 'm-1',
                role: MembershipRole.SCHOOL_ADMIN,
                status: 'ACTIVE',
                schoolId: 's-1',
                createdAt: now,
                school: {
                  id: 's-1',
                  ...mockEncryptedSchoolFields(testEncryption, 's-1', {
                    name: 'Alpha',
                    code: 'ALP-01',
                    city: 'Coimbatore',
                  }),
                },
              },
            ],
          },
        ]),
      },
      school: {
        findMany: vi
          .fn()
          .mockResolvedValue([
            {
              id: 's-1',
              ...mockEncryptedSchoolFields(testEncryption, 's-1', {
                name: 'Alpha',
                code: 'ALP-01',
                city: 'Coimbatore',
              }),
            },
          ]),
      },
    };

    const service = createServiceWithTx(tx);
    const result = await service.getAccessRoles(SUPER_ADMIN_TENANT);

    expect(result.mutationsAvailable).toBe(false);
    expect(result.summary.platformAdminsCount).toBe(1);
    expect(result.summary.schoolAdminsCount).toBe(1);
    expect(result.summary.totalAccountsCount).toBe(2);
    expect(result.accounts.map((a) => a.role)).toEqual([
      'SUPER_ADMIN',
      'SCHOOL_ADMIN',
    ]);
  });
});
