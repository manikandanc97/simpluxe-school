import {
  Controller,
  ForbiddenException,
  Get,
  INestApplication,
  Param,
  UseGuards,
} from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import {
  MembershipRole,
  MembershipStatus,
  UserStatus,
} from '../../generated/prisma/enums.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { JwtVerifierService } from '../auth/jwt-verifier.service.js';
import {
  createTestEncryptionService,
  mockEncryptedSchoolFields,
  mockEncryptedUserFields,
} from '../crypto/crypto-test.helpers.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { PrismaService } from '../database/prisma.service.js';
import { CurrentTenant } from './current-tenant.decorator.js';
import { RequireSchool, Roles, SuperAdminOnly } from './roles.decorator.js';
import { RolesGuard } from './roles.guard.js';
import { TenantContextService } from './tenant-context.service.js';
import { TenantGuard } from './tenant.guard.js';
import type { TenantContext } from './tenant.types.js';

@Controller('test-tenant')
class TestTenantController {
  @Get('schools/:schoolId/admin')
  @UseGuards(AuthGuard, TenantGuard, RolesGuard)
  @Roles(MembershipRole.SCHOOL_ADMIN)
  getSchoolAdminRoute(
    @Param('schoolId') _schoolId: string,
    @CurrentTenant() tenant: TenantContext,
  ) {
    return {
      userId: tenant.user.id,
      activeSchoolId: tenant.activeSchoolId,
      activeRoles: tenant.activeRoles,
    };
  }

  @Get('teacher-header')
  @UseGuards(AuthGuard, TenantGuard, RolesGuard)
  @Roles(MembershipRole.TEACHER)
  getTeacherRoute(@CurrentTenant() tenant: TenantContext) {
    return {
      activeSchoolId: tenant.activeSchoolId,
      activeRoles: tenant.activeRoles,
    };
  }

  @Get('super-admin')
  @UseGuards(AuthGuard, TenantGuard, RolesGuard)
  @SuperAdminOnly()
  getSuperAdminRoute(@CurrentTenant() tenant: TenantContext) {
    return { isSuperAdmin: tenant.isSuperAdmin };
  }

  @Get('school-required')
  @UseGuards(AuthGuard, TenantGuard, RolesGuard)
  @RequireSchool()
  getSchoolRequired(@CurrentTenant() tenant: TenantContext) {
    return { activeSchoolId: tenant.activeSchoolId };
  }

  @Get('roles-without-tenant-guard')
  @UseGuards(RolesGuard)
  @Roles(MembershipRole.TEACHER)
  getMisconfiguredRoute() {
    return { ok: true };
  }
}

describe('TenantGuard & RolesGuard', () => {
  const userId = '11111111-1111-4111-8111-111111111111';
  const superAdminId = '99999999-9999-4999-8999-999999999999';
  const disabledUserId = '88888888-8888-4888-8888-888888888888';
  const schoolAId = '22222222-2222-4222-8222-222222222222';
  const schoolBId = '33333333-3333-4333-8333-333333333333';
  const spoofedSchoolId = '44444444-4444-4444-8444-444444444444';

  let app: INestApplication;

  const verifyAccessToken = vi.fn(async (token: string) => {
    const sub =
      token === 'super-token'
        ? superAdminId
        : token === 'disabled-token'
          ? disabledUserId
          : userId;

    return {
      userId: sub,
      email: `${sub}@school.edu`,
      role: 'authenticated',
      claims: {
        sub,
        iss: 'https://example.supabase.co/auth/v1',
        aud: 'authenticated',
        exp: Math.floor(Date.now() / 1000) + 300,
      },
    };
  });

  const encryption = createTestEncryptionService();

  const mockPrisma = {
    runInTenantTransaction: vi.fn(
      async (
        ctx: { userId: string },
        fn: (tx: unknown) => Promise<unknown>,
      ) => {
        const tx = {
          user: {
            findUnique: vi.fn(async () => {
              if (ctx.userId === disabledUserId) {
                return {
                  id: disabledUserId,
                  ...mockEncryptedUserFields(encryption, disabledUserId, {
                    email: 'disabled@school.edu',
                    fullName: 'Disabled User',
                  }),
                  status: UserStatus.DISABLED,
                  isPlatformSuperAdmin: false,
                };
              }
              if (ctx.userId === superAdminId) {
                return {
                  id: superAdminId,
                  ...mockEncryptedUserFields(encryption, superAdminId, {
                    email: 'super@school.edu',
                    fullName: 'Super Admin',
                  }),
                  status: UserStatus.ACTIVE,
                  isPlatformSuperAdmin: true,
                };
              }
              return {
                id: userId,
                ...mockEncryptedUserFields(encryption, userId, {
                  email: 'multi@school.edu',
                  fullName: 'Multi User',
                }),
                status: UserStatus.ACTIVE,
                isPlatformSuperAdmin: false,
              };
            }),
          },
          schoolMembership: {
            findMany: vi.fn(async () => {
              if (ctx.userId !== userId) {
                return [];
              }
              return [
                {
                  id: 'mem-a',
                  schoolId: schoolAId,
                  role: MembershipRole.SCHOOL_ADMIN,
                  status: MembershipStatus.ACTIVE,
                  school: {
                    id: schoolAId,
                    ...mockEncryptedSchoolFields(encryption, schoolAId, {
                      name: 'School A',
                      code: 'SCH-A',
                      city: 'Chennai',
                    }),
                  },
                },
                {
                  id: 'mem-b',
                  schoolId: schoolBId,
                  role: MembershipRole.TEACHER,
                  status: MembershipStatus.ACTIVE,
                  school: {
                    id: schoolBId,
                    ...mockEncryptedSchoolFields(encryption, schoolBId, {
                      name: 'School B',
                      code: 'SCH-B',
                      city: 'Salem',
                    }),
                  },
                },
              ];
            }),
          },
        };
        return fn(tx);
      },
    ),
    requireTransactionClient: vi.fn(() => {
      throw new ForbiddenException(
        'Protected database query requires an active tenant transaction context',
      );
    }),
  };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [TestTenantController],
      providers: [
        AuthGuard,
        TenantGuard,
        RolesGuard,
        TenantContextService,
        {
          provide: EncryptionService,
          useValue: encryption,
        },
        {
          provide: JwtVerifierService,
          useValue: { verifyAccessToken },
        },
        {
          provide: PrismaService,
          useValue: mockPrisma,
        },
      ],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('rejects missing AuthGuard user context with HTTP 401 before TenantGuard', async () => {
    await request(app.getHttpServer())
      .get(`/test-tenant/schools/${schoolAId}/admin`)
      .expect(401);
  });

  it('rejects disabled users with HTTP 403', async () => {
    await request(app.getHttpServer())
      .get(`/test-tenant/schools/${schoolAId}/admin`)
      .set('Authorization', 'Bearer disabled-token')
      .expect(403);
  });

  it('rejects spoofed school IDs with HTTP 403', async () => {
    await request(app.getHttpServer())
      .get(`/test-tenant/schools/${spoofedSchoolId}/admin`)
      .set('Authorization', 'Bearer user-token')
      .expect(403);
  });

  it('rejects conflicting route param and x-school-id header with HTTP 403', async () => {
    await request(app.getHttpServer())
      .get(`/test-tenant/schools/${schoolAId}/admin`)
      .set('Authorization', 'Bearer user-token')
      .set('x-school-id', schoolBId)
      .expect(403);
  });

  it('prevents cross-school role escalation (SCHOOL_ADMIN in School A cannot access admin route for School B)', async () => {
    await request(app.getHttpServer())
      .get(`/test-tenant/schools/${schoolAId}/admin`)
      .set('Authorization', 'Bearer user-token')
      .expect(200)
      .expect(({ body }) => {
        expect(body).toEqual({
          userId,
          activeSchoolId: schoolAId,
          activeRoles: [MembershipRole.SCHOOL_ADMIN],
        });
      });

    // User is TEACHER (not SCHOOL_ADMIN) in School B -> 403 Forbidden
    await request(app.getHttpServer())
      .get(`/test-tenant/schools/${schoolBId}/admin`)
      .set('Authorization', 'Bearer user-token')
      .expect(403);

    // User can access TEACHER route for School B via x-school-id
    await request(app.getHttpServer())
      .get('/test-tenant/teacher-header')
      .set('Authorization', 'Bearer user-token')
      .set('x-school-id', schoolBId)
      .expect(200)
      .expect(({ body }) => {
        expect(body).toEqual({
          activeSchoolId: schoolBId,
          activeRoles: [MembershipRole.TEACHER],
        });
      });
  });

  it('enforces @SuperAdminOnly() and @RequireSchool() with HTTP 403', async () => {
    await request(app.getHttpServer())
      .get('/test-tenant/super-admin')
      .set('Authorization', 'Bearer user-token')
      .expect(403);

    await request(app.getHttpServer())
      .get('/test-tenant/super-admin')
      .set('Authorization', 'Bearer super-token')
      .expect(200)
      .expect({ isSuperAdmin: true });

    await request(app.getHttpServer())
      .get('/test-tenant/school-required')
      .set('Authorization', 'Bearer user-token')
      .expect(403);
  });

  it('fails closed when RolesGuard is used without TenantGuard', async () => {
    await request(app.getHttpServer())
      .get('/test-tenant/roles-without-tenant-guard')
      .expect(403);
  });
});
