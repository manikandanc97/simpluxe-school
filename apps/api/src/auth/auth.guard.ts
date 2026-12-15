import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { AuthenticatedRequest } from './auth.types.js';
import { JwtVerifierService } from './jwt-verifier.service.js';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtVerifier: JwtVerifierService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    if (context.getType() !== 'http') {
      throw new UnauthorizedException('Unsupported execution context');
    }

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = this.extractBearerToken(request.headers.authorization);
    request.user = await this.jwtVerifier.verifyAccessToken(token);
    return true;
  }

  private extractBearerToken(authorizationHeader: unknown): string {
    if (typeof authorizationHeader !== 'string') {
      throw new UnauthorizedException('Missing authorization header');
    }

    const parts = authorizationHeader.trim().split(/\s+/);
    if (parts.length !== 2 || parts[0].toLowerCase() !== 'bearer' || !parts[1]) {
      throw new UnauthorizedException('Invalid authorization header');
    }

    return parts[1];
  }
}
