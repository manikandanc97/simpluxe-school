import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

interface RouteContext {
  params: Promise<{ studentId: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { studentId } = await context.params;
  const academicYearId = request.nextUrl.searchParams.get("academicYearId");
  const query = academicYearId
    ? `?academicYearId=${encodeURIComponent(academicYearId)}`
    : "";
  return proxyApiFromRequest(
    request,
    `/school-admin/students/${encodeURIComponent(studentId)}${query}`,
    { method: "GET", requireCsrf: false },
  );
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { studentId } = await context.params;
  return proxyApiFromRequest(
    request,
    `/school-admin/students/${encodeURIComponent(studentId)}`,
    { method: "PATCH", body: await request.text(), requireCsrf: true },
  );
}
