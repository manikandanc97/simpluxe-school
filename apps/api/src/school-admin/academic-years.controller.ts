import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { MembershipRole } from '../../generated/prisma/enums.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentTenant } from '../tenant/current-tenant.decorator.js';
import { RequireSchool, Roles } from '../tenant/roles.decorator.js';
import { RolesGuard } from '../tenant/roles.guard.js';
import { TenantGuard } from '../tenant/tenant.guard.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { AcademicYearsService } from './academic-years.service.js';
import {
  CreateAcademicYearDto,
  UpdateAcademicYearDto,
} from './dto/academic-years.dto.js';

@Controller('school-admin/academic-years')
@UseGuards(AuthGuard, TenantGuard, RolesGuard)
@RequireSchool()
@Roles(MembershipRole.SCHOOL_ADMIN)
export class AcademicYearsController {
  constructor(private readonly academicYears: AcademicYearsService) {}

  @Get()
  list(@CurrentTenant() tenant: TenantContext) {
    return this.academicYears.list(tenant);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(
    @CurrentTenant() tenant: TenantContext,
    @Body() dto: CreateAcademicYearDto,
  ) {
    return this.academicYears.create(tenant, dto);
  }

  @Patch(':id')
  update(
    @CurrentTenant() tenant: TenantContext,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAcademicYearDto,
  ) {
    return this.academicYears.update(tenant, id, dto);
  }

  @Post(':id/current')
  setCurrent(
    @CurrentTenant() tenant: TenantContext,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.academicYears.setCurrent(tenant, id);
  }

  @Delete(':id')
  delete(
    @CurrentTenant() tenant: TenantContext,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.academicYears.delete(tenant, id);
  }
}
