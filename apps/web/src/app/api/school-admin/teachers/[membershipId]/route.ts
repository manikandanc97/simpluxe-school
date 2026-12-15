import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

interface RouteContext {
  params: Promise<{ membershipId: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { membershipId } = await context.params;
  const academicYearId = request.nextUrl.searchParams.get("academicYearId");
  const query = academicYearId
    ? `?academicYearId=${encodeURIComponent(academicYearId)}`
    : "";
  return proxyApiFromRequest(
    request,
    `/school-admin/teachers/${encodeURIComponent(membershipId)}${query}`,
    { method: "GET", requireCsrf: false },
  );
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { membershipId } = await context.params;
  return proxyApiFromRequest(
    request,
    `/school-admin/teachers/${encodeURIComponent(membershipId)}`,
    { method: "PATCH", body: await request.text(), requireCsrf: true },
  );
}
