import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { TenantContextService } from './tenant-context.service.js';
export declare class TenantGuard implements CanActivate {
    private readonly tenantContextService;
    private readonly reflector;
    constructor(tenantContextService: TenantContextService, reflector: Reflector);
    canActivate(context: ExecutionContext): Promise<boolean>;
    private extractRequestedSchoolId;
}
