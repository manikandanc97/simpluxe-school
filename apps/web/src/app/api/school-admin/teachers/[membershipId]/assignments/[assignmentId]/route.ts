import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

interface RouteContext {
  params: Promise<{ membershipId: string; assignmentId: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { membershipId, assignmentId } = await context.params;
  return proxyApiFromRequest(
    request,
    `/school-admin/teachers/${encodeURIComponent(membershipId)}/assignments/${encodeURIComponent(assignmentId)}`,
    { method: "PATCH", body: await request.text(), requireCsrf: true },
  );
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { membershipId, assignmentId } = await context.params;
  return proxyApiFromRequest(
    request,
    `/school-admin/teachers/${encodeURIComponent(membershipId)}/assignments/${encodeURIComponent(assignmentId)}`,
    { method: "DELETE", requireCsrf: true },
  );
}
