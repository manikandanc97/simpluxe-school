import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { callBackendGoogleOAuthStart } from "@/lib/auth/backend-auth-client";
import {
  setOAuthFlowCookie,
  type OAuthPortal,
} from "@/lib/auth/session-cookies";

const startQuerySchema = z.object({
  portal: z
    .enum(["common", "super-admin", "school-admin", "teacher", "parent"])
    .default("common"),
  schoolId: z.string().uuid().optional(),
});

function redirectToLoginError(
  origin: string,
  portal: OAuthPortal | null,
  message: string,
): NextResponse {
  const path = portal === "super-admin" ? "/super-admin/login" : "/";
  const url = new URL(path, origin);
  url.searchParams.set("oauthError", message);
  const response = NextResponse.redirect(url, 302);
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  const rawPortal = request.nextUrl.searchParams.get("portal") ?? undefined;
  const rawSchoolId = request.nextUrl.searchParams.get("schoolId") ?? undefined;

  const parsed = startQuerySchema.safeParse({
    portal: rawPortal,
    ...(rawSchoolId ? { schoolId: rawSchoolId } : {}),
  });

  if (!parsed.success) {
    return redirectToLoginError(
      request.nextUrl.origin,
      null,
      "Invalid sign-in portal request.",
    );
  }

  const { portal, schoolId } = parsed.data;
  const callbackUrl = `${request.nextUrl.origin}/api/auth/oauth/google/callback`;

  try {
    const upstream = await callBackendGoogleOAuthStart({
      redirectTo: callbackUrl,
      portal,
      ...(schoolId ? { schoolId } : {}),
    });

    if (!upstream.data?.authorizationUrl) {
      return redirectToLoginError(
        request.nextUrl.origin,
        portal,
        "Google sign-in is currently unavailable. Please try again later.",
      );
    }

    const response = NextResponse.redirect(upstream.data.authorizationUrl, 302);
    response.headers.set("Cache-Control", "no-store");
    setOAuthFlowCookie(
      response,
      {
        flowId: upstream.data.flowId,
        state: upstream.data.state,
        portal,
        schoolId: schoolId ?? null,
        issuedAt: Date.now(),
      },
      upstream.data.expiresInSeconds,
    );
    return response;
  } catch {
    return redirectToLoginError(
      request.nextUrl.origin,
      portal,
      "Unable to start Google sign-in right now.",
    );
  }
}
