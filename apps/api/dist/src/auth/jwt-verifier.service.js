var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Inject, Injectable, Optional, UnauthorizedException, } from '@nestjs/common';
import { createRemoteJWKSet, jwtVerify, } from 'jose';
import { SUPABASE_AUTH_CONFIG, } from './supabase-auth.config.js';
export const SUPABASE_JWKS_RESOLVER = Symbol('SUPABASE_JWKS_RESOLVER');
function isPlainRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
function readOptionalString(value) {
    return typeof value === 'string' && value.length > 0 ? value : undefined;
}
let JwtVerifierService = class JwtVerifierService {
    config;
    jwks;
    constructor(config, jwksResolver) {
        this.config = config;
        this.jwks =
            jwksResolver ?? createRemoteJWKSet(new URL(this.config.jwksUri));
    }
    async verifyAccessToken(token) {
        const trimmedToken = token.trim();
        if (trimmedToken.length === 0) {
            throw new UnauthorizedException('Missing authentication token');
        }
        let payload;
        try {
            const result = await jwtVerify(trimmedToken, this.jwks, {
                algorithms: ['ES256'],
                issuer: this.config.jwtIssuer,
                audience: this.config.jwtAudience,
            });
            payload = result.payload;
        }
        catch {
            throw new UnauthorizedException('Invalid or expired authentication token');
        }
        if (typeof payload.sub !== 'string' || payload.sub.trim().length === 0) {
            throw new UnauthorizedException('Authentication token missing subject');
        }
        if (typeof payload.exp !== 'number') {
            throw new UnauthorizedException('Authentication token missing expiry');
        }
        const claims = {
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
};
JwtVerifierService = __decorate([
    Injectable(),
    __param(0, Inject(SUPABASE_AUTH_CONFIG)),
    __param(1, Optional()),
    __param(1, Inject(SUPABASE_JWKS_RESOLVER)),
    __metadata("design:paramtypes", [Object, Function])
], JwtVerifierService);
export { JwtVerifierService };
//# sourceMappingURL=jwt-verifier.service.js.map