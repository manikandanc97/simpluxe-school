"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { AnalyticsMonthlyPoint } from "../lib/super-admin-api";

const enrollmentChartConfig = {
  newStudents: {
    label: "New students",
    color: "#086b98",
  },
} satisfies ChartConfig;

const onboardingChartConfig = {
  onboardedSchools: {
    label: "New schools",
    color: "#086b98",
  },
} satisfies ChartConfig;

interface AnalyticsGrowthChartsProps {
  data: AnalyticsMonthlyPoint[];
  rangeLabel: string;
}

export function AnalyticsGrowthCharts({
  data,
  rangeLabel,
}: AnalyticsGrowthChartsProps) {
  const totalStudentsInPeriod = data.reduce(
    (sum, item) => sum + item.newStudents,
    0,
  );
  const totalSchoolsInPeriod = data.reduce(
    (sum, item) => sum + item.onboardedSchools,
    0,
  );

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <section
        aria-label="New students by month chart"
        className="flex min-h-[300px] flex-col justify-between rounded-[12px] border border-[#e2e9ed] bg-white p-[21px] shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-[18px] leading-tight font-bold text-[#102c40]">
              Student registrations
            </h2>
            <p className="text-[13px] leading-tight text-[#526a7a]">
              {totalStudentsInPeriod.toLocaleString("en-IN")} added in period
            </p>
          </div>
          <span className="pt-1 text-[12px] whitespace-nowrap text-[#526a7a]">
            {rangeLabel}
          </span>
        </div>

        <div className="mt-4 h-[195px] w-full">
          <ChartContainer
            config={enrollmentChartConfig}
            className="aspect-auto h-full w-full"
          >
            <LineChart
              data={data}
              margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
            >
              <CartesianGrid
                vertical={false}
                stroke="#e2e9ed"
                strokeDasharray="0"
              />
              <YAxis
                allowDecimals={false}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#526a7a", fontSize: 11 }}
                width={48}
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tickMargin={10}
                tick={{ fill: "#526a7a", fontSize: 12 }}
              />
              <ChartTooltip
                cursor={{ stroke: "#cbd7df" }}
                content={<ChartTooltipContent hideIndicator />}
              />
              <Line
                type="monotone"
                dataKey="newStudents"
                stroke="#086b98"
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: "#086b98" }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ChartContainer>
        </div>
      </section>

      <section
        aria-label="Schools onboarded by month chart"
        className="flex min-h-[300px] flex-col justify-between rounded-[12px] border border-[#e2e9ed] bg-white p-[21px] shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-[18px] leading-tight font-bold text-[#102c40]">
              School onboarding
            </h2>
            <p className="text-[13px] leading-tight text-[#526a7a]">
              {totalSchoolsInPeriod} new{" "}
              {totalSchoolsInPeriod === 1 ? "school" : "schools"} in period
            </p>
          </div>
          <span className="pt-1 text-[12px] whitespace-nowrap text-[#526a7a]">
            {rangeLabel}
          </span>
        </div>

        <div className="mt-4 h-[195px] w-full">
          <ChartContainer
            config={onboardingChartConfig}
            className="aspect-auto h-full w-full"
          >
            <BarChart
              data={data}
              margin={{ top: 10, right: 4, left: -24, bottom: 0 }}
            >
              <CartesianGrid
                vertical={false}
                stroke="#e2e9ed"
                strokeDasharray="0"
              />
              <YAxis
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
                dataKey="onboardedSchools"
                radius={[5, 5, 5, 5]}
                maxBarSize={36}
              >
                {data.map((entry, idx) => (
                  <Cell
                    key={entry.month}
                    fill={idx === data.length - 1 ? "#086b98" : "#8bc6e3"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
        </div>
      </section>
    </div>
  );
}
