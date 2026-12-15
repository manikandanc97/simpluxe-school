import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

export async function GET(request: NextRequest) {
  const academicYearId = request.nextUrl.searchParams.get("academicYearId");
  const path = academicYearId
    ? `/teacher/workspace?academicYearId=${encodeURIComponent(academicYearId)}`
    : "/teacher/workspace";
  return proxyApiFromRequest(request, path, {
    method: "GET",
    requireCsrf: false,
  });
}
