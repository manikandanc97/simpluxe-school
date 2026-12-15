import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import type { NextRequest, NextResponse } from "next/server";
import { getCookieSecret, isProduction } from "./bff-config";

export const ACCESS_TOKEN_COOKIE = "simpluxe_access_token";
export const REFRESH_TOKEN_COOKIE = "simpluxe_refresh_token";
export const SCHOOL_ID_COOKIE = "simpluxe_school_id";
export const CSRF_COOKIE = "simpluxe_csrf_token";

const REFRESH_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;
const DEFAULT_ACCESS_MAX_AGE_SECONDS = 60 * 60;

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
  }
}

export function clearSessionCookies(response: NextResponse): void {
  const secure = isProduction();
  for (const name of [
    ACCESS_TOKEN_COOKIE,
    REFRESH_TOKEN_COOKIE,
    SCHOOL_ID_COOKIE,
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
} {
  const accessToken = unsealCookieValue(
    request.cookies.get(ACCESS_TOKEN_COOKIE)?.value,
  );
  const refreshToken = unsealCookieValue(
    request.cookies.get(REFRESH_TOKEN_COOKIE)?.value,
  );
  const schoolId = request.cookies.get(SCHOOL_ID_COOKIE)?.value ?? null;

  return {
    accessToken,
    refreshToken,
    schoolId,
  };
}
