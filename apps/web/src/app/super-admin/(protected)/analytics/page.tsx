import { Suspense } from "react";
import { SuperAdminAnalytics } from "@/features/super-admin/components/super-admin-analytics";
import type { AnalyticsDataResponse } from "@/features/super-admin/lib/super-admin-api";
import { fetchBackendForServerComponent } from "@/lib/auth/bff-proxy";
import { requireSuperAdminSession } from "@/lib/auth/server-session";

async function AuthenticatedSuperAdminAnalytics() {
  await requireSuperAdminSession();
  const result = await fetchBackendForServerComponent<AnalyticsDataResponse>(
    "/super-admin/analytics?range=6m",
  );

  return (
    <SuperAdminAnalytics
      initialData={result.data}
      initialError={
        result.data ? null : (result.error ?? "Unable to load analytics.")
      }
    />
  );
}

export default function SuperAdminAnalyticsPage() {
  return (
    <Suspense fallback={null}>
      <AuthenticatedSuperAdminAnalytics />
    </Suspense>
  );
}
