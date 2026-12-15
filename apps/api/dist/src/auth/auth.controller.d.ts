import type { TenantContext } from '../tenant/tenant.types.js';
import { AuthService } from './auth.service.js';
import type { AuthenticatedUser } from './auth.types.js';
import { LoginDto, RefreshDto, SetupPasswordDto } from './dto/auth.dto.js';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(dto: LoginDto): Promise<import("./auth.service.js").AuthSessionResult>;
    refresh(dto: RefreshDto): Promise<import("./auth.service.js").AuthSessionResult>;
    setupPassword(dto: SetupPasswordDto): Promise<{
        success: true;
    }>;
    logout(authorization?: string): Promise<{
        success: true;
    }>;
    getSession(user: AuthenticatedUser, tenant: TenantContext): {
        user: {
            userId: string;
            email: string | undefined;
            role: string | undefined;
            aal: string | undefined;
        };
        tenant: TenantContext;
    };
}
