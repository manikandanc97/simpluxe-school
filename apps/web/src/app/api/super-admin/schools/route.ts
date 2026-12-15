import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams.toString();
  const upstreamPath = searchParams
    ? `/super-admin/schools?${searchParams}`
    : "/super-admin/schools";

  return proxyApiFromRequest(request, upstreamPath, {
    method: "GET",
    requireCsrf: false,
  });
}

export async function POST(request: NextRequest) {
  const body = await request.text();
  return proxyApiFromRequest(request, "/super-admin/schools", {
    method: "POST",
    body,
    requireCsrf: true,
  });
}
