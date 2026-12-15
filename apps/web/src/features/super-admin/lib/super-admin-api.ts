import { SchoolsApiError, type SchoolStatus } from "./schools-api";

export const ANNUAL_PRICE_PER_STUDENT_INR = 200;

export type OverviewDateRange = "3m" | "6m" | "12m" | "all";

export const OVERVIEW_DATE_RANGE_LABELS: Record<OverviewDateRange, string> = {
  "3m": "Last 3 months",
  "6m": "Last 6 months",
  "12m": "Last 12 months",
  all: "All time",
};

export interface OverviewDataResponse {
  range?: OverviewDateRange;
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
    createdAt: string;
    studentCount: number;
  }>;
}

export interface SubscriptionSchoolItem {
  schoolId: string;
  schoolName: string;
  schoolCode: string;
  city: string;
  schoolStatus: SchoolStatus;
  academicYear: string | null;
  studentCount: number;
  estimatedAnnualPlanInr: number;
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
  items: SubscriptionSchoolItem[];
}

export type AnalyticsDateRange = "3m" | "6m" | "12m";

export const ANALYTICS_DATE_RANGE_LABELS: Record<AnalyticsDateRange, string> = {
  "3m": "Last 3 months",
  "6m": "Last 6 months",
  "12m": "Last 12 months",
};

export interface AnalyticsMonthlyPoint {
  month: string;
  onboardedSchools: number;
  newStudents: number;
}

export interface AnalyticsLocationItem {
  city: string;
  schools: number;
  students: number;
}

export interface AnalyticsDataResponse {
  range: AnalyticsDateRange;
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
    locationDistribution: AnalyticsLocationItem[];
  };
  timeline: AnalyticsMonthlyPoint[];
}

export type AccessRoleType =
  | "SUPER_ADMIN"
  | "SCHOOL_ADMIN"
  | "TEACHER"
  | "PARENT";

export type AccessAccountStatus = "ACTIVE" | "INVITED" | "SUSPENDED";

export interface AccessUserRecord {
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
  status: AccessAccountStatus;
  createdAt: string;
}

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
  accounts: AccessUserRecord[];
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

export async function fetchOverviewData(
  range: OverviewDateRange,
  signal?: AbortSignal,
): Promise<OverviewDataResponse> {
  const res = await fetch(
    `/api/super-admin/overview?range=${encodeURIComponent(range)}`,
    {
      method: "GET",
      credentials: "include",
      cache: "no-store",
      signal,
    },
  );
  const payload = (await res.json().catch(() => null)) as
    | (OverviewDataResponse & { error?: string })
    | null;
  if (!res.ok || !payload) {
    throw new SchoolsApiError(
      res.status,
      payload?.error ?? "Unable to load overview data.",
    );
  }
  return payload;
}

export async function fetchAnalyticsData(
  range: AnalyticsDateRange,
  signal?: AbortSignal,
): Promise<AnalyticsDataResponse> {
  const res = await fetch(
    `/api/super-admin/analytics?range=${encodeURIComponent(range)}`,
    {
      method: "GET",
      credentials: "include",
      cache: "no-store",
      signal,
    },
  );
  const payload = (await res.json().catch(() => null)) as
    | (AnalyticsDataResponse & { error?: string })
    | null;
  if (!res.ok || !payload) {
    throw new SchoolsApiError(
      res.status,
      payload?.error ?? "Unable to load analytics data.",
    );
  }
  return payload;
}
