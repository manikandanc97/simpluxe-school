"use client";

import { CreditCard } from "lucide-react";
import type { AnalyticsDataResponse } from "../lib/super-admin-api";

interface AnalyticsCollectionsAndStatusProps {
  statusDistribution: AnalyticsDataResponse["summary"]["statusDistribution"];
}

export function AnalyticsCollectionsAndStatus({
  statusDistribution,
}: AnalyticsCollectionsAndStatusProps) {
  const hasSchools = statusDistribution.total > 0;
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
            Monthly collected revenue vs. billed estimates
          </p>
        </div>

        <div className="my-auto flex flex-col items-center justify-center gap-2.5 py-8 text-center">
          <div className="flex size-10 items-center justify-center rounded-full bg-[#f4f7fb] text-[#526a7a]">
            <CreditCard className="size-5" strokeWidth={1.75} />
          </div>
          <div className="space-y-1">
            <p className="text-[14px] font-semibold text-[#102c40]">
              Payment collection tracking unavailable
            </p>
            <p className="max-w-sm text-[13px] text-[#526a7a]">
              Invoicing and payment ledger APIs are not implemented yet. No
              collected revenue data is recorded.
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
