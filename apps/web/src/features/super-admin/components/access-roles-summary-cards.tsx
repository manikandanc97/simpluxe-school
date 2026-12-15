import {
  CheckCircle2,
  PauseCircle,
  ShieldCheck,
  UserCog,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";

type SummaryCardTone = "blue" | "green" | "amber" | "slate";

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
  amber: {
    card: "border-[#f2e2c2] bg-[#fffaf0]",
    iconTile: "bg-[#fdecc8] text-[#b45309]",
    value: "text-[#b45309]",
  },
  slate: {
    card: "border-[#dce9f1] bg-[#f2f8fc]",
    iconTile: "bg-[#e2eaf0] text-[#526a7a]",
    value: "text-[#102c40]",
  },
};

interface AccessRolesSummaryCardsProps {
  platformAdminsCount: number;
  schoolAdminsCount: number;
  activeAccountsCount: number;
  suspendedAccountsCount: number;
  totalAccountsCount: number;
}

export function AccessRolesSummaryCards({
  platformAdminsCount,
  schoolAdminsCount,
  activeAccountsCount,
  suspendedAccountsCount,
  totalAccountsCount,
}: AccessRolesSummaryCardsProps) {
  const cards: SummaryCardItem[] = [
    {
      id: "platform-administrators",
      label: "Platform Administrators",
      value: platformAdminsCount,
      subtitle: "Global governance scope",
      icon: ShieldCheck,
      tone: "blue",
    },
    {
      id: "school-administrators",
      label: "School Administrators",
      value: schoolAdminsCount,
      subtitle: "Campus-scoped memberships",
      icon: UserCog,
      tone: "slate",
    },
    {
      id: "active-accounts",
      label: "Active Accounts",
      value: activeAccountsCount,
      subtitle: `Of ${totalAccountsCount} directory accounts`,
      icon: CheckCircle2,
      tone: "green",
    },
    {
      id: "suspended-accounts",
      label: "Suspended Accounts",
      value: suspendedAccountsCount,
      subtitle:
        suspendedAccountsCount === 0
          ? "No suspended memberships"
          : "Access paused across portals",
      icon: PauseCircle,
      tone: suspendedAccountsCount > 0 ? "amber" : "slate",
    },
  ];

  return (
    <section
      aria-label="Access and roles summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        const tone = TONE_STYLES[card.tone];

        return (
          <div
            key={card.id}
            className={cn(
              "rounded-[12px] border p-5 shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]",
              tone.card
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2">
                <p className="text-[13px] font-medium text-[#526a7a]">
                  {card.label}
                </p>
                <p
                  className={cn(
                    "text-[28px] leading-none font-semibold tracking-tight tabular-nums",
                    tone.value
                  )}
                >
                  {card.value}
                </p>
              </div>
              <div
                aria-hidden="true"
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-[10px]",
                  tone.iconTile
                )}
              >
                <Icon className="size-5" strokeWidth={1.85} />
              </div>
            </div>
            <p className="mt-3 text-[12px] text-[#526a7a]">{card.subtitle}</p>
          </div>
        );
      })}
    </section>
  );
}
