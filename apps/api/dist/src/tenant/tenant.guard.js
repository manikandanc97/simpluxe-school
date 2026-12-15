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
import { REQUIRE_SCHOOL_KEY } from './roles.decorator.js';
import { TenantContextService } from './tenant-context.service.js';
let TenantGuard = class TenantGuard {
    tenantContextService;
    reflector;
    constructor(tenantContextService, reflector) {
        this.tenantContextService = tenantContextService;
        this.reflector = reflector;
    }
    async canActivate(context) {
        if (context.getType() !== 'http') {
            throw new ForbiddenException('Unsupported execution context');
        }
        const request = context
            .switchToHttp()
            .getRequest();
        const authenticatedUserId = request.user?.userId;
        if (!authenticatedUserId) {
            throw new ForbiddenException('Authenticated user context is required');
        }
        const requestedSchoolId = this.extractRequestedSchoolId(request);
        const tenant = await this.tenantContextService.resolveTenantContext(authenticatedUserId, requestedSchoolId);
        const requireSchool = this.reflector.getAllAndOverride(REQUIRE_SCHOOL_KEY, [context.getHandler(), context.getClass()]);
        if (requireSchool && !tenant.activeSchoolId) {
            throw new ForbiddenException('School context is required');
        }
        request.tenant = tenant;
        return true;
    }
    extractRequestedSchoolId(request) {
        const rawParam = request.params?.schoolId;
        const paramSchoolId = typeof rawParam === 'string' && rawParam.trim().length > 0
            ? rawParam.trim()
            : null;
        const rawHeader = request.headers['x-school-id'];
        if (Array.isArray(rawHeader)) {
            throw new ForbiddenException('Multiple school headers are not allowed');
        }
        const headerSchoolId = typeof rawHeader === 'string' && rawHeader.trim().length > 0
            ? rawHeader.trim()
            : null;
        if (paramSchoolId !== null &&
            headerSchoolId !== null &&
            paramSchoolId !== headerSchoolId) {
            throw new ForbiddenException('Conflicting school context');
        }
        return paramSchoolId ?? headerSchoolId;
    }
};
TenantGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [TenantContextService,
        Reflector])
], TenantGuard);
export { TenantGuard };
//# sourceMappingURL=tenant.guard.js.map