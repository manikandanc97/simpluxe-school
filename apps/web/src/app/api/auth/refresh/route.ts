import { NextRequest, NextResponse } from "next/server";
import { privateJsonResponse } from "@/lib/auth/bff-proxy";
import { callBackendRefresh } from "@/lib/auth/backend-auth-client";
import { validateCsrfRequest } from "@/lib/auth/csrf";
import {
  clearSessionCookies,
  readSessionCookies,
  setSessionCookies,
} from "@/lib/auth/session-cookies";

export async function POST(request: NextRequest): Promise<NextResponse> {
  const csrf = validateCsrfRequest(request);
  if (!csrf.ok) {
    return privateJsonResponse({ error: csrf.error }, 403);
  }

  const { refreshToken, schoolId } = readSessionCookies(request);
  if (!refreshToken) {
    const response = privateJsonResponse(
      { authenticated: false, error: "Session expired" },
      401,
    );
    clearSessionCookies(response);
    return response;
  }

  const upstream = await callBackendRefresh(refreshToken, schoolId);
  if (!upstream.data) {
    const response = privateJsonResponse(
      { authenticated: false, error: "Session expired" },
      upstream.status === 403 ? 403 : 401,
    );
    clearSessionCookies(response);
    return response;
  }

  const response = privateJsonResponse(
    {
      authenticated: true,
      user: {
        userId: upstream.data.user.userId,
        email: upstream.data.user.email,
        role: upstream.data.user.role,
        aal: upstream.data.user.aal,
      },
      tenant: upstream.data.tenant,
    },
    200,
  );

  setSessionCookies(response, {
    accessToken: upstream.data.accessToken,
    refreshToken: upstream.data.refreshToken,
    expiresIn: upstream.data.expiresIn,
    schoolId: upstream.data.tenant.activeSchoolId,
  });

  return response;
}
