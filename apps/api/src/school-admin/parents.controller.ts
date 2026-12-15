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
  CreateParentDto,
  LinkParentStudentDto,
  ListParentsQueryDto,
  UpdateParentDto,
  UpdateParentStatusDto,
} from './dto/parents.dto.js';
import { ParentsService } from './parents.service.js';

@Controller('school-admin/parents')
@UseGuards(AuthGuard, TenantGuard, RolesGuard)
@RequireSchool()
@Roles(MembershipRole.SCHOOL_ADMIN)
export class ParentsController {
  constructor(private readonly parents: ParentsService) {}

  @Get()
  list(
    @CurrentTenant() tenant: TenantContext,
    @Query() query: ListParentsQueryDto,
  ) {
    return this.parents.list(tenant, query);
  }

  @Get('students')
  listSelectableStudents(@CurrentTenant() tenant: TenantContext) {
    return this.parents.listSelectableStudents(tenant);
  }

  @Get(':membershipId')
  findOne(
    @CurrentTenant() tenant: TenantContext,
    @Param('membershipId', ParseUUIDPipe) membershipId: string,
  ) {
    return this.parents.findOne(tenant, membershipId);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(
    @CurrentTenant() tenant: TenantContext,
    @Body() dto: CreateParentDto,
  ) {
    return this.parents.create(tenant, dto);
  }

  @Patch(':membershipId')
  update(
    @CurrentTenant() tenant: TenantContext,
    @Param('membershipId', ParseUUIDPipe) membershipId: string,
    @Body() dto: UpdateParentDto,
  ) {
    return this.parents.update(tenant, membershipId, dto);
  }

  @Patch(':membershipId/status')
  updateStatus(
    @CurrentTenant() tenant: TenantContext,
    @Param('membershipId', ParseUUIDPipe) membershipId: string,
    @Body() dto: UpdateParentStatusDto,
  ) {
    return this.parents.updateStatus(tenant, membershipId, dto);
  }

  @Post(':membershipId/links')
  @HttpCode(HttpStatus.CREATED)
  linkStudent(
    @CurrentTenant() tenant: TenantContext,
    @Param('membershipId', ParseUUIDPipe) membershipId: string,
    @Body() dto: LinkParentStudentDto,
  ) {
    return this.parents.linkStudent(tenant, membershipId, dto);
  }

  @Delete(':membershipId/links/:linkId')
  unlinkStudent(
    @CurrentTenant() tenant: TenantContext,
    @Param('membershipId', ParseUUIDPipe) membershipId: string,
    @Param('linkId', ParseUUIDPipe) linkId: string,
  ) {
    return this.parents.unlinkStudent(tenant, membershipId, linkId);
  }
}
