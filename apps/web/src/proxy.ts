import { NextRequest, NextResponse } from "next/server";
import {
  callBackendRefresh,
  callBackendSession,
} from "@/lib/auth/backend-auth-client";
import {
  ACCESS_TOKEN_COOKIE,
  clearSessionCookies,
  readSessionCookies,
  REFRESH_TOKEN_COOKIE,
  SCHOOL_ID_COOKIE,
  sealCookieValue,
  setSessionCookies,
} from "@/lib/auth/session-cookies";

const SUPER_LOGIN_PATH = "/super-admin/login";
const SUPER_PORTAL_PATH = "/super-admin";
const SCHOOL_LOGIN_PATH = "/school-admin/login";
const SCHOOL_SETUP_PATH = "/school-admin/setup-password";
const SCHOOL_PORTAL_PATH = "/school-admin";

export async function proxy(request: NextRequest): Promise<NextResponse> {
  const isHomeRoute = request.nextUrl.pathname === "/";
  const pathname = request.nextUrl.pathname;
  const isSuperRoute = pathname === SUPER_PORTAL_PATH || pathname.startsWith(`${SUPER_PORTAL_PATH}/`);
  const isSchoolRoute = pathname === SCHOOL_PORTAL_PATH || pathname.startsWith(`${SCHOOL_PORTAL_PATH}/`);
  const isLoginRoute = pathname === SUPER_LOGIN_PATH || pathname === SCHOOL_LOGIN_PATH;
  const isSetupRoute = pathname === SCHOOL_SETUP_PATH;
  const isPublicAuthRoute = isHomeRoute || isLoginRoute || isSetupRoute;
  const { accessToken, refreshToken, schoolId } = readSessionCookies(request);

  if (accessToken) {
    const sessionRes = await callBackendSession(accessToken, schoolId);
    if (sessionRes.data) {
      if ((isHomeRoute || isLoginRoute) && sessionRes.data.tenant.isSuperAdmin) {
        return NextResponse.redirect(new URL(SUPER_PORTAL_PATH, request.url));
      }
      const isSchoolAdmin = sessionRes.data.tenant.activeRoles.includes("SCHOOL_ADMIN");
      if ((isHomeRoute || isLoginRoute) && isSchoolAdmin) {
        return NextResponse.redirect(new URL(SCHOOL_PORTAL_PATH, request.url));
      }
      if (isSuperRoute && !sessionRes.data.tenant.isSuperAdmin) {
        return NextResponse.redirect(new URL(SUPER_LOGIN_PATH, request.url));
      }
      if (isSchoolRoute && !isSetupRoute && !isSchoolAdmin) {
        return NextResponse.redirect(new URL(SCHOOL_LOGIN_PATH, request.url));
      }
      return NextResponse.next();
    }

    if (sessionRes.status === 403) {
      const response = isPublicAuthRoute
        ? NextResponse.next()
        : NextResponse.redirect(new URL(isSchoolRoute ? SCHOOL_LOGIN_PATH : SUPER_LOGIN_PATH, request.url));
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

      let response: NextResponse;
      const isSchoolAdmin = refreshed.data.tenant.activeRoles.includes("SCHOOL_ADMIN");
      if ((isHomeRoute || isLoginRoute) && refreshed.data.tenant.isSuperAdmin) {
        response = NextResponse.redirect(new URL(SUPER_PORTAL_PATH, request.url));
      } else if ((isHomeRoute || isLoginRoute) && isSchoolAdmin) {
        response = NextResponse.redirect(new URL(SCHOOL_PORTAL_PATH, request.url));
      } else if (isSuperRoute && !refreshed.data.tenant.isSuperAdmin) {
        response = NextResponse.redirect(new URL(SUPER_LOGIN_PATH, request.url));
      } else if (isSchoolRoute && !isSetupRoute && !isSchoolAdmin) {
        response = NextResponse.redirect(new URL(SCHOOL_LOGIN_PATH, request.url));
      } else {
        response = NextResponse.next({
          request: {
            headers: request.headers,
          },
        });
      }

      setSessionCookies(response, {
        accessToken: refreshed.data.accessToken,
        refreshToken: refreshed.data.refreshToken,
        expiresIn: refreshed.data.expiresIn,
        schoolId: refreshed.data.tenant.activeSchoolId,
      });

      return response;
    }

    const response = isPublicAuthRoute
      ? NextResponse.next()
      : NextResponse.redirect(new URL(isSchoolRoute ? SCHOOL_LOGIN_PATH : SUPER_LOGIN_PATH, request.url));
    clearSessionCookies(response);
    return response;
  }

  if (!isPublicAuthRoute) {
    return NextResponse.redirect(new URL(isSchoolRoute ? SCHOOL_LOGIN_PATH : SUPER_LOGIN_PATH, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/super-admin", "/super-admin/:path*", "/school-admin", "/school-admin/:path*"],
};
