"use client";

import { CreditCard } from "lucide-react";
import type { AnalyticsDataResponse } from "../lib/super-admin-api";
import { getBillingMetricDisplay } from "../lib/billing-display";

interface AnalyticsCollectionsAndStatusProps {
  statusDistribution: AnalyticsDataResponse["summary"]["statusDistribution"];
  eligibleStudents: number;
}

export function AnalyticsCollectionsAndStatus({
  statusDistribution,
  eligibleStudents,
}: AnalyticsCollectionsAndStatusProps) {
  const hasSchools = statusDistribution.total > 0;
  const collectionsDisplay = getBillingMetricDisplay({
    metric: "collected",
    totalSchools: statusDistribution.total,
    totalEligibleStudents: eligibleStudents,
  });
  const activePercent = hasSchools
    ? (statusDistribution.active / statusDistribution.total) * 100
    : 0;
  const suspendedPercent = hasSchools
    ? (statusDistribution.suspended / statusDistribution.total) * 100
    : 0;
  const archivedPercent = hasSchools
    ? (statusDistribution.archived / statusDistribution.total) * 100
    : 0;

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[714fr_394fr]">
      <section
        aria-label="Payment collections status"
        className="flex min-h-[260px] flex-col justify-between rounded-[12px] border border-[#e2e9ed] bg-white p-[21px] shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]"
      >
        <div className="space-y-1">
          <h2 className="text-[18px] leading-tight font-bold text-[#102c40]">
            Payment collections
          </h2>
          <p className="text-[13px] leading-tight text-[#526a7a]">
            Billing metric availability
          </p>
        </div>

        <div className="my-auto flex items-center gap-3 rounded-[10px] border border-[#edf2f6] bg-[#f9fbfc] px-4 py-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-[9px] bg-[#edf4f8] text-[#526a7a]">
            <CreditCard className="size-[18px]" strokeWidth={1.75} />
          </div>
          <div className="space-y-0.5">
            <p className="text-[20px] leading-none font-semibold text-[#102c40] tabular-nums">
              {collectionsDisplay.value}
            </p>
            <p className="text-[12px] text-[#526a7a]">
              Billing and invoicing are not enabled
            </p>
          </div>
        </div>
      </section>

      <section
        aria-label="School status distribution"
        className="flex min-h-[260px] flex-col justify-between rounded-[12px] border border-[#e2e9ed] bg-white p-[21px] shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]"
      >
        <div className="space-y-1">
          <h2 className="text-[18px] leading-tight font-bold text-[#102c40]">
            School status
          </h2>
          <p className="text-[13px] leading-tight text-[#526a7a]">
            Current distribution
          </p>
        </div>

        <div className="mt-4 flex items-baseline gap-3">
          <span className="text-[40px] leading-none font-bold tracking-tight text-[#102c40] tabular-nums">
            {statusDistribution.total}
          </span>
          <span className="text-[13px] text-[#526a7a]">Total schools</span>
        </div>

        <div
          role="img"
          aria-label={`${statusDistribution.active} active, ${statusDistribution.suspended} suspended, ${statusDistribution.archived} archived`}
          className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-[#edf1f4]"
        >
          {activePercent > 0 && (
            <div
              className="h-full bg-[#26966e] transition-all"
              style={{ width: `${activePercent}%` }}
            />
          )}
          {suspendedPercent > 0 && (
            <div
              className="h-full bg-amber-500 transition-all"
              style={{ width: `${suspendedPercent}%` }}
            />
          )}
          {archivedPercent > 0 && (
            <div
              className="h-full bg-[#94a3b8] transition-all"
              style={{ width: `${archivedPercent}%` }}
            />
          )}
        </div>

        <div className="mt-5 space-y-2.5">
          <div className="flex items-center justify-between text-[14px]">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="size-[10px] shrink-0 rounded-full bg-[#26966e]"
              />
              <span className="text-[#526a7a]">Active</span>
            </div>
            <span className="font-bold text-[#102c40] tabular-nums">
              {statusDistribution.active}
            </span>
          </div>

          <div className="flex items-center justify-between text-[14px]">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="size-[10px] shrink-0 rounded-full bg-amber-500"
              />
              <span className="text-[#526a7a]">Suspended</span>
            </div>
            <span className="font-bold text-[#102c40] tabular-nums">
              {statusDistribution.suspended}
            </span>
          </div>

          <div className="flex items-center justify-between text-[14px]">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="size-[10px] shrink-0 rounded-full bg-[#94a3b8]"
              />
              <span className="text-[#526a7a]">Archived</span>
            </div>
            <span className="font-bold text-[#102c40] tabular-nums">
              {statusDistribution.archived}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
