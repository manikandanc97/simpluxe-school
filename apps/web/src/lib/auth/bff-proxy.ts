import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  callBackendRefresh,
  type BackendAuthSessionPayload,
} from "./backend-auth-client";
import { getApiBaseUrl } from "./bff-config";
import { validateCsrfRequest } from "./csrf";
import {
  ACCESS_TOKEN_COOKIE,
  clearSessionCookies,
  REFRESH_TOKEN_COOKIE,
  readSessionCookies,
  SCHOOL_ID_COOKIE,
  setSessionCookies,
  unsealCookieValue,
} from "./session-cookies";

export interface BffFetchResult<T = unknown> {
  status: number;
  data: T | null;
  errorMessage?: string;
  refreshedSession?: BackendAuthSessionPayload;
}

async function parseErrorOrJson(
  response: Response,
): Promise<{ data: unknown; errorMessage?: string }> {
  const rawText = await response.text();
  if (!rawText) {
    return { data: null };
  }

  try {
    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    if (!response.ok) {
      const msg = parsed?.message;
      const errorMessage = Array.isArray(msg)
        ? msg.filter((item): item is string => typeof item === "string").join(", ")
        : typeof msg === "string"
          ? msg
          : typeof parsed?.error === "string"
            ? parsed.error
            : undefined;
      return { data: parsed, errorMessage };
    }
    return { data: parsed };
  } catch {
    return { data: null };
  }
}

async function executeUpstreamFetch<T>(
  path: string,
  accessToken: string,
  schoolId: string | null,
  init?: RequestInit,
): Promise<{ status: number; data: T | null; errorMessage?: string }> {
  const headers = new Headers(init?.headers);
  headers.set("Authorization", `Bearer ${accessToken}`);
  if (schoolId) {
    headers.set("x-school-id", schoolId);
  }

  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });

  const parsed = await parseErrorOrJson(response);
  if (!response.ok) {
    return {
      status: response.status,
      data: null,
      errorMessage: parsed.errorMessage,
    };
  }

  return {
    status: response.status,
    data: parsed.data as T,
  };
}

export function privateJsonResponse(body: unknown, status: number): NextResponse {
  const res = NextResponse.json(body, { status });
  res.headers.set(
    "Cache-Control",
    "private, no-store, no-cache, must-revalidate",
  );
  res.headers.set("Pragma", "no-cache");
  res.headers.set("Vary", "Cookie, Authorization");
  return res;
}

export async function proxyApiFromRequest(
  request: NextRequest,
  upstreamPath: string,
  options?: {
    method?: string;
    body?: string;
    requireCsrf?: boolean;
  },
): Promise<NextResponse> {
  const method = options?.method ?? request.method;
  const requireCsrf =
    options?.requireCsrf ??
    (method !== "GET" && method !== "HEAD" && method !== "OPTIONS");

  if (requireCsrf) {
    const csrf = validateCsrfRequest(request);
    if (!csrf.ok) {
      return NextResponse.json({ error: csrf.error }, { status: 403 });
    }
  }

  const { accessToken, refreshToken, schoolId } = readSessionCookies(request);
  if (!accessToken && !refreshToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const fetchInit: RequestInit = {
    method,
    ...(options?.body !== undefined
      ? {
          headers: { "Content-Type": "application/json" },
          body: options.body,
        }
      : {}),
  };

  if (accessToken) {
    const firstTry = await executeUpstreamFetch(
      upstreamPath,
      accessToken,
      schoolId,
      fetchInit,
    );

    if (firstTry.status !== 401) {
      if (firstTry.data !== null) {
        return privateJsonResponse(firstTry.data, firstTry.status);
      }
      return privateJsonResponse(
        { error: firstTry.errorMessage ?? "Request failed" },
        firstTry.status,
      );
    }
  }

  if (!refreshToken) {
    const res = NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    clearSessionCookies(res);
    return res;
  }

  const refreshed = await callBackendRefresh(refreshToken, schoolId);
  if (!refreshed.data) {
    const res = NextResponse.json(
      { error: "Session expired" },
      { status: refreshed.status === 403 ? 403 : 401 },
    );
    clearSessionCookies(res);
    return res;
  }

  const retry = await executeUpstreamFetch(
    upstreamPath,
    refreshed.data.accessToken,
    schoolId,
    fetchInit,
  );

  const response =
    retry.data !== null
      ? privateJsonResponse(retry.data, retry.status)
      : privateJsonResponse(
          { error: retry.errorMessage ?? "Request failed" },
          retry.status,
        );

  setSessionCookies(response, {
    accessToken: refreshed.data.accessToken,
    refreshToken: refreshed.data.refreshToken,
    expiresIn: refreshed.data.expiresIn,
    schoolId: refreshed.data.tenant.activeSchoolId,
  });

  return response;
}

export async function fetchBackendForServerComponent<T>(
  upstreamPath: string,
): Promise<{ status: number; data: T | null; error?: string }> {
  const cookieStore = await cookies();
  const accessToken = unsealCookieValue(
    cookieStore.get(ACCESS_TOKEN_COOKIE)?.value,
  );
  const refreshToken = unsealCookieValue(
    cookieStore.get(REFRESH_TOKEN_COOKIE)?.value,
  );
  const schoolId = cookieStore.get(SCHOOL_ID_COOKIE)?.value ?? null;

  if (accessToken) {
    const firstTry = await executeUpstreamFetch<T>(
      upstreamPath,
      accessToken,
      schoolId,
      { method: "GET" },
    );
    if (firstTry.status !== 401) {
      return {
        status: firstTry.status,
        data: firstTry.data,
        error: firstTry.errorMessage,
      };
    }
  }

  if (!refreshToken) {
    return { status: 401, data: null, error: "Unauthorized" };
  }

  const refreshed = await callBackendRefresh(refreshToken, schoolId);
  if (!refreshed.data) {
    return {
      status: refreshed.status === 403 ? 403 : 401,
      data: null,
      error: "Unauthorized",
    };
  }

  const retry = await executeUpstreamFetch<T>(
    upstreamPath,
    refreshed.data.accessToken,
    schoolId,
    { method: "GET" },
  );

  return {
    status: retry.status,
    data: retry.data,
    error: retry.errorMessage,
  };
}
