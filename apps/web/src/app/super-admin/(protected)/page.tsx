import { Suspense } from "react";
import { SuperAdminOverview } from "@/features/super-admin/components/super-admin-overview";
import type { OverviewDataResponse } from "@/features/super-admin/lib/super-admin-api";
import { fetchBackendForServerComponent } from "@/lib/auth/bff-proxy";
import { requireSuperAdminSession } from "@/lib/auth/server-session";

async function AuthenticatedSuperAdminPortal() {
  await requireSuperAdminSession();
  const result = await fetchBackendForServerComponent<OverviewDataResponse>(
    "/super-admin/overview?range=6m",
  );

  return (
    <SuperAdminOverview
      data={result.data}
      error={result.data ? null : (result.error ?? "Unable to load overview.")}
    />
  );
}

export default function SuperAdminPage() {
  return (
    <Suspense fallback={null}>
      <AuthenticatedSuperAdminPortal />
    </Suspense>
  );
}
