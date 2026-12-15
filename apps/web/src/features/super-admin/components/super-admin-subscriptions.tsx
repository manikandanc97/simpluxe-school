"use client";

import * as React from "react";
import { AlertCircle, IndianRupee, Info } from "lucide-react";
import {
  ANNUAL_PRICE_PER_STUDENT_INR,
  type SubscriptionSchoolItem,
  type SubscriptionsDataResponse,
} from "../lib/super-admin-api";
import { SubscriptionDetailDialog } from "./subscription-detail-dialog";
import { SubscriptionsSummaryCards } from "./subscriptions-summary-cards";
import {
  SubscriptionsTable,
  type AcademicYearFilterValue,
} from "./subscriptions-table";

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

interface SuperAdminSubscriptionsProps {
  data: SubscriptionsDataResponse | null;
  error?: string | null;
}

export function SuperAdminSubscriptions({
  data,
  error = null,
}: SuperAdminSubscriptionsProps) {
  const [academicYearFilter, setAcademicYearFilter] =
    React.useState<AcademicYearFilterValue>("all");
  const [selectedSubscription, setSelectedSubscription] =
    React.useState<SubscriptionSchoolItem | null>(null);

  const items = React.useMemo(() => data?.items ?? [], [data?.items]);

  const yearSubscriptions = React.useMemo(() => {
    if (academicYearFilter === "all") {
      return items;
    }
    return items.filter((item) => item.academicYear === academicYearFilter);
  }, [items, academicYearFilter]);

  const metrics = React.useMemo(() => {
    let estimatedAnnualPlanValueInr = 0;
    let activeSchoolsCount = 0;
    let totalEligibleStudents = 0;

    for (const item of yearSubscriptions) {
      estimatedAnnualPlanValueInr += item.estimatedAnnualPlanInr;
      if (item.schoolStatus === "ACTIVE") {
        activeSchoolsCount += 1;
        totalEligibleStudents += item.studentCount;
      }
    }

    return {
      estimatedAnnualPlanValueInr,
      activeSchoolsCount,
      totalSchoolsCount: yearSubscriptions.length,
      totalEligibleStudents,
    };
  }, [yearSubscriptions]);

  const academicYearLabel =
    academicYearFilter === "all"
      ? "All academic years"
      : `AY ${academicYearFilter}`;

  if (!data) {
    return (
      <div className="space-y-6">
        <div className="space-y-1.5">
          <h1 className="text-[28px] leading-tight font-semibold tracking-tight text-[#102c40] sm:text-[32px]">
            Subscriptions
          </h1>
          <p className="text-[15px] leading-snug text-[#526a7a]">
            Monitor parent-paid annual subscription estimates based on active
            enrollment.
          </p>
        </div>

        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[12px] border border-red-200 bg-red-50 p-4 text-[13px] font-medium text-red-700"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{error ?? "Unable to load subscription estimates."}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-[28px] leading-tight font-semibold tracking-tight text-[#102c40] sm:text-[32px]">
            Subscriptions
          </h1>
          <p className="text-[15px] leading-snug text-[#526a7a]">
            Monitor parent-paid annual subscription estimates based on active
            enrollment.
          </p>
        </div>

        <div
          aria-label="Subscription pricing summary"
          className="flex items-center gap-3 self-start rounded-[12px] border border-[#dce9f1] bg-[#f2f8fc] px-4 py-2.5 shadow-[0px_2px_6px_0px_rgba(15,43,64,0.03)] sm:self-auto"
        >
          <div
            aria-hidden="true"
            className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-[#dceef7] text-[#086b98]"
          >
            <IndianRupee className="size-4" strokeWidth={1.85} />
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.03em] text-[#526a7a] uppercase">
              Parent subscription
            </p>
            <p className="text-[14px] font-semibold text-[#102c40] tabular-nums">
              ₹{data.ratePerStudentInr ?? ANNUAL_PRICE_PER_STUDENT_INR} per
              student / year
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-2.5 rounded-[12px] border border-[#dce9f1] bg-[#f2f8fc] px-4 py-3 text-[13px] text-[#526a7a]">
        <Info
          className="mt-0.5 size-4 shrink-0 text-[#086b98]"
          aria-hidden="true"
        />
        <span>
          Subscription values are estimates from eligible students at ₹
          {data.ratePerStudentInr} per student per year. Parents will pay
          Simpluxe directly when billing is enabled; no amount is treated as
          collected revenue yet.
        </span>
      </div>

      <SubscriptionsSummaryCards
        estimatedAnnualPlanValueInr={metrics.estimatedAnnualPlanValueInr}
        totalEligibleStudents={metrics.totalEligibleStudents}
        activeSchoolsCount={metrics.activeSchoolsCount}
        totalSchoolsCount={metrics.totalSchoolsCount}
        academicYearLabel={academicYearLabel}
      />

      <SubscriptionsTable
        subscriptions={yearSubscriptions}
        academicYears={data.academicYears}
        academicYearFilter={academicYearFilter}
        onAcademicYearChange={setAcademicYearFilter}
        onViewSubscription={setSelectedSubscription}
      />

      <SubscriptionDetailDialog
        subscription={selectedSubscription}
        ratePerStudentInr={data.ratePerStudentInr}
        onClose={() => setSelectedSubscription(null)}
      />
    </div>
  );
}
