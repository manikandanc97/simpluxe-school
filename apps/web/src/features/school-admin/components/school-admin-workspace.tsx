import {
  BadgeCheck,
  Building2,
  Calendar,
  FileText,
  GraduationCap,
  Settings,
  ShieldCheck,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";

type SummaryCardTone = "blue" | "green";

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
};

interface OperationalModuleItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const OPERATIONAL_MODULES: OperationalModuleItem[] = [
  {
    id: "students",
    title: "Students",
    description: "Admissions, student directory, and enrollment records.",
    icon: GraduationCap,
  },
  {
    id: "staff",
    title: "Staff & Teachers",
    description: "Faculty profiles, assignments, and role permissions.",
    icon: Users,
  },
  {
    id: "classes",
    title: "Classes & Timetable",
    description: "Sections, academic calendar, and daily schedules.",
    icon: Calendar,
  },
  {
    id: "reports",
    title: "Reports",
    description: "Attendance summaries and academic record exports.",
    icon: FileText,
  },
  {
    id: "settings",
    title: "School Settings",
    description: "Campus profile, academic terms, and preferences.",
    icon: Settings,
  },
];

export function SchoolAdminWorkspace({
  user,
  school,
}: {
  user: { name: string; email: string; initials: string };
  school: { name: string; code: string };
}) {
  const summaryCards: SummaryCardItem[] = [
    {
      id: "school-code",
      label: "School code",
      value: school.code,
      subtitle: "Active tenant identifier",
      icon: Building2,
      tone: "blue",
    },
    {
      id: "access-status",
      label: "Access status",
      value: "Active",
      subtitle: "Verified on every request",
      icon: ShieldCheck,
      tone: "green",
    },
    {
      id: "signed-in-admin",
      label: "Administrator",
      value: user.name,
      subtitle: user.email || "School administrator",
      icon: UserCheck,
      tone: "blue",
    },
    {
      id: "platform-access",
      label: "Platform access",
      value: "Free",
      subtitle: "Included for school admins and teachers",
      icon: BadgeCheck,
      tone: "green",
    },
  ];

  const contextRows = [
    { label: "School name", value: school.name },
    { label: "School code", value: school.code },
    { label: "Administrator", value: user.name },
    { label: "Email", value: user.email || "—" },
    { label: "Session scope", value: "School Admin (Tenant-isolated)" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-[28px] leading-tight font-bold tracking-tight text-[#102c40] sm:text-[32px]">
              {school.name}
            </h1>
            <span className="inline-flex items-center rounded-[13px] bg-[#e3f2fa] px-2.5 py-1 text-[12px] leading-none font-bold text-[#086b98]">
              {school.code}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[13px] bg-[#e8f5ef] px-2.5 py-1 text-[12px] leading-none font-bold text-[#20744c]">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[#26966e]"
              />
              <span>Active</span>
            </span>
          </div>
          <p className="text-[15px] leading-snug text-[#526a7a]">
            Secure School Admin workspace for managing {school.name}.
          </p>
        </div>
      </div>

      <section
        aria-label="School workspace summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {summaryCards.map((card) => {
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
                  "truncate text-[24px] leading-tight font-bold tracking-tight sm:text-[26px]",
                  tone.value,
                )}
              >
                {card.value}
              </p>

              <p className="truncate text-[12px] leading-tight text-[#526a7a]">
                {card.subtitle}
              </p>
            </div>
          );
        })}
      </section>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1.45fr]">
        <section
          aria-label="School context"
          className="flex flex-col rounded-[12px] border border-[#e2e9ed] bg-white"
        >
          <div className="flex items-start gap-3 border-b border-[#e2e9ed] px-[21px] py-[18px]">
            <div
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#eaf4f9] text-[#086b98]"
            >
              <Building2 className="size-[19px]" strokeWidth={1.85} />
            </div>
            <div className="space-y-0.5">
              <h2 className="text-[18px] leading-tight font-bold text-[#102c40]">
                School context
              </h2>
              <p className="text-[13px] leading-tight text-[#526a7a]">
                Your session is scoped to this school.
              </p>
            </div>
          </div>

          <dl className="divide-y divide-[#e2e9ed] px-[21px]">
            {contextRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 py-3.5 text-[13px]"
              >
                <dt className="shrink-0 font-medium text-[#526a7a]">
                  {row.label}
                </dt>
                <dd className="truncate text-right font-semibold text-[#102c40]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          aria-label="Operational modules"
          className="flex flex-col rounded-[12px] border border-[#e2e9ed] bg-white"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e9ed] px-[21px] py-[18px]">
            <div className="space-y-0.5">
              <h2 className="text-[18px] leading-tight font-bold text-[#102c40]">
                Operational modules
              </h2>
              <p className="text-[13px] leading-tight text-[#526a7a]">
                Additional school workflows will be enabled in upcoming phases.
              </p>
            </div>
            <span className="inline-flex items-center rounded-[13px] bg-[#e3f2fa] px-2.5 py-1 text-[11px] leading-none font-bold text-[#086b98]">
              Roadmap
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 p-[21px] sm:grid-cols-2">
            {OPERATIONAL_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.id}
                  id={mod.id}
                  className="flex items-start gap-3 rounded-[10px] border border-[#e2e9ed] bg-[#f9fbfd] p-3.5 transition-colors hover:border-[#cfe0ea] hover:bg-[#f2f8fc]/60"
                >
                  <div
                    aria-hidden="true"
                    className="flex size-9 shrink-0 items-center justify-center rounded-[9px] bg-[#eaf4f9] text-[#086b98]"
                  >
                    <Icon className="size-[18px]" strokeWidth={1.85} />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="truncate text-[13px] font-bold text-[#102c40]">
                        {mod.title}
                      </h3>
                      <span className="shrink-0 rounded-[10px] bg-[#edf1f4] px-2 py-0.5 text-[10px] font-bold text-[#526a7a]">
                        Planned
                      </span>
                    </div>
                    <p className="text-[12px] leading-snug text-[#526a7a]">
                      {mod.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
