import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import type { NextRequest, NextResponse } from "next/server";
import { getCookieSecret, isProduction } from "./bff-config";

export const ACCESS_TOKEN_COOKIE = "simpluxe_access_token";
export const REFRESH_TOKEN_COOKIE = "simpluxe_refresh_token";
export const SCHOOL_ID_COOKIE = "simpluxe_school_id";
export const ACTIVE_ROLE_COOKIE = "simpluxe_active_role";
export const CSRF_COOKIE = "simpluxe_csrf_token";
export const OAUTH_FLOW_COOKIE = "simpluxe_oauth_flow";

const REFRESH_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;
const DEFAULT_ACCESS_MAX_AGE_SECONDS = 60 * 60;
const OAUTH_FLOW_MAX_AGE_SECONDS = 5 * 60;
const OAUTH_COOKIE_PATH = "/api/auth/oauth/google";

export type WorkspaceRole = "SCHOOL_ADMIN" | "TEACHER" | "PARENT";
export type OAuthPortal =
  | "common"
  | "super-admin"
  | "school-admin"
  | "teacher"
  | "parent";

export function isWorkspaceRole(value: unknown): value is WorkspaceRole {
  return (
    value === "SCHOOL_ADMIN" || value === "TEACHER" || value === "PARENT"
  );
}

export interface OAuthFlowCookiePayload {
  flowId: string;
  state: string;
  portal: OAuthPortal;
  schoolId: string | null;
  issuedAt: number;
}

function deriveEncryptionKey(): Buffer {
  return createHash("sha256").update(getCookieSecret()).digest();
}

export function sealCookieValue(plaintext: string): string {
  const key = deriveEncryptionKey();
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([
    cipher.update(plaintext, "utf8"),
    cipher.final(),
  ]);
  const authTag = cipher.getAuthTag();
  return `${iv.toString("base64url")}.${authTag.toString("base64url")}.${encrypted.toString("base64url")}`;
}

export function unsealCookieValue(sealed: string | undefined): string | null {
  if (!sealed) {
    return null;
  }

  const parts = sealed.split(".");
  if (parts.length !== 3) {
    return null;
  }

  try {
    const [ivB64, tagB64, dataB64] = parts;
    const key = deriveEncryptionKey();
    const iv = Buffer.from(ivB64, "base64url");
    const authTag = Buffer.from(tagB64, "base64url");
    const encrypted = Buffer.from(dataB64, "base64url");

    const decipher = createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(authTag);
    const decrypted = Buffer.concat([
      decipher.update(encrypted),
      decipher.final(),
    ]);
    return decrypted.toString("utf8");
  } catch {
    return null;
  }
}

export interface CookieSessionInput {
  accessToken: string;
  refreshToken: string;
  expiresIn?: number | null;
  schoolId?: string | null;
  activeRole?: WorkspaceRole | null;
}

export function setSessionCookies(
  response: NextResponse,
  session: CookieSessionInput,
): void {
  const secure = isProduction();
  const accessMaxAge =
    typeof session.expiresIn === "number" && session.expiresIn > 0
      ? session.expiresIn
      : DEFAULT_ACCESS_MAX_AGE_SECONDS;

  response.cookies.set(ACCESS_TOKEN_COOKIE, sealCookieValue(session.accessToken), {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: accessMaxAge,
  });

  response.cookies.set(
    REFRESH_TOKEN_COOKIE,
    sealCookieValue(session.refreshToken),
    {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: REFRESH_COOKIE_MAX_AGE_SECONDS,
    },
  );

  if (session.schoolId) {
    response.cookies.set(SCHOOL_ID_COOKIE, session.schoolId, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: REFRESH_COOKIE_MAX_AGE_SECONDS,
    });
  } else if (session.schoolId === null) {
    response.cookies.set(SCHOOL_ID_COOKIE, "", {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
  }

  if (session.activeRole) {
    response.cookies.set(ACTIVE_ROLE_COOKIE, session.activeRole, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: REFRESH_COOKIE_MAX_AGE_SECONDS,
    });
  } else if (session.activeRole === null) {
    response.cookies.set(ACTIVE_ROLE_COOKIE, "", {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
  }
}

export function setOAuthFlowCookie(
  response: NextResponse,
  payload: OAuthFlowCookiePayload,
  maxAgeSeconds = OAUTH_FLOW_MAX_AGE_SECONDS,
): void {
  response.cookies.set(OAUTH_FLOW_COOKIE, sealCookieValue(JSON.stringify(payload)), {
    httpOnly: true,
    secure: isProduction(),
    sameSite: "lax",
    path: OAUTH_COOKIE_PATH,
    maxAge: maxAgeSeconds,
  });
}

export function readOAuthFlowCookie(
  request: NextRequest,
): OAuthFlowCookiePayload | null {
  const raw = unsealCookieValue(request.cookies.get(OAUTH_FLOW_COOKIE)?.value);
  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<OAuthFlowCookiePayload>;
    if (
      typeof parsed.flowId !== "string" ||
      !parsed.flowId ||
      typeof parsed.state !== "string" ||
      !parsed.state ||
      (parsed.portal !== "common" &&
        parsed.portal !== "super-admin" &&
        parsed.portal !== "school-admin" &&
        parsed.portal !== "teacher" &&
        parsed.portal !== "parent") ||
      typeof parsed.issuedAt !== "number"
    ) {
      return null;
    }

    if (Date.now() - parsed.issuedAt > OAUTH_FLOW_MAX_AGE_SECONDS * 1000) {
      return null;
    }

    return {
      flowId: parsed.flowId,
      state: parsed.state,
      portal: parsed.portal,
      schoolId: typeof parsed.schoolId === "string" ? parsed.schoolId : null,
      issuedAt: parsed.issuedAt,
    };
  } catch {
    return null;
  }
}

export function clearOAuthFlowCookie(response: NextResponse): void {
  response.cookies.set(OAUTH_FLOW_COOKIE, "", {
    httpOnly: true,
    secure: isProduction(),
    sameSite: "lax",
    path: OAUTH_COOKIE_PATH,
    maxAge: 0,
  });
}

export function clearSessionCookies(response: NextResponse): void {
  const secure = isProduction();
  for (const name of [
    ACCESS_TOKEN_COOKIE,
    REFRESH_TOKEN_COOKIE,
    SCHOOL_ID_COOKIE,
    ACTIVE_ROLE_COOKIE,
  ]) {
    response.cookies.set(name, "", {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
  }
}

export function readSessionCookies(request: NextRequest): {
  accessToken: string | null;
  refreshToken: string | null;
  schoolId: string | null;
  activeRole: WorkspaceRole | null;
} {
  const accessToken = unsealCookieValue(
    request.cookies.get(ACCESS_TOKEN_COOKIE)?.value,
  );
  const refreshToken = unsealCookieValue(
    request.cookies.get(REFRESH_TOKEN_COOKIE)?.value,
  );
  const schoolId = request.cookies.get(SCHOOL_ID_COOKIE)?.value ?? null;
  const rawRole = request.cookies.get(ACTIVE_ROLE_COOKIE)?.value;
  const activeRole = isWorkspaceRole(rawRole) ? rawRole : null;

  return {
    accessToken,
    refreshToken,
    schoolId,
    activeRole,
  };
}
