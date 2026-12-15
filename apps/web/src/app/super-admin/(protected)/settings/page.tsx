import { Suspense } from "react";
import { SuperAdminSettings } from "@/features/super-admin/components/super-admin-settings";
import type { SettingsDataResponse } from "@/features/super-admin/lib/super-admin-api";
import { fetchBackendForServerComponent } from "@/lib/auth/bff-proxy";
import { requireSuperAdminSession } from "@/lib/auth/server-session";

async function AuthenticatedSuperAdminSettings() {
  await requireSuperAdminSession();
  const result = await fetchBackendForServerComponent<SettingsDataResponse>(
    "/super-admin/settings",
  );

  return (
    <SuperAdminSettings
      data={result.data}
      error={
        result.data ? null : (result.error ?? "Unable to load system settings.")
      }
    />
  );
}

export default function SuperAdminSettingsPage() {
  return (
    <Suspense fallback={null}>
      <AuthenticatedSuperAdminSettings />
    </Suspense>
  );
}
