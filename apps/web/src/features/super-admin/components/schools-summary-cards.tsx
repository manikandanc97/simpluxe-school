import {
  Building2,
  CheckCircle2,
  PauseCircle,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";

type SummaryCardTone = "blue" | "green" | "slate";

interface SummaryCardItem {
  id: string;
  label: string;
  value: number;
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
  slate: {
    card: "border-[#dce9f1] bg-[#f2f8fc]",
    iconTile: "bg-[#e2eaf0] text-[#526a7a]",
    value: "text-[#102c40]",
  },
};

interface SchoolsSummaryCardsProps {
  totalSchools: number;
  activeSchools: number;
  inactiveSchools: number;
}

export function SchoolsSummaryCards({
  totalSchools,
  activeSchools,
  inactiveSchools,
}: SchoolsSummaryCardsProps) {
  const cards: SummaryCardItem[] = [
    {
      id: "total-schools",
      label: "Total schools",
      value: totalSchools,
      subtitle: "All registered schools",
      icon: Building2,
      tone: "blue",
    },
    {
      id: "active-schools",
      label: "Active schools",
      value: activeSchools,
      subtitle: "Currently operational",
      icon: CheckCircle2,
      tone: "green",
    },
    {
      id: "inactive-schools",
      label: "Inactive schools",
      value: inactiveSchools,
      subtitle: "Not currently active",
      icon: PauseCircle,
      tone: "slate",
    },
  ];

  return (
    <section
      aria-label="Schools summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-[18px]"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        const tone = TONE_STYLES[card.tone];

        return (
          <div
            key={card.id}
            className={cn(
              "flex h-[126px] flex-col justify-between rounded-[14px] border px-[19px] py-[17px] shadow-[0px_3px_10px_0px_rgba(15,43,64,0.05)]",
              tone.card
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
                  tone.iconTile
                )}
              >
                <Icon className="size-[17px]" strokeWidth={1.85} />
              </div>
            </div>

            <p
              className={cn(
                "text-[30px] leading-none font-semibold tracking-tight tabular-nums",
                tone.value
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
