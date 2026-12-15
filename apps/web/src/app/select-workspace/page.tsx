import { Suspense } from "react";
import { redirect } from "next/navigation";
import { WorkspaceSelector } from "@/features/auth/components/workspace-selector";
import { getServerSession } from "@/lib/auth/server-session";
import {
  extractWorkspaceOptions,
  ROLE_PORTAL_PATH,
} from "@/lib/auth/workspace-routing";

async function SelectWorkspaceGate() {
  const session = await getServerSession();
  if (!session) {
    redirect("/");
  }

  if (session.tenant.isSuperAdmin) {
    redirect("/super-admin");
  }

  const workspaces = extractWorkspaceOptions(session.tenant);
  if (workspaces.length === 0) {
    redirect("/");
  }

  if (workspaces.length === 1) {
    redirect(ROLE_PORTAL_PATH[workspaces[0].role]);
  }

  const rawUser = session.tenant.user;
  const userName =
    typeof rawUser.fullName === "string" && rawUser.fullName.trim().length > 0
      ? rawUser.fullName.trim()
      : "User";
  const userEmail = typeof rawUser.email === "string" ? rawUser.email : "";

  return (
    <WorkspaceSelector
      userName={userName}
      userEmail={userEmail}
      workspaces={workspaces}
    />
  );
}

export default function SelectWorkspacePage() {
  return (
    <Suspense fallback={null}>
      <SelectWorkspaceGate />
    </Suspense>
  );
}
