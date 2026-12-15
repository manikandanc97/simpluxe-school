"use client";

import * as React from "react";
import { AlertCircle, Calendar, RotateCcw } from "lucide-react";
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
  ANALYTICS_DATE_RANGE_LABELS,
  fetchAnalyticsData,
  type AnalyticsDataResponse,
  type AnalyticsDateRange,
} from "../lib/super-admin-api";
import { AnalyticsCollectionsAndStatus } from "./analytics-collections-and-status";
import { AnalyticsGrowthCharts } from "./analytics-growth-charts";
import { AnalyticsKpiCards } from "./analytics-kpi-cards";
import { AnalyticsLocationDistribution } from "./analytics-location-distribution";

interface SuperAdminAnalyticsProps {
  initialData: AnalyticsDataResponse | null;
  initialError?: string | null;
}

export function SuperAdminAnalytics({
  initialData,
  initialError = null,
}: SuperAdminAnalyticsProps) {
  const [dateRange, setDateRange] = React.useState<AnalyticsDateRange>("6m");
  const [data, setData] = React.useState<AnalyticsDataResponse | null>(
    initialData,
  );
  const [error, setError] = React.useState<string | null>(initialError);
  const hasMountedRef = React.useRef(false);

  const loadAnalytics = React.useCallback(
    async (range: AnalyticsDateRange, signal?: AbortSignal) => {
      setError(null);
      try {
        const result = await fetchAnalyticsData(range, signal);
        setData(result);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setError(
          err instanceof SchoolsApiError
            ? err.message
            : "Unable to load analytics data.",
        );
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
    void loadAnalytics(dateRange, controller.signal);
    return () => controller.abort();
  }, [dateRange, loadAnalytics]);

  const rangeLabel = ANALYTICS_DATE_RANGE_LABELS[dateRange];

  if (!data) {
    return (
      <div className="space-y-6">
        <div className="space-y-1.5">
          <h1 className="text-[28px] leading-tight font-semibold tracking-tight text-[#102c40] sm:text-[32px]">
            Analytics
          </h1>
          <p className="text-[15px] leading-snug text-[#526a7a]">
            Platform growth, student enrollment trends, and school distribution.
          </p>
        </div>

        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-[12px] border border-red-200 bg-red-50 p-4 text-[13px] font-medium text-red-700"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
            <span>{error ?? "Unable to load analytics data."}</span>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void loadAnalytics(dateRange)}
            className="gap-1.5 border-red-200 bg-white text-red-700 hover:bg-red-50"
          >
            <RotateCcw className="size-3.5" />
            <span>Retry</span>
          </Button>
        </div>
      </div>
    );
  }

  const onboardedInRange = data.timeline.reduce(
    (sum, point) => sum + point.onboardedSchools,
    0,
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-[28px] leading-tight font-semibold tracking-tight text-[#102c40] sm:text-[32px]">
            Analytics
          </h1>
          <p className="text-[15px] leading-snug text-[#526a7a]">
            Platform growth, student enrollment trends, and school distribution.
          </p>
        </div>

        <Select
          value={dateRange}
          onValueChange={(value) => {
            if (value === "3m" || value === "6m" || value === "12m") {
              setDateRange(value);
            }
          }}
        >
          <SelectTrigger
            aria-label="Filter analytics by date range"
            className="h-[40px] w-full gap-2 rounded-[8px] border-[#e2e9ed] bg-white px-3 text-[13px] font-medium text-[#102c40] shadow-none focus-visible:border-[#086b98] focus-visible:ring-[#086b98]/20 sm:w-[175px] data-[size=default]:h-[40px]"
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
          </SelectContent>
        </Select>
      </div>

      <AnalyticsKpiCards
        totalSchools={data.summary.totalSchools}
        totalStudents={data.summary.totalStudents}
        activeSchools={data.summary.activeSchools}
        onboardedInRange={onboardedInRange}
        rangeLabel={rangeLabel}
        estimatedAnnualPlanValueInr={data.summary.estimatedAnnualPlanValueInr}
        eligibleStudents={data.summary.eligibleStudents}
        ratePerStudentInr={data.ratePerStudentInr}
      />

      <AnalyticsGrowthCharts data={data.timeline} rangeLabel={rangeLabel} />

      <AnalyticsCollectionsAndStatus
        statusDistribution={data.summary.statusDistribution}
        eligibleStudents={data.summary.eligibleStudents}
      />

      <AnalyticsLocationDistribution
        locations={data.summary.locationDistribution}
        totalSchools={data.summary.totalSchools}
      />
    </div>
  );
}
