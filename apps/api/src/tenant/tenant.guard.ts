import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { REQUIRE_SCHOOL_KEY } from './roles.decorator.js';
import { TenantContextService } from './tenant-context.service.js';
import type { TenantAuthenticatedRequest } from './tenant.types.js';

@Injectable()
export class TenantGuard implements CanActivate {
  constructor(
    private readonly tenantContextService: TenantContextService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    if (context.getType() !== 'http') {
      throw new ForbiddenException('Unsupported execution context');
    }

    const request = context
      .switchToHttp()
      .getRequest<TenantAuthenticatedRequest>();

    // Derive user identity exclusively from AuthGuard's verified JWT claims.
    const authenticatedUserId = request.user?.userId;
    if (!authenticatedUserId) {
      throw new ForbiddenException('Authenticated user context is required');
    }

    const requestedSchoolId = this.extractRequestedSchoolId(request);
    const tenant = await this.tenantContextService.resolveTenantContext(
      authenticatedUserId,
      requestedSchoolId,
    );

    const requireSchool = this.reflector.getAllAndOverride<boolean>(
      REQUIRE_SCHOOL_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (requireSchool && !tenant.activeSchoolId) {
      throw new ForbiddenException('School context is required');
    }

    request.tenant = tenant;
    return true;
  }

  private extractRequestedSchoolId(
    request: TenantAuthenticatedRequest,
  ): string | null {
    const rawParam = request.params?.schoolId;
    const paramSchoolId =
      typeof rawParam === 'string' && rawParam.trim().length > 0
        ? rawParam.trim()
        : null;

    const rawHeader = request.headers['x-school-id'];
    if (Array.isArray(rawHeader)) {
      throw new ForbiddenException('Multiple school headers are not allowed');
    }

    const headerSchoolId =
      typeof rawHeader === 'string' && rawHeader.trim().length > 0
        ? rawHeader.trim()
        : null;

    if (
      paramSchoolId !== null &&
      headerSchoolId !== null &&
      paramSchoolId !== headerSchoolId
    ) {
      throw new ForbiddenException('Conflicting school context');
    }

    return paramSchoolId ?? headerSchoolId;
  }
}
