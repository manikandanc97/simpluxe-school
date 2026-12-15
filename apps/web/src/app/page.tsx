import { Suspense } from "react";
import { redirect } from "next/navigation";
import { PortalLanding } from "@/features/auth/components/portal-landing";
import { getServerSession } from "@/lib/auth/server-session";

async function HomeGate() {
  const session = await getServerSession();
  if (session?.tenant.isSuperAdmin) {
    redirect("/super-admin");
  }

  return <PortalLanding />;
}

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <HomeGate />
    </Suspense>
  );
}
