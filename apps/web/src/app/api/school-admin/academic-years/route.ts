import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

export async function GET(request: NextRequest) {
  return proxyApiFromRequest(request, "/school-admin/academic-years", {
    method: "GET",
    requireCsrf: false,
  });
}

export async function POST(request: NextRequest) {
  return proxyApiFromRequest(request, "/school-admin/academic-years", {
    method: "POST",
    body: await request.text(),
    requireCsrf: true,
  });
}
