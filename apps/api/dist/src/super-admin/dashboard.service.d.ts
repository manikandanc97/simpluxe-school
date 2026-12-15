import { SchoolStatus } from '../../generated/prisma/enums.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
export type OverviewRange = '3m' | '6m' | '12m' | 'all';
export interface OverviewDataResponse {
    range: OverviewRange;
    metrics: {
        totalSchools: number;
        activeSchools: number;
        totalStudents: number;
        eligibleStudents: number;
        annualPlanValueInr: number;
        ratePerStudentInr: number;
    };
    onboardingByMonth: Array<{
        month: string;
        schools: number;
        isCurrent: boolean;
    }>;
    statusDistribution: {
        total: number;
        active: number;
        inactive: number;
    };
    recentSchools: Array<{
        id: string;
        name: string;
        code: string;
        city: string;
        status: SchoolStatus;
        createdAt: Date;
        studentCount: number;
    }>;
}
export interface SubscriptionsDataResponse {
    ratePerStudentInr: number;
    billingAvailable: boolean;
    academicYears: string[];
    summary: {
        estimatedAnnualPlanValueInr: number;
        activeSchoolsCount: number;
        totalSchoolsCount: number;
        totalEligibleStudents: number;
    };
    items: Array<{
        schoolId: string;
        schoolName: string;
        schoolCode: string;
        city: string;
        schoolStatus: SchoolStatus;
        academicYear: string | null;
        studentCount: number;
        estimatedAnnualPlanInr: number;
    }>;
}
export type AnalyticsRange = '3m' | '6m' | '12m';
export interface AnalyticsDataResponse {
    range: AnalyticsRange;
    billingAvailable: boolean;
    ratePerStudentInr: number;
    summary: {
        totalSchools: number;
        activeSchools: number;
        totalStudents: number;
        eligibleStudents: number;
        estimatedAnnualPlanValueInr: number;
        statusDistribution: {
            total: number;
            active: number;
            suspended: number;
            archived: number;
            inactive: number;
        };
        locationDistribution: Array<{
            city: string;
            schools: number;
            students: number;
        }>;
    };
    timeline: Array<{
        month: string;
        onboardedSchools: number;
        newStudents: number;
    }>;
}
export type AccessRoleType = 'SUPER_ADMIN' | 'SCHOOL_ADMIN' | 'TEACHER' | 'PARENT';
export interface AccessRolesDataResponse {
    mutationsAvailable: boolean;
    schools: Array<{
        id: string;
        name: string;
        code: string;
    }>;
    summary: {
        platformAdminsCount: number;
        schoolAdminsCount: number;
        activeAccountsCount: number;
        suspendedAccountsCount: number;
        totalAccountsCount: number;
        roleCounts: Record<AccessRoleType, number>;
    };
    accounts: Array<{
        id: string;
        userId: string;
        fullName: string;
        email: string;
        phone: string | null;
        role: AccessRoleType;
        isPlatformSuperAdmin: boolean;
        schoolId: string | null;
        schoolName: string | null;
        schoolCode: string | null;
        status: string;
        createdAt: Date;
    }>;
}
export interface SettingsDataResponse {
    persistenceAvailable: boolean;
    defaultTimezone: string;
    ratePerStudentInr: number;
    summary: {
        totalSchools: number;
        activeSchools: number;
        superAdminCount: number;
    };
    schools: Array<{
        id: string;
        name: string;
        code: string;
        status: SchoolStatus;
    }>;
}
export declare class SuperAdminDashboardService {
    private readonly tenantContextService;
    private readonly encryptionService;
    constructor(tenantContextService: TenantContextService, encryptionService: EncryptionService);
    private assertSuperAdmin;
    getOverview(tenant: TenantContext, range?: OverviewRange): Promise<OverviewDataResponse>;
    getSubscriptions(tenant: TenantContext): Promise<SubscriptionsDataResponse>;
    getAnalytics(tenant: TenantContext, range: AnalyticsRange): Promise<AnalyticsDataResponse>;
    getAccessRoles(tenant: TenantContext): Promise<AccessRolesDataResponse>;
    getSettings(tenant: TenantContext): Promise<SettingsDataResponse>;
}
