import { Suspense } from "react";
import { redirect } from "next/navigation";
import { PortalLanding } from "@/features/auth/components/portal-landing";
import { getServerSession } from "@/lib/auth/server-session";
import { resolveAuthenticatedDestination } from "@/lib/auth/workspace-routing";

async function HomeGate() {
  const session = await getServerSession();
  if (session) {
    const destination = resolveAuthenticatedDestination(
      session.tenant,
      session.activeRole,
    );
    if (destination) {
      redirect(destination);
    }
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
