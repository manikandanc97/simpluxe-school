import { z } from "zod";

export const superAdminLoginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Please enter your password."),
});

export type SuperAdminLoginValues = z.infer<typeof superAdminLoginSchema>;

export type SuperAdminLoginResult =
  | { ok: true }
  | { ok: false; error: string };

async function fetchCsrfToken(): Promise<string> {
  const res = await fetch("/api/auth/csrf", {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Unable to initialize secure session");
  }
  const data = (await res.json()) as { csrfToken?: string };
  if (!data.csrfToken) {
    throw new Error("Unable to initialize secure session");
  }
  return data.csrfToken;
}

export async function signInSuperAdmin(
  values: SuperAdminLoginValues,
): Promise<SuperAdminLoginResult> {
  try {
    const csrfToken = await fetchCsrfToken();

    const res = await fetch("/api/auth/login", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "x-csrf-token": csrfToken,
      },
      body: JSON.stringify({
        email: values.email,
        password: values.password,
      }),
    });

    const payload = (await res.json().catch(() => null)) as {
      error?: string;
      tenant?: { isSuperAdmin?: boolean };
    } | null;

    if (!res.ok) {
      if (res.status === 429) {
        return {
          ok: false,
          error: "Too many login attempts. Please try again later.",
        };
      }
      return {
        ok: false,
        error:
          payload?.error ||
          "Unable to sign in. Please check your credentials.",
      };
    }

    if (!payload?.tenant?.isSuperAdmin) {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
        headers: {
          "x-csrf-token": csrfToken,
        },
      }).catch(() => undefined);

      return {
        ok: false,
        error: "Access denied. Super Admin privileges are required.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Unable to sign in right now. Please try again.",
    };
  }
}
