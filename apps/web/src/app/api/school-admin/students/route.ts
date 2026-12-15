import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.toString();
  const path = search
    ? `/school-admin/students?${search}`
    : "/school-admin/students";
  return proxyApiFromRequest(request, path, {
    method: "GET",
    requireCsrf: false,
  });
}

export async function POST(request: NextRequest) {
  return proxyApiFromRequest(request, "/school-admin/students", {
    method: "POST",
    body: await request.text(),
    requireCsrf: true,
  });
}
