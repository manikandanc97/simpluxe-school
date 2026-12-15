import {
  AssignSchoolAdministratorDto,
  UpdateSchoolAdministratorStatusDto,
} from './dto/school-administrators.dto.js';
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
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentTenant } from '../tenant/current-tenant.decorator.js';
import { SuperAdminOnly } from '../tenant/roles.decorator.js';
import { RolesGuard } from '../tenant/roles.guard.js';
import { TenantGuard } from '../tenant/tenant.guard.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import {
  CreateSchoolDto,
  ListSchoolsQueryDto,
  UpdateSchoolDto,
  UpdateSchoolStatusDto,
} from './dto/schools.dto.js';
import { SchoolAdministratorsService } from './school-administrators.service.js';
import { SchoolsService } from './schools.service.js';

@Controller('super-admin/schools')
@UseGuards(AuthGuard, TenantGuard, RolesGuard)
@SuperAdminOnly()
export class SchoolsController {
  constructor(
    private readonly schoolsService: SchoolsService,
    private readonly schoolAdministratorsService: SchoolAdministratorsService,
  ) {}

  @Get(':id/administrators')
  listAdministrators(
    @CurrentTenant() tenant: TenantContext,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.schoolAdministratorsService.list(tenant, id);
  }

  @Post(':id/administrators')
  @HttpCode(HttpStatus.CREATED)
  assignAdministrator(
    @CurrentTenant() tenant: TenantContext,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AssignSchoolAdministratorDto,
  ) {
    return this.schoolAdministratorsService.assign(tenant, id, dto);
  }

  @Patch(':id/administrators/:membershipId/status')
  updateAdministratorStatus(
    @CurrentTenant() tenant: TenantContext,
    @Param('id', ParseUUIDPipe) id: string,
    @Param('membershipId', ParseUUIDPipe) membershipId: string,
    @Body() dto: UpdateSchoolAdministratorStatusDto,
  ) {
    return this.schoolAdministratorsService.updateStatus(
      tenant,
      id,
      membershipId,
      dto,
    );
  }

  @Get()
  listSchools(
    @CurrentTenant() tenant: TenantContext,
    @Query() query: ListSchoolsQueryDto,
  ) {
    return this.schoolsService.listSchools(tenant, query);
  }

  @Get(':id')
  getSchoolById(
    @CurrentTenant() tenant: TenantContext,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.schoolsService.getSchoolById(tenant, id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  createSchool(
    @CurrentTenant() tenant: TenantContext,
    @Body() dto: CreateSchoolDto,
  ) {
    return this.schoolsService.createSchool(tenant, dto);
  }

  @Patch(':id')
  updateSchool(
    @CurrentTenant() tenant: TenantContext,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateSchoolDto,
  ) {
    return this.schoolsService.updateSchool(tenant, id, dto);
  }

  @Patch(':id/status')
  updateSchoolStatus(
    @CurrentTenant() tenant: TenantContext,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateSchoolStatusDto,
  ) {
    return this.schoolsService.updateSchoolStatus(tenant, id, dto);
  }

  @Delete(':id')
  archiveOrDeleteSchool(
    @CurrentTenant() tenant: TenantContext,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.schoolsService.archiveOrDeleteSchool(tenant, id);
  }
}
