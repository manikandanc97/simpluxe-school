var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { TenantModule } from '../tenant/tenant.module.js';
import { SuperAdminDashboardController } from './dashboard.controller.js';
import { SuperAdminDashboardService } from './dashboard.service.js';
import { SchoolsController } from './schools.controller.js';
import { SchoolsService } from './schools.service.js';
import { SchoolAdministratorsService } from './school-administrators.service.js';
let SuperAdminModule = class SuperAdminModule {
};
SuperAdminModule = __decorate([
    Module({
        imports: [AuthModule, TenantModule],
        controllers: [SchoolsController, SuperAdminDashboardController],
        providers: [SchoolsService, SchoolAdministratorsService, SuperAdminDashboardService],
        exports: [SchoolsService, SchoolAdministratorsService, SuperAdminDashboardService],
    })
], SuperAdminModule);
export { SuperAdminModule };
//# sourceMappingURL=super-admin.module.js.map