import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import type { AuthenticatedUser } from './auth.types.js';
import { LoginDto, OAuthCallbackDto, OAuthStartDto, RefreshDto, SetupPasswordDto } from './dto/auth.dto.js';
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
export declare class AuthService {
    private readonly supabaseClients;
    private readonly jwtVerifier;
    private readonly tenantContextService;
    private readonly pendingOAuthFlows;
    constructor(supabaseClients: SupabaseClientsService, jwtVerifier: JwtVerifierService, tenantContextService: TenantContextService);
    login(dto: LoginDto): Promise<AuthSessionResult>;
    refresh(dto: RefreshDto): Promise<AuthSessionResult>;
    logout(accessToken?: string): Promise<{
        success: true;
    }>;
    setupPassword(dto: SetupPasswordDto): Promise<{
        success: true;
    }>;
    startGoogleOAuth(dto: OAuthStartDto): Promise<OAuthStartResult>;
    completeGoogleOAuth(dto: OAuthCallbackDto): Promise<AuthSessionResult>;
    private assertVerifiedGoogleIdentity;
    private enforcePortalAuthorization;
    private pruneExpiredOAuthFlows;
}
