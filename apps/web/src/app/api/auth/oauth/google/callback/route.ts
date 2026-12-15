import { NextRequest, NextResponse } from "next/server";
import {
  callBackendGoogleOAuthCallback,
  callBackendLogout,
} from "@/lib/auth/backend-auth-client";
import {
  clearOAuthFlowCookie,
  clearSessionCookies,
  readOAuthFlowCookie,
  setSessionCookies,
  type OAuthPortal,
} from "@/lib/auth/session-cookies";
import {
  extractWorkspaceOptions,
  ROLE_PORTAL_PATH,
} from "@/lib/auth/workspace-routing";

function mapProviderError(errorCode: string | null): string {
  switch (errorCode) {
    case "access_denied":
      return "Google sign-in was cancelled or denied.";
    case "signup_disabled":
      return "Public registration is disabled. Only pre-authorized accounts can sign in.";
    default:
      return "Google sign-in could not be completed. Please try again.";
  }
}

function redirectWithClearedAuth(
  origin: string,
  portal: OAuthPortal | null,
  message: string,
): NextResponse {
  const path = portal === "super-admin" ? "/super-admin/login" : "/";
  const url = new URL(path, origin);
  url.searchParams.set("oauthError", message);
  const response = NextResponse.redirect(url, 302);
  response.headers.set("Cache-Control", "no-store");
  clearOAuthFlowCookie(response);
  clearSessionCookies(response);
  return response;
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  const flow = readOAuthFlowCookie(request);
  if (!flow) {
    return redirectWithClearedAuth(
      request.nextUrl.origin,
      null,
      "Your Google sign-in session expired. Please try again.",
    );
  }

  const providerError = request.nextUrl.searchParams.get("error");
  if (providerError) {
    return redirectWithClearedAuth(
      request.nextUrl.origin,
      flow.portal,
      mapProviderError(providerError),
    );
  }

  const code = request.nextUrl.searchParams.get("code")?.trim();
  if (!code) {
    return redirectWithClearedAuth(
      request.nextUrl.origin,
      flow.portal,
      "Missing authorization code from Google sign-in.",
    );
  }

  try {
    const upstream = await callBackendGoogleOAuthCallback({
      code,
      flowId: flow.flowId,
      state: flow.state,
      ...(flow.schoolId ? { schoolId: flow.schoolId } : {}),
    });

    if (!upstream.data) {
      const message =
        upstream.status === 429
          ? "Too many sign-in attempts. Please try again later."
          : upstream.status === 403
            ? flow.portal === "super-admin"
              ? "This Google account is not authorized for Super Admin access."
              : "This Google account is not authorized or has been suspended. Please contact your school administrator."
            : "Google sign-in could not be verified. Please try again.";
      return redirectWithClearedAuth(
        request.nextUrl.origin,
        flow.portal,
        message,
      );
    }

    const { accessToken, refreshToken, expiresIn, tenant } = upstream.data;

    if (flow.portal === "super-admin") {
      if (!tenant.isSuperAdmin) {
        await callBackendLogout(accessToken);
        return redirectWithClearedAuth(
          request.nextUrl.origin,
          flow.portal,
          "This Google account is not authorized for Super Admin access.",
        );
      }

      const response = NextResponse.redirect(
        new URL("/super-admin", request.nextUrl.origin),
        302,
      );
      response.headers.set("Cache-Control", "no-store");
      clearOAuthFlowCookie(response);
      setSessionCookies(response, {
        accessToken,
        refreshToken,
        expiresIn,
        schoolId: null,
        activeRole: null,
      });
      return response;
    }

    if (tenant.isSuperAdmin) {
      await callBackendLogout(accessToken);
      return redirectWithClearedAuth(
        request.nextUrl.origin,
        flow.portal,
        "Super Admin accounts must sign in through the dedicated Super Admin portal.",
      );
    }

    const workspaces = extractWorkspaceOptions(tenant);
    if (workspaces.length === 0) {
      await callBackendLogout(accessToken);
      return redirectWithClearedAuth(
        request.nextUrl.origin,
        flow.portal,
        "No active school workspace was found for this account. Please contact your school administrator.",
      );
    }

    if (workspaces.length === 1) {
      const single = workspaces[0];
      const response = NextResponse.redirect(
        new URL(ROLE_PORTAL_PATH[single.role], request.nextUrl.origin),
        302,
      );
      response.headers.set("Cache-Control", "no-store");
      clearOAuthFlowCookie(response);
      setSessionCookies(response, {
        accessToken,
        refreshToken,
        expiresIn,
        schoolId: single.schoolId,
        activeRole: single.role,
      });
      return response;
    }

    const response = NextResponse.redirect(
      new URL("/select-workspace", request.nextUrl.origin),
      302,
    );
    response.headers.set("Cache-Control", "no-store");
    clearOAuthFlowCookie(response);
    setSessionCookies(response, {
      accessToken,
      refreshToken,
      expiresIn,
      schoolId: null,
      activeRole: null,
    });
    return response;
  } catch {
    return redirectWithClearedAuth(
      request.nextUrl.origin,
      flow.portal,
      "Unable to verify Google sign-in right now.",
    );
  }
}
