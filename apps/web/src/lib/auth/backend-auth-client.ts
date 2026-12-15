import { createHash } from "node:crypto";
import { getApiBaseUrl } from "./bff-config";
import type { OAuthPortal } from "./session-cookies";

export interface BackendAuthSessionPayload {
  accessToken: string;
  refreshToken: string;
  expiresAt: number | null;
  expiresIn: number | null;
  user: Record<string, unknown>;
  tenant: {
    user: Record<string, unknown>;
    isSuperAdmin: boolean;
    memberships: Array<Record<string, unknown>>;
    activeSchoolId: string | null;
    activeRoles: string[];
  };
}

export interface BackendSessionResponse {
  status: number;
  data: BackendAuthSessionPayload | null;
}

const inFlightRefreshes = new Map<string, Promise<BackendSessionResponse>>();

function hashRefreshToken(refreshToken: string): string {
  return createHash("sha256").update(refreshToken).digest("hex");
}

export async function callBackendLogin(body: {
  email: string;
  password: string;
  schoolId?: string;
}): Promise<BackendSessionResponse> {
  const response = await fetch(`${getApiBaseUrl()}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!response.ok) {
    return { status: response.status, data: null };
  }

  const data = (await response.json()) as BackendAuthSessionPayload;
  return { status: response.status, data };
}

export async function callBackendRefresh(
  refreshToken: string,
  schoolId?: string | null,
): Promise<BackendSessionResponse> {
  const key = `${hashRefreshToken(refreshToken)}:${schoolId ?? ""}`;
  const existing = inFlightRefreshes.get(key);
  if (existing) {
    return existing;
  }

  const promise = (async (): Promise<BackendSessionResponse> => {
    let response: Response;
    try {
      response = await fetch(`${getApiBaseUrl()}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          refreshToken,
          ...(schoolId ? { schoolId } : {}),
        }),
        cache: "no-store",
      });
    } catch {
      return { status: 503, data: null };
    }

    if (!response.ok) {
      return { status: response.status, data: null };
    }

    const data = (await response.json()) as BackendAuthSessionPayload;
    return { status: response.status, data };
  })().finally(() => {
    inFlightRefreshes.delete(key);
  });

  inFlightRefreshes.set(key, promise);
  return promise;
}

export async function callBackendSession(
  accessToken: string,
  schoolId?: string | null,
): Promise<{
  status: number;
  data: { user: Record<string, unknown>; tenant: BackendAuthSessionPayload["tenant"] } | null;
}> {
  const headers: Record<string, string> = {
    Authorization: `Bearer ${accessToken}`,
  };
  if (schoolId) {
    headers["x-school-id"] = schoolId;
  }

  let response: Response;
  try {
    response = await fetch(`${getApiBaseUrl()}/auth/session`, {
      method: "GET",
      headers,
      cache: "no-store",
    });
  } catch {
    return { status: 503, data: null };
  }

  if (!response.ok) {
    return { status: response.status, data: null };
  }

  const data = (await response.json()) as {
    user: Record<string, unknown>;
    tenant: BackendAuthSessionPayload["tenant"];
  };
  return { status: response.status, data };
}

export async function callBackendLogout(
  accessToken?: string | null,
): Promise<void> {
  try {
    await fetch(`${getApiBaseUrl()}/auth/logout`, {
      method: "POST",
      headers: accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : undefined,
      cache: "no-store",
    });
  } catch {
    // Best-effort upstream revocation; BFF cookies are always cleared.
  }
}

export async function callBackendSetupPassword(body: {
  accessToken: string;
  password: string;
}): Promise<{ status: number; success: boolean }> {
  const response = await fetch(`${getApiBaseUrl()}/auth/setup-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  return { status: response.status, success: response.ok };
}

export interface BackendOAuthStartPayload {
  authorizationUrl: string;
  flowId: string;
  state: string;
  expiresInSeconds: number;
}

export async function callBackendGoogleOAuthStart(body: {
  redirectTo: string;
  portal: OAuthPortal;
  schoolId?: string;
}): Promise<{ status: number; data: BackendOAuthStartPayload | null }> {
  const response = await fetch(`${getApiBaseUrl()}/auth/oauth/google/start`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!response.ok) {
    return { status: response.status, data: null };
  }

  const data = (await response.json()) as BackendOAuthStartPayload;
  return { status: response.status, data };
}

export async function callBackendGoogleOAuthCallback(body: {
  code: string;
  flowId: string;
  state: string;
  schoolId?: string;
}): Promise<BackendSessionResponse> {
  const response = await fetch(`${getApiBaseUrl()}/auth/oauth/google/callback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!response.ok) {
    return { status: response.status, data: null };
  }

  const data = (await response.json()) as BackendAuthSessionPayload;
  return { status: response.status, data };
}
