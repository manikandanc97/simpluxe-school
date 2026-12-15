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

const selectSchoolSchema = z.object({
  schoolId: z.string().uuid(),
  portal: z.enum(["school-admin", "teacher", "parent"]),
});

const PORTAL_ROLE_MAP = {
  "school-admin": "SCHOOL_ADMIN",
  teacher: "TEACHER",
  parent: "PARENT",
} as const;

export async function POST(request: NextRequest): Promise<NextResponse> {
  const csrf = validateCsrfRequest(request);
  if (!csrf.ok) {
    return privateJsonResponse({ error: csrf.error }, 403);
  }

  let parsed: z.infer<typeof selectSchoolSchema>;
  try {
    const raw: unknown = await request.json();
    const result = selectSchoolSchema.safeParse(raw);
    if (!result.success) {
      return privateJsonResponse({ error: "Invalid school selection" }, 400);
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
        { error: "Access denied for the selected school" },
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

  const requiredRole = PORTAL_ROLE_MAP[parsed.portal];
  if (
    !tenant ||
    tenant.isSuperAdmin ||
    tenant.activeSchoolId !== parsed.schoolId ||
    !tenant.activeRoles.includes(requiredRole)
  ) {
    await callBackendLogout(activeAccessToken);
    const response = privateJsonResponse(
      { error: "Access denied for the selected school" },
      403,
    );
    clearSessionCookies(response);
    return response;
  }

  const response = privateJsonResponse(
    {
      authenticated: true,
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
    });
  }

  return response;
}
