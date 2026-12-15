import type { BackendAuthSessionPayload } from "./backend-auth-client";
import { isWorkspaceRole, type WorkspaceRole } from "./session-cookies";

export const ROLE_PORTAL_PATH: Record<WorkspaceRole, string> = {
  SCHOOL_ADMIN: "/school-admin",
  TEACHER: "/teacher",
  PARENT: "/parent",
};

export interface WorkspaceOption {
  membershipId: string;
  schoolId: string;
  schoolName: string;
  schoolCode: string;
  role: WorkspaceRole;
}

export function extractWorkspaceOptions(
  tenant: BackendAuthSessionPayload["tenant"],
): WorkspaceOption[] {
  const options: WorkspaceOption[] = [];
  for (const item of tenant.memberships) {
    if (
      typeof item.schoolId === "string" &&
      isWorkspaceRole(item.role) &&
      (item.status === undefined || item.status === "ACTIVE")
    ) {
      options.push({
        membershipId:
          typeof item.membershipId === "string"
            ? item.membershipId
            : `${item.schoolId}:${item.role}`,
        schoolId: item.schoolId,
        schoolName:
          typeof item.schoolName === "string" ? item.schoolName : "School",
        schoolCode: typeof item.schoolCode === "string" ? item.schoolCode : "",
        role: item.role,
      });
    }
  }
  return options;
}

export function resolveAuthenticatedDestination(
  tenant: BackendAuthSessionPayload["tenant"],
  preferredRole?: WorkspaceRole | null,
): string | null {
  if (tenant.isSuperAdmin) {
    return "/super-admin";
  }

  const options = extractWorkspaceOptions(tenant);
  if (options.length === 0) {
    return null;
  }

  if (options.length === 1) {
    return ROLE_PORTAL_PATH[options[0].role];
  }

  if (
    tenant.activeSchoolId &&
    preferredRole &&
    tenant.activeRoles.includes(preferredRole)
  ) {
    return ROLE_PORTAL_PATH[preferredRole];
  }

  return "/select-workspace";
}
