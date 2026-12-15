import {
  Controller,
  Get,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentTenant } from '../tenant/current-tenant.decorator.js';
import { SuperAdminOnly } from '../tenant/roles.decorator.js';
import { RolesGuard } from '../tenant/roles.guard.js';
import { TenantGuard } from '../tenant/tenant.guard.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import {
  type AnalyticsRange,
  type OverviewRange,
  SuperAdminDashboardService,
} from './dashboard.service.js';

@Controller('super-admin')
@UseGuards(AuthGuard, TenantGuard, RolesGuard)
@SuperAdminOnly()
export class SuperAdminDashboardController {
  constructor(private readonly dashboardService: SuperAdminDashboardService) {}

  @Get('overview')
  getOverview(
    @CurrentTenant() tenant: TenantContext,
    @Query('range') range?: string,
  ) {
    const normalizedRange: OverviewRange =
      range === '3m' || range === '12m' || range === 'all' ? range : '6m';
    return this.dashboardService.getOverview(tenant, normalizedRange);
  }

  @Get('subscriptions')
  getSubscriptions(@CurrentTenant() tenant: TenantContext) {
    return this.dashboardService.getSubscriptions(tenant);
  }

  @Get('analytics')
  getAnalytics(
    @CurrentTenant() tenant: TenantContext,
    @Query('range') range?: string,
  ) {
    const normalizedRange: AnalyticsRange =
      range === '3m' || range === '12m' ? range : '6m';
    return this.dashboardService.getAnalytics(tenant, normalizedRange);
  }

  @Get('access-roles')
  getAccessRoles(@CurrentTenant() tenant: TenantContext) {
    return this.dashboardService.getAccessRoles(tenant);
  }

  @Get('settings')
  getSettings(@CurrentTenant() tenant: TenantContext) {
    return this.dashboardService.getSettings(tenant);
  }
}
