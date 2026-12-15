import { Suspense } from "react";
import { redirect } from "next/navigation";
import { SuperAdminLoginForm } from "@/features/auth/components/super-admin-login-form";
import { getServerSession } from "@/lib/auth/server-session";

async function SuperAdminLoginGate() {
  const session = await getServerSession();
  if (session?.tenant.isSuperAdmin) {
    redirect("/super-admin");
  }

  return <SuperAdminLoginForm />;
}

export default function SuperAdminLoginPage() {
  return (
    <Suspense fallback={null}>
      <SuperAdminLoginGate />
    </Suspense>
  );
}
