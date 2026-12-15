import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  callBackendLogout,
  callBackendRefresh,
  callBackendSession,
} from "@/lib/auth/backend-auth-client";
import { privateJsonResponse } from "@/lib/auth/bff-proxy";
import { validateCsrfRequest } from "@/lib/auth/csrf";
import {
  clearSessionCookies,
  readSessionCookies,
  setSessionCookies,
} from "@/lib/auth/session-cookies";
import {
  extractWorkspaceOptions,
  ROLE_PORTAL_PATH,
} from "@/lib/auth/workspace-routing";

const selectWorkspaceSchema = z.object({
  schoolId: z.string().uuid(),
  role: z.enum(["SCHOOL_ADMIN", "TEACHER", "PARENT"]),
});

export async function POST(request: NextRequest): Promise<NextResponse> {
  const csrf = validateCsrfRequest(request);
  if (!csrf.ok) {
    return privateJsonResponse({ error: csrf.error }, 403);
  }

  let parsed: z.infer<typeof selectWorkspaceSchema>;
  try {
    const raw: unknown = await request.json();
    const result = selectWorkspaceSchema.safeParse(raw);
    if (!result.success) {
      return privateJsonResponse({ error: "Invalid workspace selection" }, 400);
    }
    parsed = result.data;
  } catch {
    return privateJsonResponse({ error: "Invalid request body" }, 400);
  }

  const { accessToken, refreshToken } = readSessionCookies(request);
  if (!accessToken && !refreshToken) {
    return privateJsonResponse({ error: "Authentication required" }, 401);
  }

  let activeAccessToken = accessToken;
  let activeRefreshToken = refreshToken;
  let expiresIn: number | null = null;
  let tenant = null;

  if (accessToken) {
    const sessionRes = await callBackendSession(accessToken, parsed.schoolId);
    if (sessionRes.data) {
      tenant = sessionRes.data.tenant;
    } else if (sessionRes.status === 403) {
      await callBackendLogout(accessToken);
      const response = privateJsonResponse(
        { error: "Access denied for the selected workspace" },
        403,
      );
      clearSessionCookies(response);
      return response;
    }
  }

  if (!tenant && refreshToken) {
    const refreshed = await callBackendRefresh(refreshToken, parsed.schoolId);
    if (!refreshed.data) {
      const response = privateJsonResponse(
        { error: "Session expired or unauthorized" },
        refreshed.status === 403 ? 403 : 401,
      );
      clearSessionCookies(response);
      return response;
    }
    activeAccessToken = refreshed.data.accessToken;
    activeRefreshToken = refreshed.data.refreshToken;
    expiresIn = refreshed.data.expiresIn;
    tenant = refreshed.data.tenant;
  }

  const hasAuthorizedWorkspace =
    tenant &&
    !tenant.isSuperAdmin &&
    tenant.activeSchoolId === parsed.schoolId &&
    tenant.activeRoles.includes(parsed.role) &&
    extractWorkspaceOptions(tenant).some(
      (option) =>
        option.schoolId === parsed.schoolId && option.role === parsed.role,
    );

  if (!hasAuthorizedWorkspace) {
    await callBackendLogout(activeAccessToken);
    const response = privateJsonResponse(
      { error: "Access denied for the selected workspace" },
      403,
    );
    clearSessionCookies(response);
    return response;
  }

  const response = privateJsonResponse(
    {
      authenticated: true,
      redirectTo: ROLE_PORTAL_PATH[parsed.role],
      tenant,
    },
    200,
  );

  if (activeAccessToken && activeRefreshToken) {
    setSessionCookies(response, {
      accessToken: activeAccessToken,
      refreshToken: activeRefreshToken,
      expiresIn,
      schoolId: parsed.schoolId,
      activeRole: parsed.role,
    });
  }

  return response;
}
