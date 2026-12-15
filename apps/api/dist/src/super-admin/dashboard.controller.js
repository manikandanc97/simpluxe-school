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
import { Controller, Get, Query, UseGuards, } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentTenant } from '../tenant/current-tenant.decorator.js';
import { SuperAdminOnly } from '../tenant/roles.decorator.js';
import { RolesGuard } from '../tenant/roles.guard.js';
import { TenantGuard } from '../tenant/tenant.guard.js';
import { SuperAdminDashboardService, } from './dashboard.service.js';
let SuperAdminDashboardController = class SuperAdminDashboardController {
    dashboardService;
    constructor(dashboardService) {
        this.dashboardService = dashboardService;
    }
    getOverview(tenant, range) {
        const normalizedRange = range === '3m' || range === '12m' || range === 'all' ? range : '6m';
        return this.dashboardService.getOverview(tenant, normalizedRange);
    }
    getSubscriptions(tenant) {
        return this.dashboardService.getSubscriptions(tenant);
    }
    getAnalytics(tenant, range) {
        const normalizedRange = range === '3m' || range === '12m' ? range : '6m';
        return this.dashboardService.getAnalytics(tenant, normalizedRange);
    }
    getAccessRoles(tenant) {
        return this.dashboardService.getAccessRoles(tenant);
    }
    getSettings(tenant) {
        return this.dashboardService.getSettings(tenant);
    }
};
__decorate([
    Get('overview'),
    __param(0, CurrentTenant()),
    __param(1, Query('range')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], SuperAdminDashboardController.prototype, "getOverview", null);
__decorate([
    Get('subscriptions'),
    __param(0, CurrentTenant()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SuperAdminDashboardController.prototype, "getSubscriptions", null);
__decorate([
    Get('analytics'),
    __param(0, CurrentTenant()),
    __param(1, Query('range')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], SuperAdminDashboardController.prototype, "getAnalytics", null);
__decorate([
    Get('access-roles'),
    __param(0, CurrentTenant()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SuperAdminDashboardController.prototype, "getAccessRoles", null);
__decorate([
    Get('settings'),
    __param(0, CurrentTenant()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SuperAdminDashboardController.prototype, "getSettings", null);
SuperAdminDashboardController = __decorate([
    Controller('super-admin'),
    UseGuards(AuthGuard, TenantGuard, RolesGuard),
    SuperAdminOnly(),
    __metadata("design:paramtypes", [SuperAdminDashboardService])
], SuperAdminDashboardController);
export { SuperAdminDashboardController };
//# sourceMappingURL=dashboard.controller.js.map