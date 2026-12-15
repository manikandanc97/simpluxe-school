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
import { MembershipRole } from '../../generated/prisma/enums.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentTenant } from '../tenant/current-tenant.decorator.js';
import { RequireSchool, Roles } from '../tenant/roles.decorator.js';
import { RolesGuard } from '../tenant/roles.guard.js';
import { TenantGuard } from '../tenant/tenant.guard.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { ClassesService } from './classes.service.js';
import {
  CreateClassDto,
  CreateSectionDto,
  ListClassesQueryDto,
  UpdateClassDto,
} from './dto/classes.dto.js';

@Controller('school-admin/classes')
@UseGuards(AuthGuard, TenantGuard, RolesGuard)
@RequireSchool()
@Roles(MembershipRole.SCHOOL_ADMIN)
export class ClassesController {
  constructor(private readonly classes: ClassesService) {}

  @Get()
  list(
    @CurrentTenant() tenant: TenantContext,
    @Query() query: ListClassesQueryDto,
  ) {
    return this.classes.list(tenant, query.academicYearId);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  createClass(
    @CurrentTenant() tenant: TenantContext,
    @Body() dto: CreateClassDto,
  ) {
    return this.classes.createClass(tenant, dto);
  }

  @Patch(':id')
  updateClass(
    @CurrentTenant() tenant: TenantContext,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateClassDto,
  ) {
    return this.classes.updateClass(tenant, id, dto);
  }

  @Delete(':id')
  deleteClass(
    @CurrentTenant() tenant: TenantContext,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.classes.deleteClass(tenant, id);
  }

  @Post(':classId/sections')
  @HttpCode(HttpStatus.CREATED)
  createSection(
    @CurrentTenant() tenant: TenantContext,
    @Param('classId', ParseUUIDPipe) classId: string,
    @Body() dto: CreateSectionDto,
  ) {
    return this.classes.createSection(tenant, classId, dto);
  }
}
