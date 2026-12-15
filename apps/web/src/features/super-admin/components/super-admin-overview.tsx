import Link from "next/link";
import { AlertCircle, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { OverviewDataResponse } from "../lib/super-admin-api";
import { OverviewMetricCards } from "./overview-metric-cards";
import { RecentSchoolsTable } from "./recent-schools-table";
import { SchoolOnboardingChart } from "./school-onboarding-chart";
import { SchoolStatusChart } from "./school-status-chart";

interface SuperAdminOverviewProps {
  data: OverviewDataResponse | null;
  error?: string | null;
}

export function SuperAdminOverview({
  data,
  error = null,
}: SuperAdminOverviewProps) {
  if (!data) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h1 className="text-[28px] leading-tight font-bold tracking-tight text-[#102c40] sm:text-[32px]">
              Overview
            </h1>
            <p className="text-[15px] leading-snug text-[#526a7a]">
              Manage schools and monitor your platform in one place.
            </p>
          </div>
        </div>

        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[12px] border border-red-200 bg-red-50 p-4 text-[13px] font-medium text-red-700"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{error ?? "Unable to load overview metrics."}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-[28px] leading-tight font-bold tracking-tight text-[#102c40] sm:text-[32px]">
            Overview
          </h1>
          <p className="text-[15px] leading-snug text-[#526a7a]">
            Manage schools and monitor your platform in one place.
          </p>
        </div>

        <Button
          nativeButton={false}
          render={<Link href="/super-admin/schools/new" />}
          className="h-[42px] shrink-0 gap-2 self-start rounded-[8px] bg-[#086b98] px-5 text-[14px] font-bold text-white shadow-none hover:bg-[#075985] sm:self-auto"
        >
          <Plus className="size-4" strokeWidth={2.5} />
          <span>Add school</span>
        </Button>
      </div>

      <OverviewMetricCards metrics={data.metrics} />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[714fr_394fr]">
        <SchoolOnboardingChart data={data.onboardingByMonth} />
        <SchoolStatusChart distribution={data.statusDistribution} />
      </div>

      <RecentSchoolsTable schools={data.recentSchools} />
    </div>
  );
}
