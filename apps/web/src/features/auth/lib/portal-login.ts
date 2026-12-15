import { z } from "zod";

export type SchoolPortalId = "school-admin" | "teacher" | "parent";

export const portalLoginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Please enter your password."),
});

export type PortalLoginValues = z.infer<typeof portalLoginSchema>;

export interface SchoolChoice {
  id: string;
  name: string;
  code: string;
}

const PORTAL_REQUIRED_ROLE: Record<SchoolPortalId, string> = {
  "school-admin": "SCHOOL_ADMIN",
  teacher: "TEACHER",
  parent: "PARENT",
};

async function fetchCsrfToken(): Promise<string> {
  const response = await fetch("/api/auth/csrf", {
    credentials: "include",
    cache: "no-store",
  });
  const body = (await response.json().catch(() => null)) as {
    csrfToken?: string;
  } | null;
  if (!response.ok || !body?.csrfToken) {
    throw new Error("Unable to initialize secure session");
  }
  return body.csrfToken;
}

export async function signInSchoolPortal(
  portal: SchoolPortalId,
  values: PortalLoginValues,
  schoolId?: string,
): Promise<
  { ok: true } | { ok: false; error: string; schools?: SchoolChoice[] }
> {
  try {
    const token = await fetchCsrfToken();
    const response = await fetch("/api/auth/login", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json", "x-csrf-token": token },
      body: JSON.stringify({
        ...values,
        portal,
        ...(schoolId ? { schoolId } : {}),
      }),
    });
    const body = (await response.json().catch(() => null)) as {
      error?: string;
      selectionRequired?: boolean;
      schools?: SchoolChoice[];
      tenant?: { activeRoles?: string[] };
    } | null;

    const requiredRole = PORTAL_REQUIRED_ROLE[portal];
    if (!response.ok || !body?.tenant?.activeRoles?.includes(requiredRole)) {
      return {
        ok: false,
        error: body?.error ?? "Portal access is required.",
        ...(body?.selectionRequired && body.schools
          ? { schools: body.schools }
          : {}),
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

export async function fetchPendingPortalSchools(
  portal: SchoolPortalId,
): Promise<SchoolChoice[]> {
  const response = await fetch("/api/auth/session", {
    credentials: "include",
    cache: "no-store",
  });
  if (!response.ok) {
    return [];
  }
  const body = (await response.json().catch(() => null)) as {
    authenticated?: boolean;
    tenant?: {
      memberships?: Array<{
        schoolId?: unknown;
        schoolName?: unknown;
        schoolCode?: unknown;
        role?: unknown;
      }>;
    };
  } | null;
  if (!body?.authenticated || !Array.isArray(body.tenant?.memberships)) {
    return [];
  }

  const requiredRole = PORTAL_REQUIRED_ROLE[portal];
  const seen = new Set<string>();
  const schools: SchoolChoice[] = [];

  for (const membership of body.tenant.memberships) {
    if (
      membership.role === requiredRole &&
      typeof membership.schoolId === "string" &&
      !seen.has(membership.schoolId)
    ) {
      seen.add(membership.schoolId);
      schools.push({
        id: membership.schoolId,
        name:
          typeof membership.schoolName === "string"
            ? membership.schoolName
            : "School",
        code:
          typeof membership.schoolCode === "string"
            ? membership.schoolCode
            : "",
      });
    }
  }

  return schools;
}

export async function selectPortalSchool(
  portal: SchoolPortalId,
  schoolId: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const token = await fetchCsrfToken();
    const response = await fetch("/api/auth/select-school", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json", "x-csrf-token": token },
      body: JSON.stringify({ portal, schoolId }),
    });
    const body = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    if (!response.ok) {
      return {
        ok: false,
        error: body?.error ?? "Unable to select school.",
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Unable to select school right now. Please try again.",
    };
  }
}

export async function signOutPortalSession(): Promise<void> {
  try {
    const token = await fetchCsrfToken();
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
      headers: { "x-csrf-token": token },
    });
  } catch {
    // Best effort cleanup
  }
}
