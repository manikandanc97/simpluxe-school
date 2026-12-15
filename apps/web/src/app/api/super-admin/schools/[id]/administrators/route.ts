import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  return proxyApiFromRequest(
    request,
    `/super-admin/schools/${encodeURIComponent(id)}/administrators`,
    { method: "GET", requireCsrf: false },
  );
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  return proxyApiFromRequest(
    request,
    `/super-admin/schools/${encodeURIComponent(id)}/administrators`,
    { method: "POST", body: await request.text() },
  );
}
