import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { MembershipRole } from '../../generated/prisma/enums.js';
import {
  REQUIRE_SCHOOL_KEY,
  ROLES_KEY,
  SUPER_ADMIN_ONLY_KEY,
} from './roles.decorator.js';
import type { TenantAuthenticatedRequest } from './tenant.types.js';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    if (context.getType() !== 'http') {
      throw new ForbiddenException('Unsupported execution context');
    }

    const request = context
      .switchToHttp()
      .getRequest<TenantAuthenticatedRequest>();
    const tenant = request.tenant;
    if (!tenant) {
      throw new ForbiddenException('Tenant context is required');
    }

    const superAdminOnly = this.reflector.getAllAndOverride<boolean>(
      SUPER_ADMIN_ONLY_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (superAdminOnly && !tenant.isSuperAdmin) {
      throw new ForbiddenException('Super Admin privileges required');
    }

    const requireSchool = this.reflector.getAllAndOverride<boolean>(
      REQUIRE_SCHOOL_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (requireSchool && !tenant.activeSchoolId) {
      throw new ForbiddenException('School context is required');
    }

    const requiredRoles = this.reflector.getAllAndOverride<MembershipRole[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    if (tenant.isSuperAdmin) {
      return true;
    }

    if (!tenant.activeSchoolId) {
      throw new ForbiddenException('School context is required for role check');
    }

    const hasRequiredRole = requiredRoles.some((role) =>
      tenant.activeRoles.includes(role),
    );

    if (!hasRequiredRole) {
      throw new ForbiddenException('Insufficient role permissions');
    }

    return true;
  }
}
