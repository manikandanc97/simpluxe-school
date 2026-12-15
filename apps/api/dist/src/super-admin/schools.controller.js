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
import { AssignSchoolAdministratorDto, UpdateSchoolAdministratorStatusDto, } from './dto/school-administrators.dto.js';
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards, } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentTenant } from '../tenant/current-tenant.decorator.js';
import { SuperAdminOnly } from '../tenant/roles.decorator.js';
import { RolesGuard } from '../tenant/roles.guard.js';
import { TenantGuard } from '../tenant/tenant.guard.js';
import { CreateSchoolDto, ListSchoolsQueryDto, UpdateSchoolDto, UpdateSchoolStatusDto, } from './dto/schools.dto.js';
import { SchoolAdministratorsService } from './school-administrators.service.js';
import { SchoolsService } from './schools.service.js';
let SchoolsController = class SchoolsController {
    schoolsService;
    schoolAdministratorsService;
    constructor(schoolsService, schoolAdministratorsService) {
        this.schoolsService = schoolsService;
        this.schoolAdministratorsService = schoolAdministratorsService;
    }
    listAdministrators(tenant, id) {
        return this.schoolAdministratorsService.list(tenant, id);
    }
    assignAdministrator(tenant, id, dto) {
        return this.schoolAdministratorsService.assign(tenant, id, dto);
    }
    updateAdministratorStatus(tenant, id, membershipId, dto) {
        return this.schoolAdministratorsService.updateStatus(tenant, id, membershipId, dto);
    }
    listSchools(tenant, query) {
        return this.schoolsService.listSchools(tenant, query);
    }
    getSchoolById(tenant, id) {
        return this.schoolsService.getSchoolById(tenant, id);
    }
    createSchool(tenant, dto) {
        return this.schoolsService.createSchool(tenant, dto);
    }
    updateSchool(tenant, id, dto) {
        return this.schoolsService.updateSchool(tenant, id, dto);
    }
    updateSchoolStatus(tenant, id, dto) {
        return this.schoolsService.updateSchoolStatus(tenant, id, dto);
    }
    archiveOrDeleteSchool(tenant, id) {
        return this.schoolsService.archiveOrDeleteSchool(tenant, id);
    }
};
__decorate([
    Get(':id/administrators'),
    __param(0, CurrentTenant()),
    __param(1, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], SchoolsController.prototype, "listAdministrators", null);
__decorate([
    Post(':id/administrators'),
    HttpCode(HttpStatus.CREATED),
    __param(0, CurrentTenant()),
    __param(1, Param('id', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, AssignSchoolAdministratorDto]),
    __metadata("design:returntype", void 0)
], SchoolsController.prototype, "assignAdministrator", null);
__decorate([
    Patch(':id/administrators/:membershipId/status'),
    __param(0, CurrentTenant()),
    __param(1, Param('id', ParseUUIDPipe)),
    __param(2, Param('membershipId', ParseUUIDPipe)),
    __param(3, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, UpdateSchoolAdministratorStatusDto]),
    __metadata("design:returntype", void 0)
], SchoolsController.prototype, "updateAdministratorStatus", null);
__decorate([
    Get(),
    __param(0, CurrentTenant()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, ListSchoolsQueryDto]),
    __metadata("design:returntype", void 0)
], SchoolsController.prototype, "listSchools", null);
__decorate([
    Get(':id'),
    __param(0, CurrentTenant()),
    __param(1, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], SchoolsController.prototype, "getSchoolById", null);
__decorate([
    Post(),
    HttpCode(HttpStatus.CREATED),
    __param(0, CurrentTenant()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, CreateSchoolDto]),
    __metadata("design:returntype", void 0)
], SchoolsController.prototype, "createSchool", null);
__decorate([
    Patch(':id'),
    __param(0, CurrentTenant()),
    __param(1, Param('id', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, UpdateSchoolDto]),
    __metadata("design:returntype", void 0)
], SchoolsController.prototype, "updateSchool", null);
__decorate([
    Patch(':id/status'),
    __param(0, CurrentTenant()),
    __param(1, Param('id', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, UpdateSchoolStatusDto]),
    __metadata("design:returntype", void 0)
], SchoolsController.prototype, "updateSchoolStatus", null);
__decorate([
    Delete(':id'),
    __param(0, CurrentTenant()),
    __param(1, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], SchoolsController.prototype, "archiveOrDeleteSchool", null);
SchoolsController = __decorate([
    Controller('super-admin/schools'),
    UseGuards(AuthGuard, TenantGuard, RolesGuard),
    SuperAdminOnly(),
    __metadata("design:paramtypes", [SchoolsService,
        SchoolAdministratorsService])
], SchoolsController);
export { SchoolsController };
//# sourceMappingURL=schools.controller.js.map