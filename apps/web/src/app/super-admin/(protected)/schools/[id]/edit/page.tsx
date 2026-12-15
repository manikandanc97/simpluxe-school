import { cache, Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SuperAdminEditSchool } from "@/features/super-admin/components/super-admin-edit-school";
import { AddSchoolSkeleton } from "@/features/super-admin/components/super-admin-loading";
import type { SchoolDetailResponse } from "@/features/super-admin/lib/schools-api";
import { fetchBackendForServerComponent } from "@/lib/auth/bff-proxy";
import { requireSuperAdminSession } from "@/lib/auth/server-session";

interface SuperAdminEditSchoolPageProps {
  params: Promise<{ id: string }>;
}

const getSchoolForEdit = cache(async (id: string) => {
  return fetchBackendForServerComponent<SchoolDetailResponse>(
    `/super-admin/schools/${encodeURIComponent(id)}`,
  );
});

export async function generateMetadata({
  params,
}: SuperAdminEditSchoolPageProps): Promise<Metadata> {
  const { id } = await params;
  const result = await getSchoolForEdit(id);

  if (!result.data) {
    return {
      title: "School not found",
    };
  }

  return {
    title: `Edit ${result.data.name}`,
    description: `Update profile details for ${result.data.name}.`,
  };
}

async function AuthenticatedSuperAdminEditSchool({ id }: { id: string }) {
  await requireSuperAdminSession();
  const result = await getSchoolForEdit(id);

  if (!result.data) {
    if (result.status === 404 || result.status === 400) {
      notFound();
    }
    throw new Error(result.error ?? "Unable to load school for editing");
  }

  return <SuperAdminEditSchool school={result.data} />;
}

export default async function SuperAdminEditSchoolPage({
  params,
}: SuperAdminEditSchoolPageProps) {
  const { id } = await params;

  return (
    <Suspense fallback={<AddSchoolSkeleton />}>
      <AuthenticatedSuperAdminEditSchool id={id} />
    </Suspense>
  );
}
