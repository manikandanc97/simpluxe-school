const DEV_FALLBACK_COOKIE_SECRET = "dev-only-cookie-secret-do-not-use-in-prod";
const DEV_FALLBACK_CSRF_SECRET = "dev-only-csrf-secret-do-not-use-in-prod";

export function isProduction(): boolean {
  return process.env.NODE_ENV === "production";
}

export function getApiBaseUrl(): string {
  const raw = process.env.API_BASE_URL?.trim() || "http://127.0.0.1:4000";
  return raw.replace(/\/+$/, "");
}

export function getCookieSecret(): string {
  const secret = process.env.COOKIE_SECRET?.trim();
  if (secret && secret.length >= 16) {
    return secret;
  }

  if (isProduction()) {
    throw new Error("Missing COOKIE_SECRET in production environment");
  }

  return DEV_FALLBACK_COOKIE_SECRET;
}

export function getCsrfSecret(): string {
  const secret = process.env.CSRF_SECRET?.trim();
  if (secret && secret.length >= 16) {
    return secret;
  }

  if (isProduction()) {
    throw new Error("Missing CSRF_SECRET in production environment");
  }

  return DEV_FALLBACK_CSRF_SECRET;
}
