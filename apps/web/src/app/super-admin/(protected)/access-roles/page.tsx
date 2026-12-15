import { Suspense } from "react";
import { SuperAdminAccessRoles } from "@/features/super-admin/components/super-admin-access-roles";
import type { AccessRolesDataResponse } from "@/features/super-admin/lib/super-admin-api";
import { fetchBackendForServerComponent } from "@/lib/auth/bff-proxy";
import { requireSuperAdminSession } from "@/lib/auth/server-session";

async function AuthenticatedSuperAdminAccessRoles() {
  const session = await requireSuperAdminSession();
  const currentUserEmail =
    typeof session.tenant.user.email === "string"
      ? session.tenant.user.email
      : undefined;

  const result = await fetchBackendForServerComponent<AccessRolesDataResponse>(
    "/super-admin/access-roles",
  );

  return (
    <SuperAdminAccessRoles
      data={result.data}
      error={
        result.data ? null : (result.error ?? "Unable to load access & roles.")
      }
      currentUserEmail={currentUserEmail}
    />
  );
}

export default function SuperAdminAccessRolesPage() {
  return (
    <Suspense fallback={null}>
      <AuthenticatedSuperAdminAccessRoles />
    </Suspense>
  );
}
