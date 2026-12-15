import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import {
  callBackendRefresh,
  callBackendSession,
  type BackendAuthSessionPayload,
} from "./backend-auth-client";
import {
  ACCESS_TOKEN_COOKIE,
  ACTIVE_ROLE_COOKIE,
  isWorkspaceRole,
  REFRESH_TOKEN_COOKIE,
  SCHOOL_ID_COOKIE,
  unsealCookieValue,
  type WorkspaceRole,
} from "./session-cookies";

export interface VerifiedServerSession {
  user: Record<string, unknown>;
  tenant: BackendAuthSessionPayload["tenant"];
  activeRole: WorkspaceRole | null;
}

export const getServerSession = cache(
  async (): Promise<VerifiedServerSession | null> => {
    await connection();
    const cookieStore = await cookies();
    const accessToken = unsealCookieValue(
      cookieStore.get(ACCESS_TOKEN_COOKIE)?.value,
    );
    const refreshToken = unsealCookieValue(
      cookieStore.get(REFRESH_TOKEN_COOKIE)?.value,
    );
    const schoolId = cookieStore.get(SCHOOL_ID_COOKIE)?.value ?? null;
    const rawRole = cookieStore.get(ACTIVE_ROLE_COOKIE)?.value;
    const activeRole = isWorkspaceRole(rawRole) ? rawRole : null;

    if (accessToken) {
      const sessionRes = await callBackendSession(accessToken, schoolId);
      if (sessionRes.data) {
        return {
          user: sessionRes.data.user,
          tenant: sessionRes.data.tenant,
          activeRole,
        };
      }

      if (sessionRes.status === 403) {
        return null;
      }
    }

    if (!refreshToken) {
      return null;
    }

    const refreshed = await callBackendRefresh(refreshToken, schoolId);
    if (!refreshed.data) {
      return null;
    }

    return {
      user: refreshed.data.user,
      tenant: refreshed.data.tenant,
      activeRole,
    };
  },
);

export async function requireSuperAdminSession(): Promise<VerifiedServerSession> {
  const session = await getServerSession();
  if (!session || !session.tenant.isSuperAdmin) {
    redirect("/super-admin/login");
  }

  return session;
}

export async function requireSchoolAdminSession(): Promise<VerifiedServerSession> {
  return requireSchoolRoleSession("SCHOOL_ADMIN");
}

export async function requireTeacherSession(): Promise<VerifiedServerSession> {
  return requireSchoolRoleSession("TEACHER");
}

export async function requireParentSession(): Promise<VerifiedServerSession> {
  return requireSchoolRoleSession("PARENT");
}

async function requireSchoolRoleSession(
  role: WorkspaceRole,
): Promise<VerifiedServerSession> {
  const session = await getServerSession();
  if (!session || session.tenant.isSuperAdmin) {
    redirect("/");
  }

  if (
    !session.tenant.activeSchoolId ||
    !session.tenant.activeRoles.includes(role)
  ) {
    if (session.tenant.memberships.length > 1) {
      redirect("/select-workspace");
    }
    redirect("/");
  }

  return session;
}
