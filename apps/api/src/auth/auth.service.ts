import { ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { MembershipRole } from '../../generated/prisma/enums.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import type { AuthenticatedUser } from './auth.types.js';
import { LoginDto, RefreshDto, SetupPasswordDto } from './dto/auth.dto.js';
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

@Injectable()
export class AuthService {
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
}
