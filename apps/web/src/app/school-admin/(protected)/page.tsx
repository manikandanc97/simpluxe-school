import { Suspense } from "react";
import { SchoolAdminWorkspace } from "@/features/school-admin/components/school-admin-workspace";
import { requireSchoolAdminSession } from "@/lib/auth/server-session";

function initials(name: string, email: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return (parts.length > 1 ? `${parts[0][0]}${parts[1][0]}` : (parts[0] ?? email).slice(0, 2)).toUpperCase();
}

async function AuthenticatedSchoolAdminPortal() {
  const session = await requireSchoolAdminSession();
  const rawUser = session.tenant.user;
  const name = typeof rawUser.fullName === "string" ? rawUser.fullName : "School Admin";
  const email = typeof rawUser.email === "string" ? rawUser.email : "";
  const membership = session.tenant.memberships.find(
    (item) => item.schoolId === session.tenant.activeSchoolId && item.role === "SCHOOL_ADMIN",
  );
  return (
    <SchoolAdminWorkspace
      user={{ name, email, initials: initials(name, email) }}
      school={{
        name: typeof membership?.schoolName === "string" ? membership.schoolName : "School",
        code: typeof membership?.schoolCode === "string" ? membership.schoolCode : "—",
      }}
    />
  );
}

export default function SchoolAdminPage() {
  return (
    <Suspense fallback={null}>
      <AuthenticatedSchoolAdminPortal />
    </Suspense>
  );
}
