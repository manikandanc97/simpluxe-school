import { Controller, Get, UseGuards } from '@nestjs/common';
import { MembershipRole } from '../../generated/prisma/enums.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentTenant } from '../tenant/current-tenant.decorator.js';
import { RequireSchool, Roles } from '../tenant/roles.decorator.js';
import { RolesGuard } from '../tenant/roles.guard.js';
import { TenantGuard } from '../tenant/tenant.guard.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { ParentService } from './parent.service.js';

@Controller('parent')
@UseGuards(AuthGuard, TenantGuard, RolesGuard)
@RequireSchool()
@Roles(MembershipRole.PARENT)
export class ParentController {
  constructor(private readonly parentService: ParentService) {}

  @Get('workspace')
  getWorkspace(@CurrentTenant() tenant: TenantContext) {
    return this.parentService.getWorkspace(tenant);
  }
}
