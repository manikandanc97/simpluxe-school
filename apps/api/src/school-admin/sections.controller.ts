import {
  Body,
  Controller,
  Delete,
  Param,
  ParseUUIDPipe,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { MembershipRole } from '../../generated/prisma/enums.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentTenant } from '../tenant/current-tenant.decorator.js';
import { RequireSchool, Roles } from '../tenant/roles.decorator.js';
import { RolesGuard } from '../tenant/roles.guard.js';
import { TenantGuard } from '../tenant/tenant.guard.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { ClassesService } from './classes.service.js';
import { UpdateSectionDto } from './dto/classes.dto.js';

@Controller('school-admin/sections')
@UseGuards(AuthGuard, TenantGuard, RolesGuard)
@RequireSchool()
@Roles(MembershipRole.SCHOOL_ADMIN)
export class SectionsController {
  constructor(private readonly classes: ClassesService) {}

  @Patch(':id')
  updateSection(
    @CurrentTenant() tenant: TenantContext,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateSectionDto,
  ) {
    return this.classes.updateSection(tenant, id, dto);
  }

  @Delete(':id')
  deleteSection(
    @CurrentTenant() tenant: TenantContext,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.classes.deleteSection(tenant, id);
  }
}
