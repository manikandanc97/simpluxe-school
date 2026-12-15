import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return proxyApiFromRequest(
    request,
    `/school-admin/academic-years/${encodeURIComponent(id)}`,
    { method: "PATCH", body: await request.text(), requireCsrf: true },
  );
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return proxyApiFromRequest(
    request,
    `/school-admin/academic-years/${encodeURIComponent(id)}`,
    { method: "DELETE", requireCsrf: true },
  );
}
