import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string; membershipId: string }> },
) {
  const { id, membershipId } = await context.params;
  return proxyApiFromRequest(
    request,
    `/super-admin/schools/${encodeURIComponent(id)}/administrators/${encodeURIComponent(membershipId)}/status`,
    { method: "PATCH", body: await request.text() },
  );
}
