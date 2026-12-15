import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

export async function GET(request: NextRequest) {
  return proxyApiFromRequest(request, "/school-admin/parents/students", {
    method: "GET",
    requireCsrf: false,
  });
}
