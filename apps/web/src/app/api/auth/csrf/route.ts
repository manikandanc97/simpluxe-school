import { NextResponse } from "next/server";
import { privateJsonResponse } from "@/lib/auth/bff-proxy";
import { issueCsrfToken, setCsrfCookie } from "@/lib/auth/csrf";

export async function GET(): Promise<NextResponse> {
  const csrfToken = issueCsrfToken();
  const response = privateJsonResponse({ csrfToken }, 200);
  setCsrfCookie(response, csrfToken);
  return response;
}
