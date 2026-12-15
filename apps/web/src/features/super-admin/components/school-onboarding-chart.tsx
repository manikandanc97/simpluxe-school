"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { OverviewDataResponse } from "../lib/super-admin-api";

const onboardingChartConfig = {
  schools: {
    label: "New schools",
    color: "#086b98",
  },
} satisfies ChartConfig;

interface SchoolOnboardingChartProps {
  data: OverviewDataResponse["onboardingByMonth"];
  rangeLabel?: string;
}

export function SchoolOnboardingChart({
  data,
  rangeLabel = "Last 6 months",
}: SchoolOnboardingChartProps) {
  const maxSchools = data.reduce(
    (max, item) => (item.schools > max ? item.schools : max),
    0,
  );
  const yMax = Math.max(4, Math.ceil(maxSchools * 1.25));
  return (
    <section
      aria-label="School onboarding chart"
      className="flex min-h-[280px] flex-col justify-between rounded-[12px] border border-[#e2e9ed] bg-white p-[21px]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-[18px] leading-tight font-bold text-[#102c40]">
            School onboarding
          </h2>
          <p className="text-[13px] leading-tight text-[#526a7a]">
            New schools by month
          </p>
        </div>
        <span className="pt-1 text-[12px] whitespace-nowrap text-[#526a7a]">
          {rangeLabel}
        </span>
      </div>

      <div className="mt-4 h-[175px] w-full">
        <ChartContainer
          config={onboardingChartConfig}
          className="aspect-auto h-full w-full"
        >
          <BarChart
            data={data}
            margin={{ top: 8, right: 4, left: -24, bottom: 0 }}
          >
            <CartesianGrid
              vertical={false}
              stroke="#e2e9ed"
              strokeDasharray="0"
            />
            <YAxis
              domain={[0, yMax]}
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#526a7a", fontSize: 11 }}
              width={44}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tickMargin={10}
              tick={{ fill: "#526a7a", fontSize: 12 }}
            />
            <ChartTooltip
              cursor={{ fill: "#f4f7fb" }}
              content={<ChartTooltipContent hideIndicator />}
            />
            <Bar
              dataKey="schools"
              radius={[5, 5, 5, 5]}
              maxBarSize={42}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`${entry.month}-${index}`}
                  fill={entry.isCurrent ? "#086b98" : "#8bc6e3"}
                />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </div>
    </section>
  );
}
