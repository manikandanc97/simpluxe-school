import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.toString();
  const path = search
    ? `/school-admin/teachers?${search}`
    : "/school-admin/teachers";
  return proxyApiFromRequest(request, path, {
    method: "GET",
    requireCsrf: false,
  });
}

export async function POST(request: NextRequest) {
  return proxyApiFromRequest(request, "/school-admin/teachers", {
    method: "POST",
    body: await request.text(),
    requireCsrf: true,
  });
}
