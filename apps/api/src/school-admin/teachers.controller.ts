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
import {
  CreateTeacherAssignmentDto,
  CreateTeacherDto,
  ListTeachersQueryDto,
  UpdateTeacherAssignmentDto,
  UpdateTeacherDto,
  UpdateTeacherStatusDto,
} from './dto/teachers.dto.js';
import { TeachersService } from './teachers.service.js';

@Controller('school-admin/teachers')
@UseGuards(AuthGuard, TenantGuard, RolesGuard)
@RequireSchool()
@Roles(MembershipRole.SCHOOL_ADMIN)
export class TeachersController {
  constructor(private readonly teachers: TeachersService) {}

  @Get()
  list(
    @CurrentTenant() tenant: TenantContext,
    @Query() query: ListTeachersQueryDto,
  ) {
    return this.teachers.list(tenant, query);
  }

  @Get(':membershipId')
  findOne(
    @CurrentTenant() tenant: TenantContext,
    @Param('membershipId', ParseUUIDPipe) membershipId: string,
    @Query('academicYearId') academicYearId?: string,
  ) {
    return this.teachers.findOne(tenant, membershipId, academicYearId);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(
    @CurrentTenant() tenant: TenantContext,
    @Body() dto: CreateTeacherDto,
  ) {
    return this.teachers.create(tenant, dto);
  }

  @Patch(':membershipId')
  update(
    @CurrentTenant() tenant: TenantContext,
    @Param('membershipId', ParseUUIDPipe) membershipId: string,
    @Body() dto: UpdateTeacherDto,
  ) {
    return this.teachers.update(tenant, membershipId, dto);
  }

  @Patch(':membershipId/status')
  updateStatus(
    @CurrentTenant() tenant: TenantContext,
    @Param('membershipId', ParseUUIDPipe) membershipId: string,
    @Body() dto: UpdateTeacherStatusDto,
  ) {
    return this.teachers.updateStatus(tenant, membershipId, dto);
  }

  @Post(':membershipId/assignments')
  @HttpCode(HttpStatus.CREATED)
  createAssignment(
    @CurrentTenant() tenant: TenantContext,
    @Param('membershipId', ParseUUIDPipe) membershipId: string,
    @Body() dto: CreateTeacherAssignmentDto,
  ) {
    return this.teachers.createAssignment(tenant, membershipId, dto);
  }

  @Patch(':membershipId/assignments/:assignmentId')
  updateAssignment(
    @CurrentTenant() tenant: TenantContext,
    @Param('membershipId', ParseUUIDPipe) membershipId: string,
    @Param('assignmentId', ParseUUIDPipe) assignmentId: string,
    @Body() dto: UpdateTeacherAssignmentDto,
  ) {
    return this.teachers.updateAssignment(
      tenant,
      membershipId,
      assignmentId,
      dto,
    );
  }

  @Delete(':membershipId/assignments/:assignmentId')
  deleteAssignment(
    @CurrentTenant() tenant: TenantContext,
    @Param('membershipId', ParseUUIDPipe) membershipId: string,
    @Param('assignmentId', ParseUUIDPipe) assignmentId: string,
  ) {
    return this.teachers.deleteAssignment(tenant, membershipId, assignmentId);
  }
}
