import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

export async function GET(request: NextRequest) {
  return proxyApiFromRequest(request, "/super-admin/subscriptions", {
    method: "GET",
    requireCsrf: false,
  });
}
