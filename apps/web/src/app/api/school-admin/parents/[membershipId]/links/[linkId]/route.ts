import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

interface RouteContext {
  params: Promise<{ membershipId: string; linkId: string }>;
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { membershipId, linkId } = await context.params;
  return proxyApiFromRequest(
    request,
    `/school-admin/parents/${encodeURIComponent(membershipId)}/links/${encodeURIComponent(linkId)}`,
    { method: "DELETE", requireCsrf: true },
  );
}
