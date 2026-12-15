import type { OverviewDataResponse } from "../lib/super-admin-api";

interface SchoolStatusChartProps {
  distribution: OverviewDataResponse["statusDistribution"];
}

export function SchoolStatusChart({ distribution }: SchoolStatusChartProps) {
  const hasSchools = distribution.total > 0;
  const activePercent = hasSchools
    ? Math.round((distribution.active / distribution.total) * 1000) / 10
    : 0;

  return (
    <section
      aria-label="School status distribution"
      className="flex min-h-[280px] flex-col justify-between rounded-[12px] border border-[#e2e9ed] bg-white p-[21px]"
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
          {distribution.total}
        </span>
        <span className="text-[13px] text-[#526a7a]">Total schools</span>
      </div>

      <div
        role="img"
        aria-label={`${distribution.active} active schools, ${distribution.inactive} inactive schools`}
        className={`mt-4 h-3 w-full overflow-hidden rounded-full ${
          hasSchools ? "bg-[#a4b3c0]" : "bg-[#edf1f4]"
        }`}
      >
        {activePercent > 0 && (
          <div
            className="h-full rounded-full bg-[#26966e] transition-all"
            style={{ width: `${activePercent}%` }}
          />
        )}
      </div>

      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between text-[14px]">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="size-[10px] shrink-0 rounded-full bg-[#26966e]"
            />
            <span className="text-[#526a7a]">Active</span>
          </div>
          <span className="font-bold text-[#102c40] tabular-nums">
            {distribution.active}
          </span>
        </div>

        <div className="flex items-center justify-between text-[14px]">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="size-[10px] shrink-0 rounded-full bg-[#a4b3c0]"
            />
            <span className="text-[#526a7a]">Inactive</span>
          </div>
          <span className="font-bold text-[#102c40] tabular-nums">
            {distribution.inactive}
          </span>
        </div>
      </div>
    </section>
  );
}
