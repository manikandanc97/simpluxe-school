import { NextRequest, NextResponse } from "next/server";
import { privateJsonResponse } from "@/lib/auth/bff-proxy";
import {
  callBackendRefresh,
  callBackendSession,
} from "@/lib/auth/backend-auth-client";
import {
  clearSessionCookies,
  readSessionCookies,
  setSessionCookies,
} from "@/lib/auth/session-cookies";

export async function GET(request: NextRequest): Promise<NextResponse> {
  const { accessToken, refreshToken, schoolId } = readSessionCookies(request);

  if (accessToken) {
    const upstream = await callBackendSession(accessToken, schoolId);
    if (upstream.data) {
      return privateJsonResponse(
        {
          authenticated: true,
          user: upstream.data.user,
          tenant: upstream.data.tenant,
        },
        200,
      );
    }

    if (upstream.status === 403) {
      const response = privateJsonResponse(
        { authenticated: false, error: "Account is inactive or unauthorized" },
        403,
      );
      clearSessionCookies(response);
      return response;
    }
  }

  if (!refreshToken) {
    const response = privateJsonResponse(
      { authenticated: false },
      401,
    );
    clearSessionCookies(response);
    return response;
  }

  const refreshed = await callBackendRefresh(refreshToken, schoolId);
  if (!refreshed.data) {
    const response = privateJsonResponse(
      { authenticated: false },
      refreshed.status === 403 ? 403 : 401,
    );
    clearSessionCookies(response);
    return response;
  }

  const response = privateJsonResponse(
    {
      authenticated: true,
      user: {
        userId: refreshed.data.user.userId,
        email: refreshed.data.user.email,
        role: refreshed.data.user.role,
        aal: refreshed.data.user.aal,
      },
      tenant: refreshed.data.tenant,
    },
    200,
  );

  setSessionCookies(response, {
    accessToken: refreshed.data.accessToken,
    refreshToken: refreshed.data.refreshToken,
    expiresIn: refreshed.data.expiresIn,
    schoolId: refreshed.data.tenant.activeSchoolId,
  });

  return response;
}
