import { z } from "zod";

export const schoolAdminLoginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Please enter your password."),
});

export type SchoolAdminLoginValues = z.infer<typeof schoolAdminLoginSchema>;

async function csrfToken(): Promise<string> {
  const response = await fetch("/api/auth/csrf", { credentials: "include", cache: "no-store" });
  const body = (await response.json().catch(() => null)) as { csrfToken?: string } | null;
  if (!response.ok || !body?.csrfToken) throw new Error("Unable to initialize secure session");
  return body.csrfToken;
}

export interface SchoolChoice { id: string; name: string; code: string }

export async function signInSchoolAdmin(
  values: SchoolAdminLoginValues,
  schoolId?: string,
): Promise<{ ok: true } | { ok: false; error: string; schools?: SchoolChoice[] }> {
  try {
    const token = await csrfToken();
    const response = await fetch("/api/auth/login", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json", "x-csrf-token": token },
      body: JSON.stringify({ ...values, portal: "school-admin", ...(schoolId ? { schoolId } : {}) }),
    });
    const body = (await response.json().catch(() => null)) as {
      error?: string;
      selectionRequired?: boolean;
      schools?: SchoolChoice[];
      tenant?: { activeRoles?: string[] };
    } | null;
    if (!response.ok || !body?.tenant?.activeRoles?.includes("SCHOOL_ADMIN")) {
      return {
        ok: false,
        error: body?.error ?? "School Admin access is required.",
        ...(body?.selectionRequired && body.schools ? { schools: body.schools } : {}),
      };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Unable to sign in right now. Please try again." };
  }
}
