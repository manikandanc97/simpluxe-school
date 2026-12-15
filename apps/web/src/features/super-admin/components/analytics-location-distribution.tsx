import { MapPin } from "lucide-react";
import type { AnalyticsLocationItem } from "../lib/super-admin-api";

interface AnalyticsLocationDistributionProps {
  locations: AnalyticsLocationItem[];
  totalSchools: number;
}

export function AnalyticsLocationDistribution({
  locations,
  totalSchools,
}: AnalyticsLocationDistributionProps) {
  const maxSchools = locations.reduce(
    (max, item) => Math.max(max, item.schools),
    1,
  );

  return (
    <section
      aria-label="Location-wise school distribution"
      className="rounded-[12px] border border-[#e2e9ed] bg-white p-[21px] shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-[18px] leading-tight font-bold text-[#102c40]">
            Location-wise school distribution
          </h2>
          <p className="text-[13px] leading-tight text-[#526a7a]">
            {totalSchools} registered{" "}
            {totalSchools === 1 ? "school" : "schools"} across {locations.length}{" "}
            {locations.length === 1 ? "city" : "cities"}
          </p>
        </div>
      </div>

      {locations.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
          {locations.map((item) => {
            const barWidth = Math.round((item.schools / maxSchools) * 100);
            const sharePercent =
              totalSchools > 0
                ? Math.round((item.schools / totalSchools) * 100)
                : 0;

            return (
              <div key={item.city} className="space-y-1.5">
                <div className="flex items-center justify-between gap-3 text-[13px]">
                  <div className="flex min-w-0 items-center gap-2">
                    <MapPin
                      className="size-3.5 shrink-0 text-[#086b98]"
                      aria-hidden="true"
                      strokeWidth={2}
                    />
                    <span className="truncate font-semibold text-[#102c40]">
                      {item.city}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 text-[#526a7a] tabular-nums">
                    <span>{item.students.toLocaleString("en-IN")} students</span>
                    <span className="font-semibold text-[#102c40]">
                      {item.schools} {item.schools === 1 ? "school" : "schools"}{" "}
                      ({sharePercent}%)
                    </span>
                  </div>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-[#edf2f6]">
                  <div
                    className="h-full rounded-full bg-[#086b98] transition-all"
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-5 flex flex-col items-center justify-center gap-2 rounded-[10px] border border-dashed border-[#dce6ed] bg-[#f9fbfc] py-8 text-center">
          <MapPin className="size-5 text-[#526a7a]" strokeWidth={1.75} />
          <p className="text-[13px] font-semibold text-[#102c40]">
            No location data yet
          </p>
          <p className="text-[12px] text-[#526a7a]">
            Register schools to view city-level distribution.
          </p>
        </div>
      )}
    </section>
  );
}
