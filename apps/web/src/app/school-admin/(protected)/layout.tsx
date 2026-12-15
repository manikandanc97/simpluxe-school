import { Suspense } from "react";
import { SchoolAdminShell } from "@/features/school-admin/components/school-admin-shell";
import { requireSchoolAdminSession } from "@/lib/auth/server-session";

async function AuthenticatedSchoolAdmin({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireSchoolAdminSession();
  const rawUser = session.tenant.user;
  const name =
    typeof rawUser.fullName === "string" ? rawUser.fullName : "School Admin";
  const email = typeof rawUser.email === "string" ? rawUser.email : "";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const initials = (
    parts.length > 1
      ? `${parts[0][0]}${parts[1][0]}`
      : (parts[0] ?? email).slice(0, 2)
  ).toUpperCase();
  const membership = session.tenant.memberships.find(
    (item) =>
      item.schoolId === session.tenant.activeSchoolId &&
      item.role === "SCHOOL_ADMIN",
  );

  return (
    <SchoolAdminShell
      userDisplay={{ name, email, initials, role: "School administrator" }}
      schoolName={
        typeof membership?.schoolName === "string"
          ? membership.schoolName
          : "School"
      }
      logoutRedirectTo="/"
    >
      {children}
    </SchoolAdminShell>
  );
}

export default function SchoolAdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <AuthenticatedSchoolAdmin>{children}</AuthenticatedSchoolAdmin>
    </Suspense>
  );
}
