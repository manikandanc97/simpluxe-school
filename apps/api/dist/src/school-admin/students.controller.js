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
import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards, } from '@nestjs/common';
import { MembershipRole } from '../../generated/prisma/enums.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentTenant } from '../tenant/current-tenant.decorator.js';
import { RequireSchool, Roles } from '../tenant/roles.decorator.js';
import { RolesGuard } from '../tenant/roles.guard.js';
import { TenantGuard } from '../tenant/tenant.guard.js';
import { CreateStudentDto, ListStudentsQueryDto, UpdateStudentDto, UpdateStudentStatusDto, } from './dto/students.dto.js';
import { StudentsService } from './students.service.js';
let StudentsController = class StudentsController {
    students;
    constructor(students) {
        this.students = students;
    }
    list(tenant, query) {
        return this.students.list(tenant, query);
    }
    findOne(tenant, studentId, academicYearId) {
        return this.students.findOne(tenant, studentId, academicYearId);
    }
    create(tenant, dto) {
        return this.students.create(tenant, dto);
    }
    update(tenant, studentId, dto) {
        return this.students.update(tenant, studentId, dto);
    }
    updateStatus(tenant, studentId, dto) {
        return this.students.updateStatus(tenant, studentId, dto);
    }
};
__decorate([
    Get(),
    __param(0, CurrentTenant()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, ListStudentsQueryDto]),
    __metadata("design:returntype", void 0)
], StudentsController.prototype, "list", null);
__decorate([
    Get(':studentId'),
    __param(0, CurrentTenant()),
    __param(1, Param('studentId', ParseUUIDPipe)),
    __param(2, Query('academicYearId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], StudentsController.prototype, "findOne", null);
__decorate([
    Post(),
    HttpCode(HttpStatus.CREATED),
    __param(0, CurrentTenant()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, CreateStudentDto]),
    __metadata("design:returntype", void 0)
], StudentsController.prototype, "create", null);
__decorate([
    Patch(':studentId'),
    __param(0, CurrentTenant()),
    __param(1, Param('studentId', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, UpdateStudentDto]),
    __metadata("design:returntype", void 0)
], StudentsController.prototype, "update", null);
__decorate([
    Patch(':studentId/status'),
    __param(0, CurrentTenant()),
    __param(1, Param('studentId', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, UpdateStudentStatusDto]),
    __metadata("design:returntype", void 0)
], StudentsController.prototype, "updateStatus", null);
StudentsController = __decorate([
    Controller('school-admin/students'),
    UseGuards(AuthGuard, TenantGuard, RolesGuard),
    RequireSchool(),
    Roles(MembershipRole.SCHOOL_ADMIN),
    __metadata("design:paramtypes", [StudentsService])
], StudentsController);
export { StudentsController };
//# sourceMappingURL=students.controller.js.map