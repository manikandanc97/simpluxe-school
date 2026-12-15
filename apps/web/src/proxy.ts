import { NextRequest, NextResponse } from "next/server";
import {
  callBackendRefresh,
  callBackendSession,
  type BackendAuthSessionPayload,
} from "@/lib/auth/backend-auth-client";
import {
  ACCESS_TOKEN_COOKIE,
  ACTIVE_ROLE_COOKIE,
  clearSessionCookies,
  readSessionCookies,
  REFRESH_TOKEN_COOKIE,
  SCHOOL_ID_COOKIE,
  sealCookieValue,
  setSessionCookies,
  type WorkspaceRole,
} from "@/lib/auth/session-cookies";
import {
  extractWorkspaceOptions,
  resolveAuthenticatedDestination,
  ROLE_PORTAL_PATH,
} from "@/lib/auth/workspace-routing";

const COMMON_LOGIN_PATH = "/";
const SELECT_WORKSPACE_PATH = "/select-workspace";
const SUPER_LOGIN_PATH = "/super-admin/login";
const SUPER_PORTAL_PATH = "/super-admin";
const SCHOOL_SETUP_PATH = "/school-admin/setup-password";

const LEGACY_LOGIN_PATHS = new Set([
  "/school-admin/login",
  "/teacher/login",
  "/parent/login",
]);

function matchesPrefix(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

function getRequiredSchoolRole(pathname: string): WorkspaceRole | null {
  if (matchesPrefix(pathname, "/school-admin")) return "SCHOOL_ADMIN";
  if (matchesPrefix(pathname, "/teacher")) return "TEACHER";
  if (matchesPrefix(pathname, "/parent")) return "PARENT";
  return null;
}

function resolveRedirectForAuthenticated(
  pathname: string,
  tenant: BackendAuthSessionPayload["tenant"],
  activeRole: WorkspaceRole | null,
): string | null {
  const isHomeRoute = pathname === COMMON_LOGIN_PATH;
  const isSuperLoginRoute = pathname === SUPER_LOGIN_PATH;
  const isSelectWorkspaceRoute = pathname === SELECT_WORKSPACE_PATH;
  const isSuperRoute = matchesPrefix(pathname, SUPER_PORTAL_PATH) && !isSuperLoginRoute;
  const requiredRole = getRequiredSchoolRole(pathname);

  if (tenant.isSuperAdmin) {
    if (isHomeRoute || isSuperLoginRoute || isSelectWorkspaceRoute) {
      return SUPER_PORTAL_PATH;
    }
    if (requiredRole !== null) {
      return SUPER_LOGIN_PATH;
    }
    return null;
  }

  if (isSuperRoute) {
    return SUPER_LOGIN_PATH;
  }

  const workspaces = extractWorkspaceOptions(tenant);

  if (isHomeRoute) {
    return resolveAuthenticatedDestination(tenant, activeRole);
  }

  if (isSelectWorkspaceRoute) {
    if (workspaces.length === 0) {
      return COMMON_LOGIN_PATH;
    }
    if (workspaces.length === 1) {
      return ROLE_PORTAL_PATH[workspaces[0].role];
    }
    return null;
  }

  if (requiredRole !== null) {
    const hasAccess =
      Boolean(tenant.activeSchoolId) &&
      tenant.activeRoles.includes(requiredRole);
    if (!hasAccess) {
      return workspaces.length > 1 ? SELECT_WORKSPACE_PATH : COMMON_LOGIN_PATH;
    }
  }

  return null;
}

export async function proxy(request: NextRequest): Promise<NextResponse> {
  const pathname = request.nextUrl.pathname;

  if (LEGACY_LOGIN_PATHS.has(pathname)) {
    const targetUrl = new URL(COMMON_LOGIN_PATH, request.url);
    const oauthError = request.nextUrl.searchParams.get("oauthError");
    if (oauthError) {
      targetUrl.searchParams.set("oauthError", oauthError);
    }
    return NextResponse.redirect(targetUrl);
  }

  const isHomeRoute = pathname === COMMON_LOGIN_PATH;
  const isSuperLoginRoute = pathname === SUPER_LOGIN_PATH;
  const isSetupRoute = pathname === SCHOOL_SETUP_PATH;
  const isSuperRoute =
    matchesPrefix(pathname, SUPER_PORTAL_PATH) && !isSuperLoginRoute;
  const isPublicAuthRoute = isHomeRoute || isSuperLoginRoute || isSetupRoute;

  const { accessToken, refreshToken, schoolId, activeRole } =
    readSessionCookies(request);

  if (accessToken) {
    const sessionRes = await callBackendSession(accessToken, schoolId);
    if (sessionRes.data) {
      const redirectTo = resolveRedirectForAuthenticated(
        pathname,
        sessionRes.data.tenant,
        activeRole,
      );
      if (redirectTo) {
        return NextResponse.redirect(new URL(redirectTo, request.url));
      }
      return NextResponse.next();
    }

    if (sessionRes.status === 403) {
      const fallback = isSuperRoute ? SUPER_LOGIN_PATH : COMMON_LOGIN_PATH;
      const response = isPublicAuthRoute
        ? NextResponse.next()
        : NextResponse.redirect(new URL(fallback, request.url));
      clearSessionCookies(response);
      return response;
    }
  }

  if (refreshToken) {
    const refreshed = await callBackendRefresh(refreshToken, schoolId);
    if (refreshed.data) {
      request.cookies.set(
        ACCESS_TOKEN_COOKIE,
        sealCookieValue(refreshed.data.accessToken),
      );
      request.cookies.set(
        REFRESH_TOKEN_COOKIE,
        sealCookieValue(refreshed.data.refreshToken),
      );
      if (refreshed.data.tenant.activeSchoolId) {
        request.cookies.set(
          SCHOOL_ID_COOKIE,
          refreshed.data.tenant.activeSchoolId,
        );
      }
      if (activeRole) {
        request.cookies.set(ACTIVE_ROLE_COOKIE, activeRole);
      }

      const redirectTo = resolveRedirectForAuthenticated(
        pathname,
        refreshed.data.tenant,
        activeRole,
      );
      const response = redirectTo
        ? NextResponse.redirect(new URL(redirectTo, request.url))
        : NextResponse.next({
            request: {
              headers: request.headers,
            },
          });

      setSessionCookies(response, {
        accessToken: refreshed.data.accessToken,
        refreshToken: refreshed.data.refreshToken,
        expiresIn: refreshed.data.expiresIn,
        schoolId: refreshed.data.tenant.activeSchoolId,
        activeRole,
      });

      return response;
    }

    const fallback = isSuperRoute ? SUPER_LOGIN_PATH : COMMON_LOGIN_PATH;
    const response = isPublicAuthRoute
      ? NextResponse.next()
      : NextResponse.redirect(new URL(fallback, request.url));
    clearSessionCookies(response);
    return response;
  }

  if (!isPublicAuthRoute) {
    return NextResponse.redirect(
      new URL(isSuperRoute ? SUPER_LOGIN_PATH : COMMON_LOGIN_PATH, request.url),
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/select-workspace",
    "/super-admin",
    "/super-admin/:path*",
    "/school-admin",
    "/school-admin/:path*",
    "/teacher",
    "/teacher/:path*",
    "/parent",
    "/parent/:path*",
  ],
};
