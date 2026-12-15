import { NextRequest } from "next/server";
import { z } from "zod";
import { callBackendSetupPassword } from "@/lib/auth/backend-auth-client";
import { privateJsonResponse } from "@/lib/auth/bff-proxy";
import { validateCsrfRequest } from "@/lib/auth/csrf";

const schema = z.object({
  accessToken: z.string().min(20),
  password: z.string().min(12),
});

export async function POST(request: NextRequest) {
  const csrf = validateCsrfRequest(request);
  if (!csrf.ok) return privateJsonResponse({ error: csrf.error }, 403);
  const result = schema.safeParse(await request.json().catch(() => null));
  if (!result.success) return privateJsonResponse({ error: "Invalid password setup request" }, 400);
  const upstream = await callBackendSetupPassword(result.data);
  return upstream.success
    ? privateJsonResponse({ success: true }, 200)
    : privateJsonResponse({ error: upstream.status === 429 ? "Too many attempts" : "Invitation is invalid or expired" }, upstream.status === 429 ? 429 : 401);
}
