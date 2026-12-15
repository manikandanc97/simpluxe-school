import {
  BookOpen,
  Building2,
  GraduationCap,
  Lock,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";
import {
  ROLE_PERMISSION_DEFINITIONS,
  type RoleCapabilityItem,
} from "../lib/role-definitions";
import type { AccessRoleType } from "../lib/super-admin-api";
import { ROLE_BADGE_MAP } from "./access-roles-badges";

const ROLE_ICON_MAP: Record<AccessRoleType, LucideIcon> = {
  SUPER_ADMIN: ShieldCheck,
  SCHOOL_ADMIN: Building2,
  TEACHER: BookOpen,
  PARENT: GraduationCap,
};

const CAPABILITY_LEVEL_BADGE: Record<
  RoleCapabilityItem["level"],
  { label: string; className: string }
> = {
  full: {
    label: "Full access",
    className: "bg-[#e3f2fa] text-[#086b98]",
  },
  scoped: {
    label: "Scoped",
    className: "bg-[#e8f5ef] text-[#187653]",
  },
  read: {
    label: "Read-only",
    className: "bg-[#edf4f8] text-[#355367]",
  },
  none: {
    label: "Restricted",
    className: "bg-[#edf1f4] text-[#526a7a]",
  },
};

interface RolesPermissionsViewProps {
  roleCounts: Record<AccessRoleType, number>;
}

export function RolesPermissionsView({
  roleCounts,
}: RolesPermissionsViewProps) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-[12px] border border-[#dce9f1] bg-[#f2f8fc] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-[9px] bg-[#dceef7] text-[#086b98]"
          >
            <Lock className="size-[18px]" strokeWidth={1.85} />
          </div>
          <div className="space-y-0.5">
            <h2 className="text-[14px] font-semibold text-[#102c40]">
              Schema-enforced roles &amp; permissions (read-only)
            </h2>
            <p className="text-[13px] text-[#526a7a]">
              Access scopes reflect the platform authorization model (
              <code className="rounded bg-white px-1 py-0.5 text-[11px] text-[#102c40]">
                User.isPlatformSuperAdmin
              </code>{" "}
              and{" "}
              <code className="rounded bg-white px-1 py-0.5 text-[11px] text-[#102c40]">
                SchoolMembership.role
              </code>
              ) enforced by{" "}
              <code className="rounded bg-white px-1 py-0.5 text-[11px] text-[#102c40]">
                TenantGuard
              </code>{" "}
              and{" "}
              <code className="rounded bg-white px-1 py-0.5 text-[11px] text-[#102c40]">
                RolesGuard
              </code>
              .
            </p>
          </div>
        </div>

        <span className="inline-flex h-[26px] shrink-0 items-center self-start rounded-[13px] border border-[#cbdce7] bg-white px-3 text-[11px] font-semibold text-[#526a7a] sm:self-center">
          Read-only policy
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {ROLE_PERMISSION_DEFINITIONS.map((definition) => {
          const Icon = ROLE_ICON_MAP[definition.role];
          const roleBadge = ROLE_BADGE_MAP[definition.role];
          const memberCount = roleCounts[definition.role] ?? 0;

          return (
            <section
              key={definition.role}
              aria-label={`${definition.label} role permissions`}
              className="flex flex-col justify-between rounded-[12px] border border-[#e2e9ed] bg-white p-5 shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      aria-hidden="true"
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-[10px]",
                        definition.role === "SUPER_ADMIN"
                          ? "bg-[#e3f2fa] text-[#086b98]"
                          : "bg-[#f2f6f9] text-[#102c40]"
                      )}
                    >
                      <Icon className="size-5" strokeWidth={1.85} />
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[16px] font-semibold text-[#102c40]">
                          {definition.label}
                        </h3>
                        <span
                          className={cn(
                            "inline-flex h-[22px] items-center rounded-[11px] px-2.5 text-[11px] font-semibold",
                            roleBadge.className
                          )}
                        >
                          {definition.scopeLabel}
                        </span>
                      </div>
                      <p className="text-[12px] font-medium text-[#526a7a]">
                        {definition.schemaSource}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#e2e9ed] bg-[#f9fbfc] px-2.5 py-1 text-[12px] font-medium text-[#102c40] tabular-nums">
                    <Users
                      className="size-3.5 text-[#526a7a]"
                      aria-hidden="true"
                    />
                    <span>
                      {memberCount} {memberCount === 1 ? "account" : "accounts"}
                    </span>
                  </div>
                </div>

                <p className="text-[13px] leading-relaxed text-[#526a7a]">
                  {definition.description}
                </p>

                <div className="rounded-[10px] border border-[#e2e9ed] bg-[#f9fbfc] px-3 py-2 text-[12px] font-medium text-[#355367]">
                  Guard: {definition.guardLabel}
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] font-semibold tracking-[0.04em] text-[#526a7a] uppercase">
                    Access capabilities
                  </p>
                  <ul className="divide-y divide-[#edf1f4] rounded-[10px] border border-[#e2e9ed] bg-white">
                    {definition.capabilities.map((capability) => {
                      const levelStyle =
                        CAPABILITY_LEVEL_BADGE[capability.level];
                      return (
                        <li
                          key={capability.module}
                          className="flex flex-col gap-2 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <p className="text-[13px] font-medium text-[#102c40]">
                              {capability.module}
                            </p>
                            <p className="text-[12px] text-[#526a7a]">
                              {capability.access}
                            </p>
                          </div>
                          <span
                            className={cn(
                              "inline-flex h-[22px] shrink-0 items-center self-start rounded-[11px] px-2.5 text-[11px] font-semibold sm:self-center",
                              levelStyle.className
                            )}
                          >
                            {levelStyle.label}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              <div className="mt-4 border-t border-[#edf1f4] pt-3.5">
                <p className="mb-1.5 text-[11px] font-semibold tracking-[0.04em] text-[#526a7a] uppercase">
                  Isolation &amp; safety controls
                </p>
                <ul className="space-y-1 text-[12px] text-[#526a7a]">
                  {definition.securityNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#086b98]"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
