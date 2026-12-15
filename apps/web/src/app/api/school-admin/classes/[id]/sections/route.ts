import { NextRequest } from "next/server";
import { proxyApiFromRequest } from "@/lib/auth/bff-proxy";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return proxyApiFromRequest(
    request,
    `/school-admin/classes/${encodeURIComponent(id)}/sections`,
    { method: "POST", body: await request.text(), requireCsrf: true },
  );
}
