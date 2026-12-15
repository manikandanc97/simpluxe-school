import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

interface RouteContext {
  params: Promise<{ membershipId: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { membershipId } = await context.params;
  return proxyApiFromRequest(
    request,
    `/school-admin/teachers/${encodeURIComponent(membershipId)}/status`,
    { method: "PATCH", body: await request.text(), requireCsrf: true },
  );
}
