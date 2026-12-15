import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import type { NextRequest, NextResponse } from "next/server";
import { getCsrfSecret, isProduction } from "./bff-config";
import { CSRF_COOKIE } from "./session-cookies";

const CSRF_TOKEN_MAX_AGE_SECONDS = 60 * 60 * 12;

function signCsrfNonce(nonce: string): string {
  return createHmac("sha256", getCsrfSecret())
    .update(nonce)
    .digest("base64url");
}

export function issueCsrfToken(): string {
  const nonce = randomBytes(32).toString("base64url");
  const signature = signCsrfNonce(nonce);
  return `${nonce}.${signature}`;
}

export function verifyCsrfToken(token: string | undefined): boolean {
  if (!token) {
    return false;
  }

  const parts = token.split(".");
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return false;
  }

  const [nonce, providedSig] = parts;
  const expectedSig = signCsrfNonce(nonce);

  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }

  return timingSafeEqual(providedBuf, expectedBuf);
}

export function setCsrfCookie(response: NextResponse, token: string): void {
  response.cookies.set(CSRF_COOKIE, token, {
    httpOnly: false,
    secure: isProduction(),
    sameSite: "lax",
    path: "/",
    maxAge: CSRF_TOKEN_MAX_AGE_SECONDS,
  });
}

export function validateCsrfRequest(
  request: NextRequest,
): { ok: true } | { ok: false; error: string } {
  const expectedOrigin = request.nextUrl.origin;
  const originHeader = request.headers.get("origin");
  if (originHeader && originHeader !== expectedOrigin) {
    return { ok: false, error: "Invalid request origin" };
  }

  if (!originHeader) {
    const refererHeader = request.headers.get("referer");
    if (refererHeader) {
      try {
        const refererOrigin = new URL(refererHeader).origin;
        if (refererOrigin !== expectedOrigin) {
          return { ok: false, error: "Invalid request referer" };
        }
      } catch {
        return { ok: false, error: "Malformed request referer" };
      }
    }
  }

  const cookieToken = request.cookies.get(CSRF_COOKIE)?.value;
  const headerToken = request.headers.get("x-csrf-token") ?? undefined;

  if (!cookieToken || !headerToken) {
    return { ok: false, error: "Missing CSRF token" };
  }

  if (!verifyCsrfToken(cookieToken) || !verifyCsrfToken(headerToken)) {
    return { ok: false, error: "Invalid CSRF token" };
  }

  const cookieBuf = Buffer.from(cookieToken, "utf8");
  const headerBuf = Buffer.from(headerToken, "utf8");
  if (
    cookieBuf.length !== headerBuf.length ||
    !timingSafeEqual(cookieBuf, headerBuf)
  ) {
    return { ok: false, error: "CSRF token mismatch" };
  }

  return { ok: true };
}
