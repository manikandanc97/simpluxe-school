import {
  BookOpen,
  Building2,
  Shield,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";
import type { OverviewDataResponse } from "../lib/super-admin-api";

type MetricCardTone = "blue" | "green";

interface MetricCardItem {
  id: string;
  label: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
  tone: MetricCardTone;
}

const TONE_STYLES: Record<
  MetricCardTone,
  {
    card: string;
    iconTile: string;
    value: string;
  }
> = {
  blue: {
    card: "border-[#dce9f1] bg-[#f2f8fc]",
    iconTile: "bg-[#dceef7] text-[#086b98]",
    value: "text-[#102c40]",
  },
  green: {
    card: "border-[#d5e9de] bg-[#f2faf6]",
    iconTile: "bg-[#dcefe4] text-[#187653]",
    value: "text-[#187653]",
  },
};

interface OverviewMetricCardsProps {
  metrics: OverviewDataResponse["metrics"];
}

export function OverviewMetricCards({ metrics }: OverviewMetricCardsProps) {
  const formattedStudents = metrics.totalStudents.toLocaleString("en-IN");
  const formattedPlanValue = `₹${metrics.annualPlanValueInr.toLocaleString("en-IN")}`;

  const cards: MetricCardItem[] = [
    {
      id: "total-schools",
      label: "Total schools",
      value: String(metrics.totalSchools),
      subtitle: "Schools on the platform",
      icon: Shield,
      tone: "blue",
    },
    {
      id: "active-schools",
      label: "Active schools",
      value: String(metrics.activeSchools),
      subtitle: "Currently operational",
      icon: Building2,
      tone: "green",
    },
    {
      id: "total-students",
      label: "Total students",
      value: formattedStudents,
      subtitle: "Across all schools",
      icon: BookOpen,
      tone: "blue",
    },
    {
      id: "annual-plan-value",
      label: "Estimated subscriptions",
      value: formattedPlanValue,
      subtitle: `Estimate · ₹${metrics.ratePerStudentInr} / eligible student`,
      icon: Users,
      tone: "blue",
    },
  ];

  return (
    <section
      aria-label="Platform overview metrics"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        const tone = TONE_STYLES[card.tone];

        return (
          <div
            key={card.id}
            className={cn(
              "flex h-[142px] flex-col justify-between rounded-[14px] border p-[17px] shadow-[0px_3px_10px_0px_rgba(15,43,64,0.05)]",
              tone.card,
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="pt-0.5 text-[13px] leading-tight font-bold text-[#526a7a]">
                {card.label}
              </p>
              <div
                aria-hidden="true"
                className={cn(
                  "flex size-[34px] shrink-0 items-center justify-center rounded-[10px]",
                  tone.iconTile,
                )}
              >
                <Icon className="size-[19px]" strokeWidth={1.85} />
              </div>
            </div>

            <p
              className={cn(
                "text-[29px] leading-none font-bold tracking-tight tabular-nums",
                tone.value,
              )}
            >
              {card.value}
            </p>

            <p className="text-[12px] leading-tight text-[#526a7a]">
              {card.subtitle}
            </p>
          </div>
        );
      })}
    </section>
  );
}
