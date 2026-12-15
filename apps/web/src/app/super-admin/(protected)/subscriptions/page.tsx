import { Suspense } from "react";
import { SuperAdminSubscriptions } from "@/features/super-admin/components/super-admin-subscriptions";
import type { SubscriptionsDataResponse } from "@/features/super-admin/lib/super-admin-api";
import { fetchBackendForServerComponent } from "@/lib/auth/bff-proxy";
import { requireSuperAdminSession } from "@/lib/auth/server-session";

async function AuthenticatedSuperAdminSubscriptions() {
  await requireSuperAdminSession();
  const result =
    await fetchBackendForServerComponent<SubscriptionsDataResponse>(
      "/super-admin/subscriptions",
    );

  return (
    <SuperAdminSubscriptions
      data={result.data}
      error={
        result.data ? null : (result.error ?? "Unable to load subscriptions.")
      }
    />
  );
}

export default function SuperAdminSubscriptionsPage() {
  return (
    <Suspense fallback={null}>
      <AuthenticatedSuperAdminSubscriptions />
    </Suspense>
  );
}
