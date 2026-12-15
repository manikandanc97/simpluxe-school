import { Suspense } from "react";
import type { Metadata } from "next";
import { SuperAdminAddSchool } from "@/features/super-admin/components/super-admin-add-school";
import { AddSchoolSkeleton } from "@/features/super-admin/components/super-admin-loading";
import { requireSuperAdminSession } from "@/lib/auth/server-session";

export const metadata: Metadata = {
  title: "Add school",
  description: "Register a new school on the Simpluxe platform.",
};

async function AuthenticatedSuperAdminAddSchool() {
  await requireSuperAdminSession();
  return <SuperAdminAddSchool />;
}

export default function SuperAdminAddSchoolPage() {
  return (
    <Suspense fallback={<AddSchoolSkeleton />}>
      <AuthenticatedSuperAdminAddSchool />
    </Suspense>
  );
}
