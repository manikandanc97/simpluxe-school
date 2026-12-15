import type { Request } from 'express';
import type { JWTPayload } from 'jose';
export interface VerifiedSupabaseJwtClaims extends JWTPayload {
    sub: string;
    iss: string;
    aud: string | string[];
    exp: number;
    email?: string;
    role?: string;
    session_id?: string;
    aal?: string;
    app_metadata?: Record<string, unknown>;
}
export interface AuthenticatedUser {
    userId: string;
    email?: string;
    role?: string;
    sessionId?: string;
    aal?: string;
    appMetadata?: Record<string, unknown>;
    claims: VerifiedSupabaseJwtClaims;
}
export interface AuthenticatedRequest extends Request {
    user?: AuthenticatedUser;
}
