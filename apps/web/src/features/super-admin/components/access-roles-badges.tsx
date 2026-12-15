import type {
  AccessAccountStatus,
  AccessRoleType,
} from "../lib/super-admin-api";

export const ROLE_BADGE_MAP: Record<
  AccessRoleType,
  { label: string; className: string }
> = {
  SUPER_ADMIN: {
    label: "Super Admin",
    className: "bg-[#e3f2fa] text-[#086b98]",
  },
  SCHOOL_ADMIN: {
    label: "School Admin",
    className: "bg-[#edf4f8] text-[#102c40]",
  },
  TEACHER: {
    label: "Teacher",
    className: "bg-[#f2f6f9] text-[#355367]",
  },
  PARENT: {
    label: "Parent",
    className: "bg-[#f6f9fb] text-[#526a7a] border border-[#e2e9ed]",
  },
};

export const ACCOUNT_STATUS_BADGE_MAP: Record<
  AccessAccountStatus,
  { label: string; className: string }
> = {
  ACTIVE: {
    label: "Active",
    className: "bg-[#e8f5ef] text-[#187653]",
  },
  INVITED: {
    label: "Invited",
    className: "bg-amber-50 text-amber-700",
  },
  SUSPENDED: {
    label: "Suspended",
    className: "bg-[#edf1f4] text-[#526a7a]",
  },
};

export function getUserInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase() || "U";
}
