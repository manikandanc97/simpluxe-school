var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards, } from '@nestjs/common';
import { MembershipRole } from '../../generated/prisma/enums.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentTenant } from '../tenant/current-tenant.decorator.js';
import { RequireSchool, Roles } from '../tenant/roles.decorator.js';
import { RolesGuard } from '../tenant/roles.guard.js';
import { TenantGuard } from '../tenant/tenant.guard.js';
import { CreateTeacherAssignmentDto, CreateTeacherDto, ListTeachersQueryDto, UpdateTeacherAssignmentDto, UpdateTeacherDto, UpdateTeacherStatusDto, } from './dto/teachers.dto.js';
import { TeachersService } from './teachers.service.js';
let TeachersController = class TeachersController {
    teachers;
    constructor(teachers) {
        this.teachers = teachers;
    }
    list(tenant, query) {
        return this.teachers.list(tenant, query);
    }
    findOne(tenant, membershipId, academicYearId) {
        return this.teachers.findOne(tenant, membershipId, academicYearId);
    }
    create(tenant, dto) {
        return this.teachers.create(tenant, dto);
    }
    update(tenant, membershipId, dto) {
        return this.teachers.update(tenant, membershipId, dto);
    }
    updateStatus(tenant, membershipId, dto) {
        return this.teachers.updateStatus(tenant, membershipId, dto);
    }
    createAssignment(tenant, membershipId, dto) {
        return this.teachers.createAssignment(tenant, membershipId, dto);
    }
    updateAssignment(tenant, membershipId, assignmentId, dto) {
        return this.teachers.updateAssignment(tenant, membershipId, assignmentId, dto);
    }
    deleteAssignment(tenant, membershipId, assignmentId) {
        return this.teachers.deleteAssignment(tenant, membershipId, assignmentId);
    }
};
__decorate([
    Get(),
    __param(0, CurrentTenant()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, ListTeachersQueryDto]),
    __metadata("design:returntype", void 0)
], TeachersController.prototype, "list", null);
__decorate([
    Get(':membershipId'),
    __param(0, CurrentTenant()),
    __param(1, Param('membershipId', ParseUUIDPipe)),
    __param(2, Query('academicYearId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], TeachersController.prototype, "findOne", null);
__decorate([
    Post(),
    HttpCode(HttpStatus.CREATED),
    __param(0, CurrentTenant()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, CreateTeacherDto]),
    __metadata("design:returntype", void 0)
], TeachersController.prototype, "create", null);
__decorate([
    Patch(':membershipId'),
    __param(0, CurrentTenant()),
    __param(1, Param('membershipId', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, UpdateTeacherDto]),
    __metadata("design:returntype", void 0)
], TeachersController.prototype, "update", null);
__decorate([
    Patch(':membershipId/status'),
    __param(0, CurrentTenant()),
    __param(1, Param('membershipId', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, UpdateTeacherStatusDto]),
    __metadata("design:returntype", void 0)
], TeachersController.prototype, "updateStatus", null);
__decorate([
    Post(':membershipId/assignments'),
    HttpCode(HttpStatus.CREATED),
    __param(0, CurrentTenant()),
    __param(1, Param('membershipId', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, CreateTeacherAssignmentDto]),
    __metadata("design:returntype", void 0)
], TeachersController.prototype, "createAssignment", null);
__decorate([
    Patch(':membershipId/assignments/:assignmentId'),
    __param(0, CurrentTenant()),
    __param(1, Param('membershipId', ParseUUIDPipe)),
    __param(2, Param('assignmentId', ParseUUIDPipe)),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, UpdateTeacherAssignmentDto]),
    __metadata("design:returntype", void 0)
], TeachersController.prototype, "updateAssignment", null);
__decorate([
    Delete(':membershipId/assignments/:assignmentId'),
    __param(0, CurrentTenant()),
    __param(1, Param('membershipId', ParseUUIDPipe)),
    __param(2, Param('assignmentId', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], TeachersController.prototype, "deleteAssignment", null);
TeachersController = __decorate([
    Controller('school-admin/teachers'),
    UseGuards(AuthGuard, TenantGuard, RolesGuard),
    RequireSchool(),
    Roles(MembershipRole.SCHOOL_ADMIN),
    __metadata("design:paramtypes", [TeachersService])
], TeachersController);
export { TeachersController };
//# sourceMappingURL=teachers.controller.js.map