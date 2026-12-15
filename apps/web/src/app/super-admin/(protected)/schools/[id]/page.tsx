import { cache, Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SuperAdminSchoolDetails } from "@/features/super-admin/components/super-admin-school-details";
import { SchoolDetailsSkeleton } from "@/features/super-admin/components/super-admin-loading";
import type { SchoolDetailResponse } from "@/features/super-admin/lib/schools-api";
import { fetchBackendForServerComponent } from "@/lib/auth/bff-proxy";
import { requireSuperAdminSession } from "@/lib/auth/server-session";

interface SuperAdminSchoolDetailsPageProps {
  params: Promise<{ id: string }>;
}

const getSchoolDetails = cache(async (id: string) => {
  return fetchBackendForServerComponent<SchoolDetailResponse>(
    `/super-admin/schools/${encodeURIComponent(id)}`,
  );
});

export async function generateMetadata({
  params,
}: SuperAdminSchoolDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const result = await getSchoolDetails(id);

  if (!result.data) {
    return {
      title: "School not found",
    };
  }

  return {
    title: result.data.name,
    description: `View school profile and operational summary for ${result.data.name}.`,
  };
}

async function AuthenticatedSuperAdminSchoolDetails({ id }: { id: string }) {
  await requireSuperAdminSession();
  const result = await getSchoolDetails(id);

  if (!result.data) {
    if (result.status === 404 || result.status === 400) {
      notFound();
    }
    throw new Error(result.error ?? "Unable to load school details");
  }

  return <SuperAdminSchoolDetails school={result.data} />;
}

export default async function SuperAdminSchoolDetailsPage({
  params,
}: SuperAdminSchoolDetailsPageProps) {
  const { id } = await params;

  return (
    <Suspense fallback={<SchoolDetailsSkeleton />}>
      <AuthenticatedSuperAdminSchoolDetails id={id} />
    </Suspense>
  );
}
