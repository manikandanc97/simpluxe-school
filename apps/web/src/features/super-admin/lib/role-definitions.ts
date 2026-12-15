import type { AccessRoleType } from "./super-admin-api";

export interface RoleCapabilityItem {
  module: string;
  access: string;
  level: "full" | "scoped" | "read" | "none";
}

export interface RolePermissionDefinition {
  role: AccessRoleType;
  label: string;
  schemaSource: string;
  scopeLabel: string;
  guardLabel: string;
  description: string;
  capabilities: RoleCapabilityItem[];
  securityNotes: string[];
}

export const ROLE_PERMISSION_DEFINITIONS: RolePermissionDefinition[] = [
  {
    role: "SUPER_ADMIN",
    label: "Super Admin",
    schemaSource: "User.isPlatformSuperAdmin = true",
    scopeLabel: "Platform-wide (all schools)",
    guardLabel: "@SuperAdminOnly() · bypasses tenant role checks",
    description:
      "Highest platform governance role. Manages multi-school onboarding, subscriptions, platform analytics, and global access oversight.",
    capabilities: [
      {
        module: "Schools & Tenant Lifecycle",
        access: "Create, edit, suspend, and archive any school",
        level: "full",
      },
      {
        module: "Subscriptions & Billing",
        access:
          "View and manage annual subscription estimates across all schools",
        level: "full",
      },
      {
        module: "School Administrators",
        access: "Assign, replace, suspend, and reactivate school admins",
        level: "full",
      },
      {
        module: "Platform Analytics & Audit",
        access: "Cross-school metrics and platform governance logs",
        level: "full",
      },
    ],
    securityNotes: [
      "Provisioned exclusively via backend bootstrap CLI (provision-super-admin), never through self-service UI escalation.",
      "Self-suspension is blocked to prevent platform lockout.",
    ],
  },
  {
    role: "SCHOOL_ADMIN",
    label: "School Admin",
    schemaSource: "SchoolMembership.role = SCHOOL_ADMIN",
    scopeLabel: "Single-school tenant isolated",
    guardLabel: "@Roles('SCHOOL_ADMIN') + TenantGuard",
    description:
      "Primary campus administrator scoped strictly to an assigned school via SchoolMembership and x-school-id / :schoolId.",
    capabilities: [
      {
        module: "School Operations",
        access:
          "Manage academic years, classes, and sections for assigned school",
        level: "scoped",
      },
      {
        module: "Students & Enrollments",
        access: "Admissions, student records, promotions, and transfers",
        level: "scoped",
      },
      {
        module: "Staff & Teachers",
        access: "Invite teachers and manage TeacherSectionAssignment",
        level: "scoped",
      },
      {
        module: "Platform Governance",
        access: "No access to other schools, billing, or Super Admin routes",
        level: "none",
      },
    ],
    securityNotes: [
      "TenantGuard enforces active SchoolMembership on the requested schoolId.",
      "Cannot view or mutate records belonging to any other school.",
    ],
  },
  {
    role: "TEACHER",
    label: "Teacher",
    schemaSource: "SchoolMembership.role = TEACHER",
    scopeLabel: "Single-school · section-assigned",
    guardLabel: "@Roles('TEACHER') + TenantGuard",
    description:
      "Faculty member scoped to their assigned school and class sections via TeacherSectionAssignment.",
    capabilities: [
      {
        module: "Assigned Classes & Sections",
        access: "View assigned sections and enrolled student rosters",
        level: "scoped",
      },
      {
        module: "Attendance & Assessments",
        access: "Record daily attendance and grade assigned coursework",
        level: "scoped",
      },
      {
        module: "Parent Communication",
        access: "Message guardians of students in assigned sections",
        level: "scoped",
      },
      {
        module: "School Administration",
        access: "No access to school-wide settings, billing, or user roles",
        level: "none",
      },
    ],
    securityNotes: [
      "Requires an ACTIVE SchoolMembership with role TEACHER.",
      "Section-level access is bounded by TeacherSectionAssignment records.",
    ],
  },
  {
    role: "PARENT",
    label: "Parent",
    schemaSource: "SchoolMembership.role = PARENT",
    scopeLabel: "Single-school · child-linked",
    guardLabel: "@Roles('PARENT') + TenantGuard",
    description:
      "Guardian account scoped to their school and explicitly linked students via ParentStudent.",
    capabilities: [
      {
        module: "Linked Student Profiles",
        access: "View attendance, academic progress, and class schedule",
        level: "read",
      },
      {
        module: "Simpluxe Subscription",
        access:
          "View annual subscription status when parent billing is enabled",
        level: "read",
      },
      {
        module: "Teacher Messaging",
        access: "Communicate with teachers assigned to linked students",
        level: "scoped",
      },
      {
        module: "Other Students & Staff",
        access: "No visibility into unlinked students or administrative tools",
        level: "none",
      },
    ],
    securityNotes: [
      "Requires an ACTIVE SchoolMembership with role PARENT.",
      "Access is strictly limited to students linked in ParentStudent.",
    ],
  },
];
