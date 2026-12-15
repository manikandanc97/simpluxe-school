import { Suspense } from "react";
import { requireSchoolAdminSession } from "@/lib/auth/server-session";

async function AuthenticatedSchoolAdmin({ children }: { children: React.ReactNode }) {
  await requireSchoolAdminSession();
  return children;
}

export default function SchoolAdminProtectedLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={null}><AuthenticatedSchoolAdmin>{children}</AuthenticatedSchoolAdmin></Suspense>;
}
