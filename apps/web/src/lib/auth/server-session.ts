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
  REFRESH_TOKEN_COOKIE,
  SCHOOL_ID_COOKIE,
  unsealCookieValue,
} from "./session-cookies";

export interface VerifiedServerSession {
  user: Record<string, unknown>;
  tenant: BackendAuthSessionPayload["tenant"];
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

    if (accessToken) {
      const sessionRes = await callBackendSession(accessToken, schoolId);
      if (sessionRes.data) {
        return {
          user: sessionRes.data.user,
          tenant: sessionRes.data.tenant,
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
  const session = await getServerSession();
  if (
    !session ||
    session.tenant.isSuperAdmin ||
    !session.tenant.activeSchoolId ||
    !session.tenant.activeRoles.includes("SCHOOL_ADMIN")
  ) {
    redirect("/school-admin/login");
  }
  return session;
}
