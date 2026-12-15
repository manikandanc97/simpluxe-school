import { CanActivate, ExecutionContext } from '@nestjs/common';
import { JwtVerifierService } from './jwt-verifier.service.js';
export declare class AuthGuard implements CanActivate {
    private readonly jwtVerifier;
    constructor(jwtVerifier: JwtVerifierService);
    canActivate(context: ExecutionContext): Promise<boolean>;
    private extractBearerToken;
}
