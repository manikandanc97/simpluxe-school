import { Suspense } from "react";
import { SuperAdminShell } from "@/features/super-admin/components/super-admin-shell";
import { requireSuperAdminSession } from "@/lib/auth/server-session";

function deriveInitials(name: string, email: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter((p) => p.length > 0);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  if (parts.length === 1 && parts[0].length >= 2) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return email.slice(0, 2).toUpperCase() || "SA";
}

async function AuthenticatedSuperAdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireSuperAdminSession();
  const rawUser = session.tenant.user;
  const fullName =
    typeof rawUser.fullName === "string" && rawUser.fullName.trim().length > 0
      ? rawUser.fullName.trim()
      : "Super Admin";
  const email =
    typeof rawUser.email === "string" ? rawUser.email : "admin@simpluxe.edu";

  return (
    <SuperAdminShell
      userDisplay={{
        name: fullName,
        email,
        role: "Platform administrator",
        initials: deriveInitials(fullName, email),
      }}
      logoutRedirectTo="/super-admin/login"
    >
      {children}
    </SuperAdminShell>
  );
}

export default function SuperAdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <AuthenticatedSuperAdminShell>{children}</AuthenticatedSuperAdminShell>
    </Suspense>
  );
}
