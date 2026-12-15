var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { MembershipRole } from '../../generated/prisma/enums.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import { JwtVerifierService } from './jwt-verifier.service.js';
import { SupabaseClientsService } from './supabase-clients.service.js';
let AuthService = class AuthService {
    supabaseClients;
    jwtVerifier;
    tenantContextService;
    constructor(supabaseClients, jwtVerifier, tenantContextService) {
        this.supabaseClients = supabaseClients;
        this.jwtVerifier = jwtVerifier;
        this.tenantContextService = tenantContextService;
    }
    async login(dto) {
        const authClient = this.supabaseClients.createIsolatedAuthClient();
        const { data, error } = await authClient.auth.signInWithPassword({
            email: dto.email.trim().toLowerCase(),
            password: dto.password,
        });
        if (error ||
            !data.session?.access_token ||
            !data.session.refresh_token) {
            throw new UnauthorizedException('Invalid credentials');
        }
        const verifiedUser = await this.jwtVerifier.verifyAccessToken(data.session.access_token);
        const tenant = await this.tenantContextService.resolveTenantContext(verifiedUser.userId, dto.schoolId ?? null);
        return {
            accessToken: data.session.access_token,
            refreshToken: data.session.refresh_token,
            expiresAt: data.session.expires_at ?? null,
            expiresIn: data.session.expires_in ?? null,
            user: verifiedUser,
            tenant,
        };
    }
    async refresh(dto) {
        const authClient = this.supabaseClients.createIsolatedAuthClient();
        const { data, error } = await authClient.auth.refreshSession({
            refresh_token: dto.refreshToken,
        });
        if (error ||
            !data.session?.access_token ||
            !data.session.refresh_token) {
            throw new UnauthorizedException('Invalid or expired session');
        }
        const verifiedUser = await this.jwtVerifier.verifyAccessToken(data.session.access_token);
        const tenant = await this.tenantContextService.resolveTenantContext(verifiedUser.userId, dto.schoolId ?? null);
        return {
            accessToken: data.session.access_token,
            refreshToken: data.session.refresh_token,
            expiresAt: data.session.expires_at ?? null,
            expiresIn: data.session.expires_in ?? null,
            user: verifiedUser,
            tenant,
        };
    }
    async logout(accessToken) {
        if (accessToken && accessToken.trim().length > 0) {
            try {
                await this.supabaseClients
                    .getAdminClient()
                    .auth.admin.signOut(accessToken.trim(), 'local');
            }
            catch {
            }
        }
        return { success: true };
    }
    async setupPassword(dto) {
        const verifiedUser = await this.jwtVerifier.verifyAccessToken(dto.accessToken);
        const tenant = await this.tenantContextService.resolveTenantContext(verifiedUser.userId, null);
        const isSchoolAdmin = tenant.memberships.some((membership) => membership.role === MembershipRole.SCHOOL_ADMIN);
        if (!isSchoolAdmin || tenant.isSuperAdmin) {
            throw new ForbiddenException('School Admin invitation required');
        }
        const admin = this.supabaseClients.getAdminClient().auth.admin;
        const { data: authData, error: authLookupError } = await admin.getUserById(verifiedUser.userId);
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
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [SupabaseClientsService,
        JwtVerifierService,
        TenantContextService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map