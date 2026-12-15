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
import { CreateParentDto, LinkParentStudentDto, ListParentsQueryDto, UpdateParentDto, UpdateParentStatusDto, } from './dto/parents.dto.js';
import { ParentsService } from './parents.service.js';
let ParentsController = class ParentsController {
    parents;
    constructor(parents) {
        this.parents = parents;
    }
    list(tenant, query) {
        return this.parents.list(tenant, query);
    }
    listSelectableStudents(tenant) {
        return this.parents.listSelectableStudents(tenant);
    }
    findOne(tenant, membershipId) {
        return this.parents.findOne(tenant, membershipId);
    }
    create(tenant, dto) {
        return this.parents.create(tenant, dto);
    }
    update(tenant, membershipId, dto) {
        return this.parents.update(tenant, membershipId, dto);
    }
    updateStatus(tenant, membershipId, dto) {
        return this.parents.updateStatus(tenant, membershipId, dto);
    }
    linkStudent(tenant, membershipId, dto) {
        return this.parents.linkStudent(tenant, membershipId, dto);
    }
    unlinkStudent(tenant, membershipId, linkId) {
        return this.parents.unlinkStudent(tenant, membershipId, linkId);
    }
};
__decorate([
    Get(),
    __param(0, CurrentTenant()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, ListParentsQueryDto]),
    __metadata("design:returntype", void 0)
], ParentsController.prototype, "list", null);
__decorate([
    Get('students'),
    __param(0, CurrentTenant()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ParentsController.prototype, "listSelectableStudents", null);
__decorate([
    Get(':membershipId'),
    __param(0, CurrentTenant()),
    __param(1, Param('membershipId', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ParentsController.prototype, "findOne", null);
__decorate([
    Post(),
    HttpCode(HttpStatus.CREATED),
    __param(0, CurrentTenant()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, CreateParentDto]),
    __metadata("design:returntype", void 0)
], ParentsController.prototype, "create", null);
__decorate([
    Patch(':membershipId'),
    __param(0, CurrentTenant()),
    __param(1, Param('membershipId', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, UpdateParentDto]),
    __metadata("design:returntype", void 0)
], ParentsController.prototype, "update", null);
__decorate([
    Patch(':membershipId/status'),
    __param(0, CurrentTenant()),
    __param(1, Param('membershipId', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, UpdateParentStatusDto]),
    __metadata("design:returntype", void 0)
], ParentsController.prototype, "updateStatus", null);
__decorate([
    Post(':membershipId/links'),
    HttpCode(HttpStatus.CREATED),
    __param(0, CurrentTenant()),
    __param(1, Param('membershipId', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, LinkParentStudentDto]),
    __metadata("design:returntype", void 0)
], ParentsController.prototype, "linkStudent", null);
__decorate([
    Delete(':membershipId/links/:linkId'),
    __param(0, CurrentTenant()),
    __param(1, Param('membershipId', ParseUUIDPipe)),
    __param(2, Param('linkId', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], ParentsController.prototype, "unlinkStudent", null);
ParentsController = __decorate([
    Controller('school-admin/parents'),
    UseGuards(AuthGuard, TenantGuard, RolesGuard),
    RequireSchool(),
    Roles(MembershipRole.SCHOOL_ADMIN),
    __metadata("design:paramtypes", [ParentsService])
], ParentsController);
export { ParentsController };
//# sourceMappingURL=parents.controller.js.map