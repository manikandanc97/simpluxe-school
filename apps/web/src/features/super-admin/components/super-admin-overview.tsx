"use client";

import * as React from "react";
import Link from "next/link";
import { AlertCircle, Calendar, Plus, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SchoolsApiError } from "../lib/schools-api";
import {
  OVERVIEW_DATE_RANGE_LABELS,
  fetchOverviewData,
  type OverviewDateRange,
  type OverviewDataResponse,
} from "../lib/super-admin-api";
import { OverviewMetricCards } from "./overview-metric-cards";
import { RecentSchoolsTable } from "./recent-schools-table";
import { SchoolOnboardingChart } from "./school-onboarding-chart";
import { SchoolStatusChart } from "./school-status-chart";

interface SuperAdminOverviewProps {
  data: OverviewDataResponse | null;
  error?: string | null;
}

export function SuperAdminOverview({
  data: initialData,
  error: initialError = null,
}: SuperAdminOverviewProps) {
  const [dateRange, setDateRange] = React.useState<OverviewDateRange>(
    initialData?.range ?? "6m",
  );
  const [data, setData] = React.useState<OverviewDataResponse | null>(
    initialData,
  );
  const [error, setError] = React.useState<string | null>(initialError);
  const [isLoading, setIsLoading] = React.useState(false);
  const hasMountedRef = React.useRef(false);

  const loadOverview = React.useCallback(
    async (range: OverviewDateRange, signal?: AbortSignal) => {
      setError(null);
      setIsLoading(true);
      try {
        const result = await fetchOverviewData(range, signal);
        setData(result);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setError(
          err instanceof SchoolsApiError
            ? err.message
            : "Unable to load overview metrics.",
        );
      } finally {
        if (!signal?.aborted) {
          setIsLoading(false);
        }
      }
    },
    [],
  );

  React.useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const controller = new AbortController();
    void loadOverview(dateRange, controller.signal);
    return () => controller.abort();
  }, [dateRange, loadOverview]);

  const rangeLabel = OVERVIEW_DATE_RANGE_LABELS[dateRange];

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
          className="flex items-center justify-between gap-3 rounded-[12px] border border-red-200 bg-red-50 p-4 text-[13px] font-medium text-red-700"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{error ?? "Unable to load overview metrics."}</span>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void loadOverview(dateRange)}
            className="gap-1.5 border-red-200 bg-white text-red-700 hover:bg-red-50"
          >
            <RotateCcw className="size-3.5" />
            <span>Retry</span>
          </Button>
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

        <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
          <Button
            nativeButton={false}
            render={<Link href="/super-admin/schools/new" />}
            className="h-[40px] shrink-0 gap-2 rounded-[8px] bg-[#086b98] px-5 text-[14px] font-bold text-white shadow-none hover:bg-[#075985]"
          >
            <Plus className="size-4" strokeWidth={2.5} />
            <span>Add school</span>
          </Button>

          <Select
            value={dateRange}
            onValueChange={(value) => {
              if (
                value === "3m" ||
                value === "6m" ||
                value === "12m" ||
                value === "all"
              ) {
                setDateRange(value);
              }
            }}
          >
            <SelectTrigger
              aria-label="Filter overview by month range"
              disabled={isLoading}
              className="h-[40px] w-[175px] gap-2 rounded-[8px] border-[#e2e9ed] bg-white px-3 text-[13px] font-medium text-[#102c40] shadow-none focus-visible:border-[#086b98] focus-visible:ring-[#086b98]/20 data-[size=default]:h-[40px]"
            >
              <Calendar
                className="size-4 shrink-0 text-[#526a7a]"
                aria-hidden="true"
                strokeWidth={1.85}
              />
              <SelectValue>{rangeLabel}</SelectValue>
            </SelectTrigger>
            <SelectContent align="end">
              <SelectItem value="3m">Last 3 months</SelectItem>
              <SelectItem value="6m">Last 6 months</SelectItem>
              <SelectItem value="12m">Last 12 months</SelectItem>
              <SelectItem value="all">All time</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {error ? (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-[12px] border border-red-200 bg-red-50 p-4 text-[13px] font-medium text-red-700"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void loadOverview(dateRange)}
            className="gap-1.5 border-red-200 bg-white text-red-700 hover:bg-red-50"
          >
            <RotateCcw className="size-3.5" />
            <span>Retry</span>
          </Button>
        </div>
      ) : null}

      <OverviewMetricCards metrics={data.metrics} />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[714fr_394fr]">
        <SchoolOnboardingChart
          data={data.onboardingByMonth}
          rangeLabel={rangeLabel}
        />
        <SchoolStatusChart distribution={data.statusDistribution} />
      </div>

      <RecentSchoolsTable schools={data.recentSchools} />
    </div>
  );
}
