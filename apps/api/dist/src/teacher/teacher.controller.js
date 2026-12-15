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
import { Controller, Get, ParseUUIDPipe, Query, UseGuards } from '@nestjs/common';
import { MembershipRole } from '../../generated/prisma/enums.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentTenant } from '../tenant/current-tenant.decorator.js';
import { RequireSchool, Roles } from '../tenant/roles.decorator.js';
import { RolesGuard } from '../tenant/roles.guard.js';
import { TenantGuard } from '../tenant/tenant.guard.js';
import { TeacherService } from './teacher.service.js';
let TeacherController = class TeacherController {
    teacherService;
    constructor(teacherService) {
        this.teacherService = teacherService;
    }
    getWorkspace(tenant, academicYearId) {
        return this.teacherService.getWorkspace(tenant, academicYearId);
    }
};
__decorate([
    Get('workspace'),
    __param(0, CurrentTenant()),
    __param(1, Query('academicYearId', new ParseUUIDPipe({ optional: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], TeacherController.prototype, "getWorkspace", null);
TeacherController = __decorate([
    Controller('teacher'),
    UseGuards(AuthGuard, TenantGuard, RolesGuard),
    RequireSchool(),
    Roles(MembershipRole.TEACHER),
    __metadata("design:paramtypes", [TeacherService])
], TeacherController);
export { TeacherController };
//# sourceMappingURL=teacher.controller.js.map