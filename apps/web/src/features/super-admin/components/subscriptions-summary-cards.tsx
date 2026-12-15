import {
  Building2,
  CheckCircle2,
  Clock,
  IndianRupee,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";
import { getBillingMetricDisplay } from "../lib/billing-display";

type SummaryCardTone = "blue" | "green" | "amber" | "slate";

interface SummaryCardItem {
  id: string;
  label: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
  tone: SummaryCardTone;
}

const TONE_STYLES: Record<
  SummaryCardTone,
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
  amber: {
    card: "border-[#f2e2c2] bg-[#fffaf0]",
    iconTile: "bg-[#fdecc8] text-[#b45309]",
    value: "text-[#b45309]",
  },
  slate: {
    card: "border-[#dce9f1] bg-[#f2f8fc]",
    iconTile: "bg-[#e2eaf0] text-[#526a7a]",
    value: "text-[#526a7a]",
  },
};

interface SubscriptionsSummaryCardsProps {
  estimatedAnnualPlanValueInr: number;
  totalEligibleStudents: number;
  activeSchoolsCount: number;
  totalSchoolsCount: number;
  academicYearLabel: string;
}

export function SubscriptionsSummaryCards({
  estimatedAnnualPlanValueInr,
  totalEligibleStudents,
  activeSchoolsCount,
  totalSchoolsCount,
  academicYearLabel,
}: SubscriptionsSummaryCardsProps) {
  const inactiveCount = Math.max(0, totalSchoolsCount - activeSchoolsCount);
  const collectedDisplay = getBillingMetricDisplay({
    metric: "collected",
    totalSchools: totalSchoolsCount,
    totalEligibleStudents,
  });
  const pendingDisplay = getBillingMetricDisplay({
    metric: "pending",
    totalSchools: totalSchoolsCount,
    totalEligibleStudents,
  });

  const cards: SummaryCardItem[] = [
    {
      id: "annual-plan-value",
      label: "Estimated subscriptions",
      value: `₹${estimatedAnnualPlanValueInr.toLocaleString("en-IN")}`,
      subtitle: `${totalEligibleStudents.toLocaleString("en-IN")} eligible students · ${academicYearLabel}`,
      icon: IndianRupee,
      tone: "blue",
    },
    {
      id: "amount-collected",
      label: "Amount collected",
      value: collectedDisplay.value,
      subtitle: collectedDisplay.description,
      icon: CheckCircle2,
      tone: "slate",
    },
    {
      id: "pending-amount",
      label: "Pending balance",
      value: pendingDisplay.value,
      subtitle: pendingDisplay.description,
      icon: Clock,
      tone: "slate",
    },
    {
      id: "active-schools",
      label: "Active schools",
      value: String(activeSchoolsCount),
      subtitle:
        inactiveCount > 0
          ? `${inactiveCount} inactive or archived`
          : `Of ${totalSchoolsCount} total schools`,
      icon: Building2,
      tone: "green",
    },
  ];

  return (
    <section
      aria-label="Subscriptions summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:gap-[18px]"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        const tone = TONE_STYLES[card.tone];

        return (
          <div
            key={card.id}
            className={cn(
              "flex h-[132px] flex-col justify-between rounded-[14px] border px-[19px] py-[17px] shadow-[0px_3px_10px_0px_rgba(15,43,64,0.05)]",
              tone.card,
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-[14px] leading-tight font-semibold text-[#526a7a]">
                {card.label}
              </p>
              <div
                aria-hidden="true"
                className={cn(
                  "flex size-[30px] shrink-0 items-center justify-center rounded-[8px]",
                  tone.iconTile,
                )}
              >
                <Icon className="size-[17px]" strokeWidth={1.85} />
              </div>
            </div>

            <p
              className={cn(
                "text-[26px] leading-none font-semibold tracking-tight tabular-nums sm:text-[28px]",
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
