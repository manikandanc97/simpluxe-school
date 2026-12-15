import { NextRequest, NextResponse } from "next/server";
import { privateJsonResponse } from "@/lib/auth/bff-proxy";
import { z } from "zod";
import { callBackendLogin, callBackendLogout } from "@/lib/auth/backend-auth-client";
import { validateCsrfRequest } from "@/lib/auth/csrf";
import { clearSessionCookies, setSessionCookies } from "@/lib/auth/session-cookies";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
  schoolId: z.string().uuid().optional(),
  portal: z.enum(["super-admin", "school-admin"]).optional(),
});

export async function POST(request: NextRequest): Promise<NextResponse> {
  const csrf = validateCsrfRequest(request);
  if (!csrf.ok) {
    return privateJsonResponse({ error: csrf.error }, 403);
  }

  let parsedBody: z.infer<typeof loginSchema>;
  try {
    const rawBody: unknown = await request.json();
    const result = loginSchema.safeParse(rawBody);
    if (!result.success) {
      return privateJsonResponse(
        { error: "Invalid credentials" },
        400,
      );
    }
    parsedBody = result.data;
  } catch {
    return privateJsonResponse({ error: "Invalid request body" }, 400);
  }

  let upstream = await callBackendLogin({
    email: parsedBody.email,
    password: parsedBody.password,
    ...(parsedBody.schoolId ? { schoolId: parsedBody.schoolId } : {}),
  });
  if (!upstream.data) {
    const response = privateJsonResponse(
      {
        error:
          upstream.status === 429
            ? "Too many login attempts. Please try again later."
            : upstream.status === 403
              ? "Account is inactive or unauthorized"
              : "Invalid credentials",
      },
      upstream.status === 429 || upstream.status === 403 ? upstream.status : 401,
    );
    clearSessionCookies(response);
    return response;
  }

  if (parsedBody.portal === "school-admin") {
    const schoolIds = [
      ...new Set(
        upstream.data.tenant.memberships
          .filter((membership) => membership.role === "SCHOOL_ADMIN")
          .map((membership) => membership.schoolId)
          .filter((id): id is string => typeof id === "string"),
      ),
    ];
    const selectedSchoolId = parsedBody.schoolId ?? (schoolIds.length === 1 ? schoolIds[0] : null);
    if (!selectedSchoolId || !schoolIds.includes(selectedSchoolId)) {
      await callBackendLogout(upstream.data.accessToken);
      const schools = upstream.data.tenant.memberships
        .filter((membership) => membership.role === "SCHOOL_ADMIN" && typeof membership.schoolId === "string")
        .map((membership) => ({
          id: membership.schoolId as string,
          name: typeof membership.schoolName === "string" ? membership.schoolName : "School",
          code: typeof membership.schoolCode === "string" ? membership.schoolCode : "",
        }));
      const response = privateJsonResponse(
        {
          error: schoolIds.length > 1 ? "Select a school to continue" : "School Admin access is required",
          ...(schoolIds.length > 1 ? { selectionRequired: true, schools } : {}),
        },
        403,
      );
      clearSessionCookies(response);
      return response;
    }
    if (upstream.data.tenant.activeSchoolId !== selectedSchoolId) {
      upstream = await callBackendLogin({
        email: parsedBody.email,
        password: parsedBody.password,
        schoolId: selectedSchoolId,
      });
      if (!upstream.data || !upstream.data.tenant.activeRoles.includes("SCHOOL_ADMIN")) {
        const response = privateJsonResponse({ error: "School Admin access is required" }, 403);
        clearSessionCookies(response);
        return response;
      }
    }
  }

  const response = privateJsonResponse(
    {
      authenticated: true,
      user: {
        userId: upstream.data.user.userId,
        email: upstream.data.user.email,
        role: upstream.data.user.role,
        aal: upstream.data.user.aal,
      },
      tenant: upstream.data.tenant,
    },
    200,
  );

  setSessionCookies(response, {
    accessToken: upstream.data.accessToken,
    refreshToken: upstream.data.refreshToken,
    expiresIn: upstream.data.expiresIn,
    schoolId: upstream.data.tenant.activeSchoolId,
  });

  return response;
}
