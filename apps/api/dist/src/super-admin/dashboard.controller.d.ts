import type { TenantContext } from '../tenant/tenant.types.js';
import { SuperAdminDashboardService } from './dashboard.service.js';
export declare class SuperAdminDashboardController {
    private readonly dashboardService;
    constructor(dashboardService: SuperAdminDashboardService);
    getOverview(tenant: TenantContext, range?: string): Promise<import("./dashboard.service.js").OverviewDataResponse>;
    getSubscriptions(tenant: TenantContext): Promise<import("./dashboard.service.js").SubscriptionsDataResponse>;
    getAnalytics(tenant: TenantContext, range?: string): Promise<import("./dashboard.service.js").AnalyticsDataResponse>;
    getAccessRoles(tenant: TenantContext): Promise<import("./dashboard.service.js").AccessRolesDataResponse>;
    getSettings(tenant: TenantContext): Promise<import("./dashboard.service.js").SettingsDataResponse>;
}
