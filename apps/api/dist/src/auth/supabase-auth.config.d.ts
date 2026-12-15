import { ConfigService } from '@nestjs/config';
export declare const SUPABASE_AUTH_CONFIG: unique symbol;
export interface SupabaseAuthConfig {
    url: string;
    publishableKey: string;
    serviceRoleKey: string;
    jwtIssuer: string;
    jwtAudience: string;
    jwksUri: string;
}
export declare function validateSupabaseEnv(env: Record<string, unknown>): Record<string, unknown>;
export declare function loadSupabaseAuthConfig(configService: ConfigService): SupabaseAuthConfig;
