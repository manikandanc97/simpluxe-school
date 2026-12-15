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
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post, UseGuards, } from '@nestjs/common';
import { MembershipRole } from '../../generated/prisma/enums.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentTenant } from '../tenant/current-tenant.decorator.js';
import { RequireSchool, Roles } from '../tenant/roles.decorator.js';
import { RolesGuard } from '../tenant/roles.guard.js';
import { TenantGuard } from '../tenant/tenant.guard.js';
import { AcademicYearsService } from './academic-years.service.js';
import { CreateAcademicYearDto, UpdateAcademicYearDto, } from './dto/academic-years.dto.js';
let AcademicYearsController = class AcademicYearsController {
    academicYears;
    constructor(academicYears) {
        this.academicYears = academicYears;
    }
    list(tenant) {
        return this.academicYears.list(tenant);
    }
    create(tenant, dto) {
        return this.academicYears.create(tenant, dto);
    }
    update(tenant, id, dto) {
        return this.academicYears.update(tenant, id, dto);
    }
    setCurrent(tenant, id) {
        return this.academicYears.setCurrent(tenant, id);
    }
    delete(tenant, id) {
        return this.academicYears.delete(tenant, id);
    }
};
__decorate([
    Get(),
    __param(0, CurrentTenant()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AcademicYearsController.prototype, "list", null);
__decorate([
    Post(),
    HttpCode(HttpStatus.CREATED),
    __param(0, CurrentTenant()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, CreateAcademicYearDto]),
    __metadata("design:returntype", void 0)
], AcademicYearsController.prototype, "create", null);
__decorate([
    Patch(':id'),
    __param(0, CurrentTenant()),
    __param(1, Param('id', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, UpdateAcademicYearDto]),
    __metadata("design:returntype", void 0)
], AcademicYearsController.prototype, "update", null);
__decorate([
    Post(':id/current'),
    __param(0, CurrentTenant()),
    __param(1, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AcademicYearsController.prototype, "setCurrent", null);
__decorate([
    Delete(':id'),
    __param(0, CurrentTenant()),
    __param(1, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AcademicYearsController.prototype, "delete", null);
AcademicYearsController = __decorate([
    Controller('school-admin/academic-years'),
    UseGuards(AuthGuard, TenantGuard, RolesGuard),
    RequireSchool(),
    Roles(MembershipRole.SCHOOL_ADMIN),
    __metadata("design:paramtypes", [AcademicYearsService])
], AcademicYearsController);
export { AcademicYearsController };
//# sourceMappingURL=academic-years.controller.js.map