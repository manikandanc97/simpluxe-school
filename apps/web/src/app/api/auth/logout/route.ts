import { NextRequest, NextResponse } from "next/server";
import { privateJsonResponse } from "@/lib/auth/bff-proxy";
import { callBackendLogout } from "@/lib/auth/backend-auth-client";
import { validateCsrfRequest } from "@/lib/auth/csrf";
import {
  clearSessionCookies,
  readSessionCookies,
} from "@/lib/auth/session-cookies";

export async function POST(request: NextRequest): Promise<NextResponse> {
  const csrf = validateCsrfRequest(request);
  if (!csrf.ok) {
    return privateJsonResponse({ error: csrf.error }, 403);
  }

  const { accessToken } = readSessionCookies(request);
  await callBackendLogout(accessToken);

  const response = privateJsonResponse({ success: true }, 200);
  clearSessionCookies(response);
  return response;
}
