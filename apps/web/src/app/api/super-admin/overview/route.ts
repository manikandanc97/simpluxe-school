import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

export async function GET(request: NextRequest) {
  const range = request.nextUrl.searchParams.get("range");
  const upstreamPath = range
    ? `/super-admin/overview?range=${encodeURIComponent(range)}`
    : "/super-admin/overview";

  return proxyApiFromRequest(request, upstreamPath, {
    method: "GET",
    requireCsrf: false,
  });
}
