import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return proxyApiFromRequest(
    request,
    `/school-admin/academic-years/${encodeURIComponent(id)}/current`,
    { method: "POST", body: "{}", requireCsrf: true },
  );
}
