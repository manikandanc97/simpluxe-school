var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ForbiddenException, Injectable, } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { REQUIRE_SCHOOL_KEY, ROLES_KEY, SUPER_ADMIN_ONLY_KEY, } from './roles.decorator.js';
let RolesGuard = class RolesGuard {
    reflector;
    constructor(reflector) {
        this.reflector = reflector;
    }
    canActivate(context) {
        if (context.getType() !== 'http') {
            throw new ForbiddenException('Unsupported execution context');
        }
        const request = context
            .switchToHttp()
            .getRequest();
        const tenant = request.tenant;
        if (!tenant) {
            throw new ForbiddenException('Tenant context is required');
        }
        const superAdminOnly = this.reflector.getAllAndOverride(SUPER_ADMIN_ONLY_KEY, [context.getHandler(), context.getClass()]);
        if (superAdminOnly && !tenant.isSuperAdmin) {
            throw new ForbiddenException('Super Admin privileges required');
        }
        const requireSchool = this.reflector.getAllAndOverride(REQUIRE_SCHOOL_KEY, [context.getHandler(), context.getClass()]);
        if (requireSchool && !tenant.activeSchoolId) {
            throw new ForbiddenException('School context is required');
        }
        const requiredRoles = this.reflector.getAllAndOverride(ROLES_KEY, [context.getHandler(), context.getClass()]);
        if (!requiredRoles || requiredRoles.length === 0) {
            return true;
        }
        if (tenant.isSuperAdmin) {
            return true;
        }
        if (!tenant.activeSchoolId) {
            throw new ForbiddenException('School context is required for role check');
        }
        const hasRequiredRole = requiredRoles.some((role) => tenant.activeRoles.includes(role));
        if (!hasRequiredRole) {
            throw new ForbiddenException('Insufficient role permissions');
        }
        return true;
    }
};
RolesGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [Reflector])
], RolesGuard);
export { RolesGuard };
//# sourceMappingURL=roles.guard.js.map