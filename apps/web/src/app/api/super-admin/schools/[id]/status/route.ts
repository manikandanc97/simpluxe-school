import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const body = await request.text();
  return proxyApiFromRequest(
    request,
    `/super-admin/schools/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      body,
      requireCsrf: true,
    },
  );
}
