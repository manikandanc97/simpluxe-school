import {
  ForbiddenException,
  INestApplication,
  ValidationPipe,
} from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { ThrottlerModule } from '@nestjs/throttler';
import request from 'supertest';
import {
  MembershipRole,
  MembershipStatus,
  UserStatus,
} from '../../generated/prisma/enums.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import { TenantGuard } from '../tenant/tenant.guard.js';
import { AuthController } from './auth.controller.js';
import { AuthGuard } from './auth.guard.js';
import { AuthService } from './auth.service.js';
import { JwtVerifierService } from './jwt-verifier.service.js';
import { SupabaseClientsService } from './supabase-clients.service.js';

describe('AuthController (Phase 2D)', () => {
  const userId = '11111111-1111-4111-8111-111111111111';
  const schoolId = '22222222-2222-4222-8222-222222222222';

  let app: INestApplication;

  const signInWithPassword = vi.fn();
  const refreshSession = vi.fn();
  const signInWithOAuth = vi.fn();
  const exchangeCodeForSession = vi.fn();
  const adminSignOut = vi.fn();
  const adminUpdateUserById = vi.fn();
  const adminGetUserById = vi.fn();
  const createIsolatedAuthClient = vi.fn(() => ({
    auth: {
      signInWithPassword,
      refreshSession,
    },
  }));
  const createIsolatedPkceClient = vi.fn((storage: { setItem: (k: string, v: string) => void }) => ({
    auth: {
      signInWithOAuth: async (args: unknown) => {
        storage.setItem('sb-pkce-code-verifier', 'test-pkce-verifier');
        return signInWithOAuth(args);
      },
      exchangeCodeForSession,
    },
  }));

  const verifyAccessToken = vi.fn(async (token: string) => ({
    userId,
    email: 'teacher@school.edu',
    role: 'authenticated',
    aal: 'aal1',
    claims: {
      sub: userId,
      iss: 'https://example.supabase.co/auth/v1',
      aud: 'authenticated',
      exp: Math.floor(Date.now() / 1000) + 300,
      token,
    },
  }));

  const resolveTenantContext = vi.fn(async () => ({
    user: {
      id: userId,
      email: 'teacher@school.edu',
      fullName: 'Teacher User',
      status: UserStatus.ACTIVE,
      isPlatformSuperAdmin: false,
    },
    isSuperAdmin: false,
    memberships: [
      {
        membershipId: 'mem-1',
        schoolId,
        schoolName: 'School A',
        schoolCode: 'SCH-A',
        role: MembershipRole.TEACHER,
        status: MembershipStatus.ACTIVE,
      },
    ],
    activeSchoolId: schoolId,
    activeRoles: [MembershipRole.TEACHER],
  }));

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [
        ThrottlerModule.forRoot([
          {
            name: 'auth',
            ttl: 60_000,
            limit: 10,
          },
        ]),
      ],
      controllers: [AuthController],
      providers: [
        AuthService,
        AuthGuard,
        TenantGuard,
        {
          provide: SupabaseClientsService,
          useValue: {
            createIsolatedAuthClient,
            createIsolatedPkceClient,
            getAdminClient: () => ({
              auth: {
                admin: {
                  signOut: adminSignOut,
                  updateUserById: adminUpdateUserById,
                  getUserById: adminGetUserById,
                },
              },
            }),
          },
        },
        {
          provide: JwtVerifierService,
          useValue: { verifyAccessToken },
        },
        {
          provide: TenantContextService,
          useValue: { resolveTenantContext },
        },
      ],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    signInWithPassword.mockReset();
    refreshSession.mockReset();
    adminSignOut.mockReset();
    adminUpdateUserById.mockReset();
    adminGetUserById.mockReset();
    createIsolatedAuthClient.mockClear();
    verifyAccessToken.mockClear();
    resolveTenantContext.mockClear();
  });

  it('logs in with a request-isolated client, verifies JWT, and resolves tenant context', async () => {
    signInWithPassword.mockResolvedValueOnce({
      data: {
        session: {
          access_token: 'access-1',
          refresh_token: 'refresh-1',
          expires_at: 1900000000,
          expires_in: 3600,
        },
      },
      error: null,
    });

    const res = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'Teacher@School.edu', password: 'secret-password', schoolId })
      .expect(200);

    expect(createIsolatedAuthClient).toHaveBeenCalledTimes(1);
    expect(signInWithPassword).toHaveBeenCalledWith({
      email: 'teacher@school.edu',
      password: 'secret-password',
    });
    expect(verifyAccessToken).toHaveBeenCalledWith('access-1');
    expect(resolveTenantContext).toHaveBeenCalledWith(userId, schoolId);
    expect(res.body.accessToken).toBe('access-1');
    expect(res.body.refreshToken).toBe('refresh-1');
    expect(res.body.tenant.activeSchoolId).toBe(schoolId);
  });

  it('returns generic 401 Invalid credentials when Supabase login fails', async () => {
    signInWithPassword.mockResolvedValueOnce({
      data: { session: null },
      error: { message: 'Email not confirmed or user not found' },
    });

    const res = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'unknown@school.edu', password: 'wrong' })
      .expect(401);

    expect(res.body.message).toBe('Invalid credentials');
  });

  it('rejects disabled or unauthorized users with HTTP 403 during login', async () => {
    signInWithPassword.mockResolvedValueOnce({
      data: {
        session: {
          access_token: 'access-disabled',
          refresh_token: 'refresh-disabled',
          expires_at: 1900000000,
          expires_in: 3600,
        },
      },
      error: null,
    });
    resolveTenantContext.mockRejectedValueOnce(
      new ForbiddenException('User account is disabled or inactive'),
    );

    await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'disabled@school.edu', password: 'secret' })
      .expect(403);
  });

  it('rotates refresh tokens via isolated client and rejects invalid refresh tokens with 401', async () => {
    refreshSession.mockResolvedValueOnce({
      data: {
        session: {
          access_token: 'access-2',
          refresh_token: 'refresh-2',
          expires_at: 1900003600,
          expires_in: 3600,
        },
      },
      error: null,
    });

    const okRes = await request(app.getHttpServer())
      .post('/auth/refresh')
      .send({ refreshToken: 'refresh-1', schoolId })
      .expect(200);

    expect(okRes.body.accessToken).toBe('access-2');
    expect(okRes.body.refreshToken).toBe('refresh-2');

    refreshSession.mockResolvedValueOnce({
      data: { session: null },
      error: { message: 'Invalid Refresh Token: Already Used' },
    });

    await request(app.getHttpServer())
      .post('/auth/refresh')
      .send({ refreshToken: 'reused-token' })
      .expect(401);
  });

  it('revokes session idempotently on POST /auth/logout', async () => {
    adminSignOut.mockResolvedValueOnce({ data: null, error: null });

    await request(app.getHttpServer())
      .post('/auth/logout')
      .set('Authorization', 'Bearer access-1')
      .expect(200)
      .expect({ success: true });

    expect(adminSignOut).toHaveBeenCalledWith('access-1', 'local');
  });

  it('sets a password only for a verified dummy School Admin invitation', async () => {
    resolveTenantContext.mockResolvedValueOnce({
      user: {
        id: userId,
        email: 'dummy.admin@example.test',
        fullName: 'Dummy Admin',
        status: UserStatus.ACTIVE,
        isPlatformSuperAdmin: false,
      },
      isSuperAdmin: false,
      memberships: [{
        membershipId: 'mem-dummy',
        schoolId,
        schoolName: 'Dummy School',
        schoolCode: 'DUMMY',
        role: MembershipRole.SCHOOL_ADMIN,
        status: MembershipStatus.ACTIVE,
      }],
      activeSchoolId: null,
      activeRoles: [],
    });
    adminUpdateUserById.mockResolvedValueOnce({ data: { user: { id: userId } }, error: null });
    adminGetUserById.mockResolvedValueOnce({
      data: { user: { id: userId, user_metadata: { simpluxe_invite_nonce: 'dummy-nonce' } } },
      error: null,
    });

    await request(app.getHttpServer())
      .post('/auth/setup-password')
      .send({ accessToken: 'dummy-invite-access-token-long-enough', password: 'Dummy-password-2026!' })
      .expect(200)
      .expect({ success: true });

    expect(verifyAccessToken).toHaveBeenCalledWith('dummy-invite-access-token-long-enough');
    expect(adminUpdateUserById).toHaveBeenCalledWith(userId, {
      password: 'Dummy-password-2026!',
      user_metadata: { simpluxe_invite_nonce: null },
    });
  });

  it('enforces AuthGuard and TenantGuard on GET /auth/session', async () => {
    await request(app.getHttpServer()).get('/auth/session').expect(401);

    const res = await request(app.getHttpServer())
      .get('/auth/session')
      .set('Authorization', 'Bearer access-1')
      .set('x-school-id', schoolId)
      .expect(200);

    expect(res.body.user.userId).toBe(userId);
    expect(res.body.tenant.activeSchoolId).toBe(schoolId);
  });

  it('enforces rate limiting (429) on POST /auth/login', async () => {
    signInWithPassword.mockResolvedValue({
      data: { session: null },
      error: { message: 'Invalid' },
    });

    let got429 = false;
    for (let i = 0; i < 12; i++) {
      const res = await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: 'rate@school.edu', password: 'bad' });
      if (res.status === 429) {
        got429 = true;
        break;
      }
    }

    expect(got429).toBe(true);
  });

  it('starts PKCE Google OAuth with only basic scopes and completes single-use callback for Teacher', async () => {
    signInWithOAuth.mockResolvedValueOnce({
      data: {
        provider: 'google',
        url: 'https://example.supabase.co/auth/v1/authorize?provider=google',
      },
      error: null,
    });

    const startRes = await request(app.getHttpServer())
      .post('/auth/oauth/google/start')
      .send({
        redirectTo: 'http://localhost:3000/api/auth/oauth/google/callback',
        portal: 'teacher',
      })
      .expect(200);

    expect(startRes.body.authorizationUrl).toContain('provider=google');
    expect(typeof startRes.body.flowId).toBe('string');
    expect(typeof startRes.body.state).toBe('string');
    expect(signInWithOAuth).toHaveBeenCalledWith({
      provider: 'google',
      options: {
        redirectTo: 'http://localhost:3000/api/auth/oauth/google/callback',
        scopes: 'openid email profile',
        queryParams: { prompt: 'select_account' },
      },
    });

    exchangeCodeForSession.mockResolvedValueOnce({
      data: {
        session: {
          access_token: 'oauth-acc-1',
          refresh_token: 'oauth-ref-1',
          expires_at: 2_000_000_000,
          expires_in: 3600,
        },
        user: { id: userId },
      },
      error: null,
    });
    adminGetUserById.mockResolvedValueOnce({
      data: {
        user: {
          id: userId,
          email: 'teacher@school.edu',
          email_confirmed_at: '2026-01-01T00:00:00Z',
          identities: [
            {
              provider: 'google',
              identity_data: {
                email: 'teacher@school.edu',
                email_verified: true,
              },
            },
          ],
          user_metadata: {},
        },
      },
      error: null,
    });

    const callbackRes = await request(app.getHttpServer())
      .post('/auth/oauth/google/callback')
      .send({
        code: 'oauth-code-1',
        flowId: startRes.body.flowId,
        state: startRes.body.state,
      })
      .expect(200);

    expect(callbackRes.body.accessToken).toBe('oauth-acc-1');
    expect(callbackRes.body.tenant.activeRoles).toEqual([MembershipRole.TEACHER]);

    // Single-use enforcement: replaying the same flowId must fail.
    await request(app.getHttpServer())
      .post('/auth/oauth/google/callback')
      .send({
        code: 'oauth-code-1',
        flowId: startRes.body.flowId,
        state: startRes.body.state,
      })
      .expect(401);
  });

  it('rejects OAuth callback on state mismatch, unverified Google email, or role mismatch and revokes session', async () => {
    signInWithOAuth.mockResolvedValue({
      data: {
        provider: 'google',
        url: 'https://example.supabase.co/auth/v1/authorize?provider=google',
      },
      error: null,
    });

    // 1. State mismatch
    const s1 = await request(app.getHttpServer())
      .post('/auth/oauth/google/start')
      .send({
        redirectTo: 'http://localhost:3000/api/auth/oauth/google/callback',
        portal: 'parent',
      })
      .expect(200);

    await request(app.getHttpServer())
      .post('/auth/oauth/google/callback')
      .send({
        code: 'oauth-code-2',
        flowId: s1.body.flowId,
        state: 'wrong-state',
      })
      .expect(401);

    // 2. Unverified email / missing Google identity
    const s2 = await request(app.getHttpServer())
      .post('/auth/oauth/google/start')
      .send({
        redirectTo: 'http://localhost:3000/api/auth/oauth/google/callback',
        portal: 'teacher',
      })
      .expect(200);

    exchangeCodeForSession.mockResolvedValueOnce({
      data: {
        session: {
          access_token: 'oauth-acc-bad',
          refresh_token: 'oauth-ref-bad',
          expires_at: 2_000_000_000,
          expires_in: 3600,
        },
      },
      error: null,
    });
    adminGetUserById.mockResolvedValueOnce({
      data: {
        user: {
          id: userId,
          email: 'teacher@school.edu',
          email_confirmed_at: null,
          identities: [{ provider: 'google', identity_data: { email_verified: false } }],
        },
      },
      error: null,
    });

    await request(app.getHttpServer())
      .post('/auth/oauth/google/callback')
      .send({
        code: 'oauth-code-3',
        flowId: s2.body.flowId,
        state: s2.body.state,
      })
      .expect(403);
    expect(adminSignOut).toHaveBeenCalledWith('oauth-acc-bad', 'local');

    // 3. Role mismatch (Teacher attempting Super Admin portal)
    const s3 = await request(app.getHttpServer())
      .post('/auth/oauth/google/start')
      .send({
        redirectTo: 'http://localhost:3000/api/auth/oauth/google/callback',
        portal: 'super-admin',
      })
      .expect(200);

    exchangeCodeForSession.mockResolvedValueOnce({
      data: {
        session: {
          access_token: 'oauth-acc-mismatch',
          refresh_token: 'oauth-ref-mismatch',
          expires_at: 2_000_000_000,
          expires_in: 3600,
        },
      },
      error: null,
    });
    adminGetUserById.mockResolvedValueOnce({
      data: {
        user: {
          id: userId,
          email: 'teacher@school.edu',
          email_confirmed_at: '2026-01-01T00:00:00Z',
          identities: [
            {
              provider: 'google',
              identity_data: { email: 'teacher@school.edu', email_verified: true },
            },
          ],
        },
      },
      error: null,
    });

    await request(app.getHttpServer())
      .post('/auth/oauth/google/callback')
      .send({
        code: 'oauth-code-4',
        flowId: s3.body.flowId,
        state: s3.body.state,
      })
      .expect(403);
    expect(adminSignOut).toHaveBeenCalledWith('oauth-acc-mismatch', 'local');
  });

  it('supports authorized School Admin first-time Google onboarding without password creation', async () => {
    signInWithOAuth.mockResolvedValueOnce({
      data: {
        provider: 'google',
        url: 'https://example.supabase.co/auth/v1/authorize?provider=google',
      },
      error: null,
    });

    const startRes = await request(app.getHttpServer())
      .post('/auth/oauth/google/start')
      .send({
        redirectTo: 'http://localhost:3000/api/auth/oauth/google/callback',
        portal: 'school-admin',
      })
      .expect(200);

    exchangeCodeForSession.mockResolvedValueOnce({
      data: {
        session: {
          access_token: 'oauth-invite-acc',
          refresh_token: 'oauth-invite-ref',
          expires_at: 2_000_000_000,
          expires_in: 3600,
        },
      },
      error: null,
    });
    adminGetUserById.mockResolvedValueOnce({
      data: {
        user: {
          id: userId,
          email: 'invited.admin@school.edu',
          email_confirmed_at: '2026-01-01T00:00:00Z',
          identities: [
            {
              provider: 'google',
              identity_data: {
                email: 'invited.admin@school.edu',
                email_verified: true,
              },
            },
          ],
          user_metadata: {
            simpluxe_invite_nonce: 'invite-nonce-123',
          },
        },
      },
      error: null,
    });
    verifyAccessToken.mockResolvedValueOnce({
      userId,
      email: 'invited.admin@school.edu',
      role: 'authenticated',
      aal: 'aal1',
      claims: {
        sub: userId,
        iss: 'https://example.supabase.co/auth/v1',
        aud: 'authenticated',
        exp: Math.floor(Date.now() / 1000) + 300,
      },
    });
    resolveTenantContext.mockResolvedValueOnce({
      user: {
        id: userId,
        email: 'invited.admin@school.edu',
        fullName: 'Invited Admin',
        status: UserStatus.ACTIVE,
        isPlatformSuperAdmin: false,
      },
      isSuperAdmin: false,
      memberships: [
        {
          membershipId: 'mem-admin',
          schoolId,
          schoolName: 'School A',
          schoolCode: 'SCH-A',
          role: MembershipRole.SCHOOL_ADMIN,
          status: MembershipStatus.ACTIVE,
        },
      ],
      activeSchoolId: schoolId,
      activeRoles: [MembershipRole.SCHOOL_ADMIN],
    });
    adminUpdateUserById.mockResolvedValueOnce({ data: { user: { id: userId } }, error: null });

    const res = await request(app.getHttpServer())
      .post('/auth/oauth/google/callback')
      .send({
        code: 'oauth-invite-code',
        flowId: startRes.body.flowId,
        state: startRes.body.state,
      })
      .expect(200);

    expect(res.body.tenant.activeRoles).toEqual([MembershipRole.SCHOOL_ADMIN]);
    expect(adminUpdateUserById).toHaveBeenCalledWith(userId, {
      user_metadata: { simpluxe_invite_nonce: null },
    });
  });

  it('supports unified common Google OAuth for single-workspace users and denies Super Admin on common portal', async () => {
    signInWithOAuth.mockResolvedValue({
      data: {
        provider: 'google',
        url: 'https://example.supabase.co/auth/v1/authorize?provider=google',
      },
      error: null,
    });

    const startRes = await request(app.getHttpServer())
      .post('/auth/oauth/google/start')
      .send({
        redirectTo: 'http://localhost:3000/api/auth/oauth/google/callback',
        portal: 'common',
      })
      .expect(200);

    exchangeCodeForSession.mockResolvedValueOnce({
      data: {
        session: {
          access_token: 'oauth-common-acc',
          refresh_token: 'oauth-common-ref',
          expires_at: 2_000_000_000,
          expires_in: 3600,
        },
      },
      error: null,
    });
    adminGetUserById.mockResolvedValueOnce({
      data: {
        user: {
          id: userId,
          email: 'teacher@school.edu',
          email_confirmed_at: '2026-01-01T00:00:00Z',
          identities: [
            {
              provider: 'google',
              identity_data: { email: 'teacher@school.edu', email_verified: true },
            },
          ],
        },
      },
      error: null,
    });
    resolveTenantContext
      .mockResolvedValueOnce({
        user: {
          id: userId,
          email: 'teacher@school.edu',
          fullName: 'Teacher User',
          status: UserStatus.ACTIVE,
          isPlatformSuperAdmin: false,
        },
        isSuperAdmin: false,
        memberships: [
          {
            membershipId: 'mem-1',
            schoolId,
            schoolName: 'School A',
            schoolCode: 'SCH-A',
            role: MembershipRole.TEACHER,
            status: MembershipStatus.ACTIVE,
          },
        ],
        activeSchoolId: null,
        activeRoles: [],
      })
      .mockResolvedValueOnce({
        user: {
          id: userId,
          email: 'teacher@school.edu',
          fullName: 'Teacher User',
          status: UserStatus.ACTIVE,
          isPlatformSuperAdmin: false,
        },
        isSuperAdmin: false,
        memberships: [
          {
            membershipId: 'mem-1',
            schoolId,
            schoolName: 'School A',
            schoolCode: 'SCH-A',
            role: MembershipRole.TEACHER,
            status: MembershipStatus.ACTIVE,
          },
        ],
        activeSchoolId: schoolId,
        activeRoles: [MembershipRole.TEACHER],
      });

    const singleRes = await request(app.getHttpServer())
      .post('/auth/oauth/google/callback')
      .send({
        code: 'oauth-common-code',
        flowId: startRes.body.flowId,
        state: startRes.body.state,
      })
      .expect(200);

    expect(singleRes.body.tenant.activeSchoolId).toBe(schoolId);
    expect(singleRes.body.tenant.activeRoles).toEqual([MembershipRole.TEACHER]);

    // Super Admin must be isolated from common portal login
    const superStartRes = await request(app.getHttpServer())
      .post('/auth/oauth/google/start')
      .send({
        redirectTo: 'http://localhost:3000/api/auth/oauth/google/callback',
        portal: 'common',
      })
      .expect(200);

    exchangeCodeForSession.mockResolvedValueOnce({
      data: {
        session: {
          access_token: 'oauth-super-acc',
          refresh_token: 'oauth-super-ref',
          expires_at: 2_000_000_000,
          expires_in: 3600,
        },
      },
      error: null,
    });
    adminGetUserById.mockResolvedValueOnce({
      data: {
        user: {
          id: userId,
          email: 'super@simpluxe.edu',
          email_confirmed_at: '2026-01-01T00:00:00Z',
          identities: [
            {
              provider: 'google',
              identity_data: { email: 'super@simpluxe.edu', email_verified: true },
            },
          ],
        },
      },
      error: null,
    });
    verifyAccessToken.mockResolvedValueOnce({
      userId,
      email: 'super@simpluxe.edu',
      role: 'authenticated',
      aal: 'aal1',
      claims: {
        sub: userId,
        iss: 'https://example.supabase.co/auth/v1',
        aud: 'authenticated',
        exp: Math.floor(Date.now() / 1000) + 300,
      },
    });
    resolveTenantContext.mockResolvedValueOnce({
      user: {
        id: userId,
        email: 'super@simpluxe.edu',
        fullName: 'Super Admin',
        status: UserStatus.ACTIVE,
        isPlatformSuperAdmin: true,
      },
      isSuperAdmin: true,
      memberships: [],
      activeSchoolId: null,
      activeRoles: [],
    });

    await request(app.getHttpServer())
      .post('/auth/oauth/google/callback')
      .send({
        code: 'oauth-super-code',
        flowId: superStartRes.body.flowId,
        state: superStartRes.body.state,
      })
      .expect(403);

    expect(adminSignOut).toHaveBeenCalledWith('oauth-super-acc', 'local');
  });
});
