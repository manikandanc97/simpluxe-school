import { Suspense } from "react";
import { SuperAdminSchools } from "@/features/super-admin/components/super-admin-schools";
import type { ListSchoolsResponse } from "@/features/super-admin/lib/schools-api";
import { fetchBackendForServerComponent } from "@/lib/auth/bff-proxy";
import { requireSuperAdminSession } from "@/lib/auth/server-session";

async function AuthenticatedSuperAdminSchools() {
  await requireSuperAdminSession();
  const result = await fetchBackendForServerComponent<ListSchoolsResponse>(
    "/super-admin/schools?page=1&pageSize=5",
  );

  return (
    <SuperAdminSchools
      initialData={result.data}
      initialError={
        result.data ? null : (result.error ?? "Unable to load schools.")
      }
    />
  );
}

export default function SuperAdminSchoolsPage() {
  return (
    <Suspense fallback={null}>
      <AuthenticatedSuperAdminSchools />
    </Suspense>
  );
}
