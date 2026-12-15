import { Suspense } from "react";
import { TeacherWorkspaceView } from "@/features/teacher/components/teacher-workspace-view";
import { requireTeacherSession } from "@/lib/auth/server-session";

function deriveInitials(name: string, email: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  if (parts.length === 1 && parts[0].length >= 2) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return email.slice(0, 2).toUpperCase() || "TR";
}

async function AuthenticatedTeacherPortal() {
  const session = await requireTeacherSession();
  const rawUser = session.tenant.user;
  const name =
    typeof rawUser.fullName === "string" && rawUser.fullName.trim().length > 0
      ? rawUser.fullName.trim()
      : "Teacher";
  const email = typeof rawUser.email === "string" ? rawUser.email : "";
  const membership = session.tenant.memberships.find(
    (item) =>
      item.schoolId === session.tenant.activeSchoolId &&
      item.role === "TEACHER",
  );

  return (
    <TeacherWorkspaceView
      userDisplay={{
        name,
        email,
        role: "Teacher",
        initials: deriveInitials(name, email),
      }}
      schoolName={
        typeof membership?.schoolName === "string"
          ? membership.schoolName
          : "School"
      }
      logoutRedirectTo="/"
    />
  );
}

export default function TeacherPage() {
  return (
    <Suspense fallback={null}>
      <AuthenticatedTeacherPortal />
    </Suspense>
  );
}
