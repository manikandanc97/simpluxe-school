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
import { ClassesService } from './classes.service.js';
import { CreateClassDto, CreateSectionDto, ListClassesQueryDto, UpdateClassDto, } from './dto/classes.dto.js';
let ClassesController = class ClassesController {
    classes;
    constructor(classes) {
        this.classes = classes;
    }
    list(tenant, query) {
        return this.classes.list(tenant, query.academicYearId);
    }
    createClass(tenant, dto) {
        return this.classes.createClass(tenant, dto);
    }
    updateClass(tenant, id, dto) {
        return this.classes.updateClass(tenant, id, dto);
    }
    deleteClass(tenant, id) {
        return this.classes.deleteClass(tenant, id);
    }
    createSection(tenant, classId, dto) {
        return this.classes.createSection(tenant, classId, dto);
    }
};
__decorate([
    Get(),
    __param(0, CurrentTenant()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, ListClassesQueryDto]),
    __metadata("design:returntype", void 0)
], ClassesController.prototype, "list", null);
__decorate([
    Post(),
    HttpCode(HttpStatus.CREATED),
    __param(0, CurrentTenant()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, CreateClassDto]),
    __metadata("design:returntype", void 0)
], ClassesController.prototype, "createClass", null);
__decorate([
    Patch(':id'),
    __param(0, CurrentTenant()),
    __param(1, Param('id', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, UpdateClassDto]),
    __metadata("design:returntype", void 0)
], ClassesController.prototype, "updateClass", null);
__decorate([
    Delete(':id'),
    __param(0, CurrentTenant()),
    __param(1, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClassesController.prototype, "deleteClass", null);
__decorate([
    Post(':classId/sections'),
    HttpCode(HttpStatus.CREATED),
    __param(0, CurrentTenant()),
    __param(1, Param('classId', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, CreateSectionDto]),
    __metadata("design:returntype", void 0)
], ClassesController.prototype, "createSection", null);
ClassesController = __decorate([
    Controller('school-admin/classes'),
    UseGuards(AuthGuard, TenantGuard, RolesGuard),
    RequireSchool(),
    Roles(MembershipRole.SCHOOL_ADMIN),
    __metadata("design:paramtypes", [ClassesService])
], ClassesController);
export { ClassesController };
//# sourceMappingURL=classes.controller.js.map