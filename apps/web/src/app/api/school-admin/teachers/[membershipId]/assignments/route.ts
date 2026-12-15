import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

interface RouteContext {
  params: Promise<{ membershipId: string }>;
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { membershipId } = await context.params;
  return proxyApiFromRequest(
    request,
    `/school-admin/teachers/${encodeURIComponent(membershipId)}/assignments`,
    { method: "POST", body: await request.text(), requireCsrf: true },
  );
}
