import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

export async function GET(request: NextRequest) {
  const academicYearId = request.nextUrl.searchParams.get("academicYearId");
  const path = academicYearId
    ? `/school-admin/classes?academicYearId=${encodeURIComponent(academicYearId)}`
    : "/school-admin/classes";
  return proxyApiFromRequest(request, path, {
    method: "GET",
    requireCsrf: false,
  });
}

export async function POST(request: NextRequest) {
  return proxyApiFromRequest(request, "/school-admin/classes", {
    method: "POST",
    body: await request.text(),
    requireCsrf: true,
  });
}
