import { ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { randomBytes, timingSafeEqual } from 'node:crypto';
import type { SupportedStorage, User as SupabaseAuthUser } from '@supabase/supabase-js';
import { MembershipRole } from '../../generated/prisma/enums.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import type { AuthenticatedUser } from './auth.types.js';
import {
  LoginDto,
  OAuthCallbackDto,
  OAuthStartDto,
  RefreshDto,
  SetupPasswordDto,
  type OAuthPortal,
} from './dto/auth.dto.js';
import { JwtVerifierService } from './jwt-verifier.service.js';
import { SupabaseClientsService } from './supabase-clients.service.js';

export interface AuthSessionResult {
  accessToken: string;
  refreshToken: string;
  expiresAt: number | null;
  expiresIn: number | null;
  user: AuthenticatedUser;
  tenant: TenantContext;
}

export interface OAuthStartResult {
  authorizationUrl: string;
  flowId: string;
  state: string;
  expiresInSeconds: number;
}

interface PendingOAuthFlow {
  flowId: string;
  state: string;
  portal: OAuthPortal;
  schoolId: string | null;
  pkceStorage: Map<string, string>;
  expiresAt: number;
}

const OAUTH_FLOW_TTL_MS = 5 * 60 * 1000;
const MAX_PENDING_OAUTH_FLOWS = 10_000;
const GOOGLE_OAUTH_SCOPES = 'openid email profile';

const PORTAL_REQUIRED_ROLE: Record<
  Exclude<OAuthPortal, 'super-admin' | 'common'>,
  MembershipRole
> = {
  'school-admin': MembershipRole.SCHOOL_ADMIN,
  teacher: MembershipRole.TEACHER,
  parent: MembershipRole.PARENT,
};

function createMapStorage(store: Map<string, string>): SupportedStorage {
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
  };
}

function constantTimeStringEqual(a: string, b: string): boolean {
  const aBuf = Buffer.from(a, 'utf8');
  const bBuf = Buffer.from(b, 'utf8');
  if (aBuf.length !== bBuf.length) {
    return false;
  }
  return timingSafeEqual(aBuf, bBuf);
}

@Injectable()
export class AuthService {
  private readonly pendingOAuthFlows = new Map<string, PendingOAuthFlow>();

  constructor(
    private readonly supabaseClients: SupabaseClientsService,
    private readonly jwtVerifier: JwtVerifierService,
    private readonly tenantContextService: TenantContextService,
  ) {}

  async login(dto: LoginDto): Promise<AuthSessionResult> {
    const authClient = this.supabaseClients.createIsolatedAuthClient();
    const { data, error } = await authClient.auth.signInWithPassword({
      email: dto.email.trim().toLowerCase(),
      password: dto.password,
    });

    if (
      error ||
      !data.session?.access_token ||
      !data.session.refresh_token
    ) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const verifiedUser = await this.jwtVerifier.verifyAccessToken(
      data.session.access_token,
    );
    const tenant = await this.tenantContextService.resolveTenantContext(
      verifiedUser.userId,
      dto.schoolId ?? null,
    );

    return {
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      expiresAt: data.session.expires_at ?? null,
      expiresIn: data.session.expires_in ?? null,
      user: verifiedUser,
      tenant,
    };
  }

  async refresh(dto: RefreshDto): Promise<AuthSessionResult> {
    const authClient = this.supabaseClients.createIsolatedAuthClient();
    const { data, error } = await authClient.auth.refreshSession({
      refresh_token: dto.refreshToken,
    });

    if (
      error ||
      !data.session?.access_token ||
      !data.session.refresh_token
    ) {
      throw new UnauthorizedException('Invalid or expired session');
    }

    const verifiedUser = await this.jwtVerifier.verifyAccessToken(
      data.session.access_token,
    );
    const tenant = await this.tenantContextService.resolveTenantContext(
      verifiedUser.userId,
      dto.schoolId ?? null,
    );

    return {
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      expiresAt: data.session.expires_at ?? null,
      expiresIn: data.session.expires_in ?? null,
      user: verifiedUser,
      tenant,
    };
  }

  async logout(accessToken?: string): Promise<{ success: true }> {
    if (accessToken && accessToken.trim().length > 0) {
      try {
        await this.supabaseClients
          .getAdminClient()
          .auth.admin.signOut(accessToken.trim(), 'local');
      } catch {
        // Logout must remain idempotent even if the upstream token already expired.
      }
    }

    return { success: true };
  }

  async setupPassword(dto: SetupPasswordDto): Promise<{ success: true }> {
    const verifiedUser = await this.jwtVerifier.verifyAccessToken(
      dto.accessToken,
    );
    const tenant = await this.tenantContextService.resolveTenantContext(
      verifiedUser.userId,
      null,
    );
    const isSchoolAdmin = tenant.memberships.some(
      (membership) => membership.role === MembershipRole.SCHOOL_ADMIN,
    );
    if (!isSchoolAdmin || tenant.isSuperAdmin) {
      throw new ForbiddenException('School Admin invitation required');
    }

    const admin = this.supabaseClients.getAdminClient().auth.admin;
    const { data: authData, error: authLookupError } =
      await admin.getUserById(verifiedUser.userId);
    const inviteNonce = authData.user?.user_metadata?.simpluxe_invite_nonce;
    if (authLookupError || typeof inviteNonce !== 'string' || !inviteNonce) {
      throw new ForbiddenException('School Admin invitation required');
    }

    const { error } = await admin.updateUserById(verifiedUser.userId, {
      password: dto.password,
      user_metadata: {
        ...authData.user.user_metadata,
        simpluxe_invite_nonce: null,
      },
    });
    if (error) {
      throw new UnauthorizedException('Invitation is invalid or expired');
    }
    return { success: true };
  }

  async startGoogleOAuth(dto: OAuthStartDto): Promise<OAuthStartResult> {
    this.pruneExpiredOAuthFlows();
    if (this.pendingOAuthFlows.size >= MAX_PENDING_OAUTH_FLOWS) {
      throw new ForbiddenException('Too many pending authentication flows');
    }

    const pkceStorage = new Map<string, string>();
    const authClient = this.supabaseClients.createIsolatedPkceClient(
      createMapStorage(pkceStorage),
    );
    const { data, error } = await authClient.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: dto.redirectTo,
        scopes: GOOGLE_OAUTH_SCOPES,
        queryParams: {
          prompt: 'select_account',
        },
      },
    });

    if (error || !data?.url || pkceStorage.size === 0) {
      throw new UnauthorizedException('Unable to initiate Google sign-in');
    }

    const flowId = randomBytes(24).toString('base64url');
    const state = randomBytes(32).toString('base64url');

    this.pendingOAuthFlows.set(flowId, {
      flowId,
      state,
      portal: dto.portal,
      schoolId: dto.schoolId ?? null,
      pkceStorage,
      expiresAt: Date.now() + OAUTH_FLOW_TTL_MS,
    });

    return {
      authorizationUrl: data.url,
      flowId,
      state,
      expiresInSeconds: Math.floor(OAUTH_FLOW_TTL_MS / 1000),
    };
  }

  async completeGoogleOAuth(dto: OAuthCallbackDto): Promise<AuthSessionResult> {
    const flow = this.pendingOAuthFlows.get(dto.flowId);
    // Single-use consumption: delete immediately before any async work.
    this.pendingOAuthFlows.delete(dto.flowId);

    if (!flow || flow.expiresAt <= Date.now()) {
      throw new UnauthorizedException('OAuth sign-in session is invalid or expired');
    }

    if (!constantTimeStringEqual(dto.state, flow.state)) {
      throw new UnauthorizedException('OAuth state verification failed');
    }

    const authClient = this.supabaseClients.createIsolatedPkceClient(
      createMapStorage(flow.pkceStorage),
    );
    const { data, error } = await authClient.auth.exchangeCodeForSession(dto.code);

    if (
      error ||
      !data.session?.access_token ||
      !data.session.refresh_token
    ) {
      throw new UnauthorizedException('Unable to complete Google sign-in');
    }

    const accessToken = data.session.access_token;
    const refreshToken = data.session.refresh_token;

    try {
      const verifiedUser = await this.jwtVerifier.verifyAccessToken(accessToken);
      const admin = this.supabaseClients.getAdminClient().auth.admin;
      const { data: authLookup, error: authLookupError } =
        await admin.getUserById(verifiedUser.userId);

      if (authLookupError || !authLookup.user) {
        throw new UnauthorizedException('Unable to verify authenticated account');
      }

      const verifiedEmail = this.assertVerifiedGoogleIdentity(
        authLookup.user,
        verifiedUser.email,
      );

      let tenant = await this.tenantContextService.resolveTenantContext(
        verifiedUser.userId,
        dto.schoolId ?? flow.schoolId ?? null,
      );

      if (tenant.user.email.trim().toLowerCase() !== verifiedEmail) {
        throw new ForbiddenException('Account email ownership mismatch');
      }

      tenant = await this.enforcePortalAuthorization(
        flow.portal,
        verifiedUser.userId,
        tenant,
      );

      // Consume pending School Admin invitation nonce on first-time Google onboarding
      // so password-setup links cannot be replayed later.
      const hasSchoolAdminMembership = tenant.memberships.some(
        (membership) => membership.role === MembershipRole.SCHOOL_ADMIN,
      );
      if (
        (flow.portal === 'school-admin' ||
          (flow.portal === 'common' && hasSchoolAdminMembership)) &&
        typeof authLookup.user.user_metadata?.simpluxe_invite_nonce === 'string' &&
        authLookup.user.user_metadata.simpluxe_invite_nonce.length > 0
      ) {
        await admin.updateUserById(verifiedUser.userId, {
          user_metadata: {
            ...authLookup.user.user_metadata,
            simpluxe_invite_nonce: null,
          },
        });
      }

      return {
        accessToken,
        refreshToken,
        expiresAt: data.session.expires_at ?? null,
        expiresIn: data.session.expires_in ?? null,
        user: verifiedUser,
        tenant,
      };
    } catch (caught) {
      await this.logout(accessToken);
      throw caught;
    }
  }

  private assertVerifiedGoogleIdentity(
    authUser: SupabaseAuthUser,
    jwtEmail?: string,
  ): string {
    const normalizedEmail = (jwtEmail ?? authUser.email ?? '')
      .trim()
      .toLowerCase();

    if (!normalizedEmail || !authUser.email_confirmed_at) {
      throw new ForbiddenException('Verified email ownership is required');
    }

    const googleIdentity = authUser.identities?.find(
      (identity) => identity.provider === 'google',
    );
    if (!googleIdentity) {
      throw new ForbiddenException('Google identity verification failed');
    }

    const identityData = (googleIdentity.identity_data ?? {}) as Record<
      string,
      unknown
    >;
    const emailVerified =
      identityData.email_verified === true || identityData.verified === true;
    if (!emailVerified) {
      throw new ForbiddenException('Google email address must be verified');
    }

    const identityEmail =
      typeof identityData.email === 'string'
        ? identityData.email.trim().toLowerCase()
        : null;
    if (identityEmail && identityEmail !== normalizedEmail) {
      throw new ForbiddenException('Google email ownership mismatch');
    }

    return normalizedEmail;
  }

  private async enforcePortalAuthorization(
    portal: OAuthPortal,
    userId: string,
    tenant: TenantContext,
  ): Promise<TenantContext> {
    if (portal === 'super-admin') {
      if (!tenant.isSuperAdmin) {
        throw new ForbiddenException('Super Admin privileges are required');
      }
      return tenant;
    }

    if (tenant.isSuperAdmin) {
      throw new ForbiddenException('Account is not authorized for this portal');
    }

    if (portal === 'common') {
      if (tenant.memberships.length === 0) {
        throw new ForbiddenException('No active school membership');
      }

      if (tenant.activeSchoolId) {
        return tenant;
      }

      if (tenant.memberships.length === 1) {
        return this.tenantContextService.resolveTenantContext(
          userId,
          tenant.memberships[0].schoolId,
        );
      }

      return tenant;
    }

    const requiredRole = PORTAL_REQUIRED_ROLE[portal];
    const matchingMemberships = tenant.memberships.filter(
      (membership) => membership.role === requiredRole,
    );

    if (matchingMemberships.length === 0) {
      throw new ForbiddenException('Account does not have access to this portal');
    }

    if (tenant.activeSchoolId) {
      if (!tenant.activeRoles.includes(requiredRole)) {
        throw new ForbiddenException('Account does not have access to this school');
      }
      return tenant;
    }

    const distinctSchoolIds = [
      ...new Set(matchingMemberships.map((membership) => membership.schoolId)),
    ];

    if (distinctSchoolIds.length === 1) {
      return this.tenantContextService.resolveTenantContext(
        userId,
        distinctSchoolIds[0],
      );
    }

    return tenant;
  }

  private pruneExpiredOAuthFlows(): void {
    const now = Date.now();
    for (const [flowId, flow] of this.pendingOAuthFlows.entries()) {
      if (flow.expiresAt <= now) {
        this.pendingOAuthFlows.delete(flowId);
      }
    }
  }
}
