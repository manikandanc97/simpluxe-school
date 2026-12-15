import { Controller, Get, ParseUUIDPipe, Query, UseGuards } from '@nestjs/common';
import { MembershipRole } from '../../generated/prisma/enums.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentTenant } from '../tenant/current-tenant.decorator.js';
import { RequireSchool, Roles } from '../tenant/roles.decorator.js';
import { RolesGuard } from '../tenant/roles.guard.js';
import { TenantGuard } from '../tenant/tenant.guard.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { TeacherService } from './teacher.service.js';

@Controller('teacher')
@UseGuards(AuthGuard, TenantGuard, RolesGuard)
@RequireSchool()
@Roles(MembershipRole.TEACHER)
export class TeacherController {
  constructor(private readonly teacherService: TeacherService) {}

  @Get('workspace')
  getWorkspace(
    @CurrentTenant() tenant: TenantContext,
    @Query('academicYearId', new ParseUUIDPipe({ optional: true }))
    academicYearId?: string,
  ) {
    return this.teacherService.getWorkspace(tenant, academicYearId);
  }
}
