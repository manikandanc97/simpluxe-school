import {
  Body,
  Controller,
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
  CreateStudentDto,
  ListStudentsQueryDto,
  UpdateStudentDto,
  UpdateStudentStatusDto,
} from './dto/students.dto.js';
import { StudentsService } from './students.service.js';

@Controller('school-admin/students')
@UseGuards(AuthGuard, TenantGuard, RolesGuard)
@RequireSchool()
@Roles(MembershipRole.SCHOOL_ADMIN)
export class StudentsController {
  constructor(private readonly students: StudentsService) {}

  @Get()
  list(
    @CurrentTenant() tenant: TenantContext,
    @Query() query: ListStudentsQueryDto,
  ) {
    return this.students.list(tenant, query);
  }

  @Get(':studentId')
  findOne(
    @CurrentTenant() tenant: TenantContext,
    @Param('studentId', ParseUUIDPipe) studentId: string,
    @Query('academicYearId') academicYearId?: string,
  ) {
    return this.students.findOne(tenant, studentId, academicYearId);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(
    @CurrentTenant() tenant: TenantContext,
    @Body() dto: CreateStudentDto,
  ) {
    return this.students.create(tenant, dto);
  }

  @Patch(':studentId')
  update(
    @CurrentTenant() tenant: TenantContext,
    @Param('studentId', ParseUUIDPipe) studentId: string,
    @Body() dto: UpdateStudentDto,
  ) {
    return this.students.update(tenant, studentId, dto);
  }

  @Patch(':studentId/status')
  updateStatus(
    @CurrentTenant() tenant: TenantContext,
    @Param('studentId', ParseUUIDPipe) studentId: string,
    @Body() dto: UpdateStudentStatusDto,
  ) {
    return this.students.updateStatus(tenant, studentId, dto);
  }
}
