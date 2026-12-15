import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { TenantModule } from '../tenant/tenant.module.js';
import { SuperAdminDashboardController } from './dashboard.controller.js';
import { SuperAdminDashboardService } from './dashboard.service.js';
import { SchoolsController } from './schools.controller.js';
import { SchoolsService } from './schools.service.js';
import { SchoolAdministratorsService } from './school-administrators.service.js';

@Module({
  imports: [AuthModule, TenantModule],
  controllers: [SchoolsController, SuperAdminDashboardController],
  providers: [SchoolsService, SchoolAdministratorsService, SuperAdminDashboardService],
  exports: [SchoolsService, SchoolAdministratorsService, SuperAdminDashboardService],
})
export class SuperAdminModule {}
