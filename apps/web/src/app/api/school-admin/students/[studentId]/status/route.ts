import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

interface RouteContext {
  params: Promise<{ studentId: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { studentId } = await context.params;
  return proxyApiFromRequest(
    request,
    `/school-admin/students/${encodeURIComponent(studentId)}/status`,
    { method: "PATCH", body: await request.text(), requireCsrf: true },
  );
}
