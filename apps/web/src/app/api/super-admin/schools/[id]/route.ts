import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return proxyApiFromRequest(
    request,
    `/super-admin/schools/${encodeURIComponent(id)}`,
    {
      method: "GET",
      requireCsrf: false,
    },
  );
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const body = await request.text();
  return proxyApiFromRequest(
    request,
    `/super-admin/schools/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body,
      requireCsrf: true,
    },
  );
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return proxyApiFromRequest(
    request,
    `/super-admin/schools/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      requireCsrf: true,
    },
  );
}
