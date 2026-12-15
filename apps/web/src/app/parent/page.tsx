import { Suspense } from "react";
import { ParentWorkspaceView } from "@/features/parent/components/parent-workspace-view";
import { requireParentSession } from "@/lib/auth/server-session";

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
  return email.slice(0, 2).toUpperCase() || "PR";
}

async function AuthenticatedParentPortal() {
  const session = await requireParentSession();
  const rawUser = session.tenant.user;
  const name =
    typeof rawUser.fullName === "string" && rawUser.fullName.trim().length > 0
      ? rawUser.fullName.trim()
      : "Parent";
  const email = typeof rawUser.email === "string" ? rawUser.email : "";
  const membership = session.tenant.memberships.find(
    (item) =>
      item.schoolId === session.tenant.activeSchoolId &&
      item.role === "PARENT",
  );

  return (
    <ParentWorkspaceView
      userDisplay={{
        name,
        email,
        role: "Parent",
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

export default function ParentPage() {
  return (
    <Suspense fallback={null}>
      <AuthenticatedParentPortal />
    </Suspense>
  );
}
