import { type JWTVerifyGetKey } from 'jose';
import type { AuthenticatedUser } from './auth.types.js';
import { type SupabaseAuthConfig } from './supabase-auth.config.js';
export declare const SUPABASE_JWKS_RESOLVER: unique symbol;
export declare class JwtVerifierService {
    private readonly config;
    private readonly jwks;
    constructor(config: SupabaseAuthConfig, jwksResolver?: JWTVerifyGetKey);
    verifyAccessToken(token: string): Promise<AuthenticatedUser>;
}
