import {
  Inject,
  Injectable,
  Optional,
  UnauthorizedException,
} from '@nestjs/common';
import {
  createRemoteJWKSet,
  jwtVerify,
  type JWTPayload,
  type JWTVerifyGetKey,
} from 'jose';
import type {
  AuthenticatedUser,
  VerifiedSupabaseJwtClaims,
} from './auth.types.js';
import {
  SUPABASE_AUTH_CONFIG,
  type SupabaseAuthConfig,
} from './supabase-auth.config.js';

export const SUPABASE_JWKS_RESOLVER = Symbol('SUPABASE_JWKS_RESOLVER');

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readOptionalString(value: unknown): string | undefined {
  return typeof value === 'string' && value.length > 0 ? value : undefined;
}

@Injectable()
export class JwtVerifierService {
  private readonly jwks: JWTVerifyGetKey;

  constructor(
    @Inject(SUPABASE_AUTH_CONFIG)
    private readonly config: SupabaseAuthConfig,
    @Optional()
    @Inject(SUPABASE_JWKS_RESOLVER)
    jwksResolver?: JWTVerifyGetKey,
  ) {
    this.jwks =
      jwksResolver ?? createRemoteJWKSet(new URL(this.config.jwksUri));
  }

  async verifyAccessToken(token: string): Promise<AuthenticatedUser> {
    const trimmedToken = token.trim();
    if (trimmedToken.length === 0) {
      throw new UnauthorizedException('Missing authentication token');
    }

    let payload: JWTPayload;
    try {
      const result = await jwtVerify(trimmedToken, this.jwks, {
        algorithms: ['ES256'],
        issuer: this.config.jwtIssuer,
        audience: this.config.jwtAudience,
      });
      payload = result.payload;
    } catch {
      throw new UnauthorizedException('Invalid or expired authentication token');
    }

    if (typeof payload.sub !== 'string' || payload.sub.trim().length === 0) {
      throw new UnauthorizedException('Authentication token missing subject');
    }

    if (typeof payload.exp !== 'number') {
      throw new UnauthorizedException('Authentication token missing expiry');
    }

    const claims: VerifiedSupabaseJwtClaims = {
      ...payload,
      sub: payload.sub,
      iss: typeof payload.iss === 'string' ? payload.iss : this.config.jwtIssuer,
      aud: payload.aud ?? this.config.jwtAudience,
      exp: payload.exp,
      email: readOptionalString(payload.email),
      role: readOptionalString(payload.role),
      session_id: readOptionalString(payload.session_id),
      aal: readOptionalString(payload.aal),
      app_metadata: isPlainRecord(payload.app_metadata)
        ? payload.app_metadata
        : undefined,
    };

    return {
      userId: claims.sub,
      email: claims.email,
      role: claims.role,
      sessionId: claims.session_id,
      aal: claims.aal,
      appMetadata: claims.app_metadata,
      claims,
    };
  }
}
