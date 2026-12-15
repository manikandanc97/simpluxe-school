import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BookOpen,
  Building2,
  Calendar,
  CalendarRange,
  CheckSquare,
  CreditCard,
  FileText,
  GraduationCap,
  Layers,
  LayoutDashboard,
  MessageSquare,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";

export type PortalId = "super-admin" | "school-admin" | "teacher" | "parent";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export interface PortalUser {
  name: string;
  email: string;
  role: string;
  initials: string;
}

export interface PortalConfig {
  id: PortalId;
  label: string;
  shortLabel: string;
  description: string;
  basePath: string;
  loginPath: string;
  icon: LucideIcon;
  user: PortalUser;
  navGroups: NavGroup[];
}

export const portalConfigs: Record<PortalId, PortalConfig> = {
  "super-admin": {
    id: "super-admin",
    label: "Super Admin",
    shortLabel: "Platform",
    description: "Multi-school governance, billing, and platform health.",
    basePath: "/super-admin",
    loginPath: "/super-admin/login",
    icon: ShieldCheck,
    user: {
      name: "Aarav Mehta",
      email: "platform@simpluxe.example",
      role: "Platform Owner",
      initials: "AM",
    },
    navGroups: [
      {
        label: "Platform",
        items: [
          { title: "Overview", href: "/super-admin", icon: LayoutDashboard },
          {
            title: "Schools",
            href: "/super-admin#schools",
            icon: Building2,
            badge: "12",
          },
          {
            title: "Subscriptions",
            href: "/super-admin/subscriptions",
            icon: CreditCard,
          },
          {
            title: "Analytics",
            href: "/super-admin#analytics",
            icon: BarChart3,
          },
        ],
      },
      {
        label: "Governance",
        items: [
          {
            title: "Access & Roles",
            href: "/super-admin/access-roles",
            icon: ShieldCheck,
          },
          {
            title: "System Settings",
            href: "/super-admin/settings",
            icon: Settings,
          },
        ],
      },
    ],
  },
  "school-admin": {
    id: "school-admin",
    label: "School Admin",
    shortLabel: "Administration",
    description: "Campus operations, academics, attendance, and management.",
    basePath: "/school-admin",
    loginPath: "/school-admin/login",
    icon: Building2,
    user: {
      name: "Priya Nair",
      email: "principal@simpluxe.example",
      role: "School Principal",
      initials: "PN",
    },
    navGroups: [
      {
        label: "Overview",
        items: [
          { title: "Dashboard", href: "/school-admin", icon: LayoutDashboard },
        ],
      },
      {
        label: "Academics",
        items: [
          {
            title: "Academic Years",
            href: "/school-admin/academic-years",
            icon: CalendarRange,
          },
          {
            title: "Classes & Sections",
            href: "/school-admin/classes",
            icon: Layers,
          },
          {
            title: "Teachers",
            href: "/school-admin/teachers",
            icon: Users,
          },
          {
            title: "Classes & Timetable",
            href: "/school-admin#classes",
            icon: Calendar,
          },
        ],
      },
      {
        label: "Daily Operations",
        items: [
          {
            title: "Students",
            href: "/school-admin#students",
            icon: GraduationCap,
          },
        ],
      },
      {
        label: "Management",
        items: [
          {
            title: "Staff & Teachers",
            href: "/school-admin#staff",
            icon: Users,
          },
          { title: "Reports", href: "/school-admin#reports", icon: FileText },
          {
            title: "School Settings",
            href: "/school-admin#settings",
            icon: Settings,
          },
        ],
      },
    ],
  },
  teacher: {
    id: "teacher",
    label: "Teacher",
    shortLabel: "Faculty",
    description: "Daily classes, attendance, assignments, and grading.",
    basePath: "/teacher",
    loginPath: "/teacher/login",
    icon: BookOpen,
    user: {
      name: "Rohan Verma",
      email: "faculty@simpluxe.example",
      role: "Senior Teacher",
      initials: "RV",
    },
    navGroups: [
      {
        label: "Classroom",
        items: [
          { title: "Overview", href: "/teacher", icon: LayoutDashboard },
          { title: "My Classes", href: "/teacher#classes", icon: BookOpen },
          {
            title: "Attendance",
            href: "/teacher#attendance",
            icon: CheckSquare,
          },
          {
            title: "Assessments",
            href: "/teacher#assessments",
            icon: FileText,
          },
        ],
      },
      {
        label: "Communication",
        items: [
          {
            title: "Parent Messages",
            href: "/teacher#messages",
            icon: MessageSquare,
            badge: "3",
          },
          { title: "Schedule", href: "/teacher#schedule", icon: Calendar },
        ],
      },
    ],
  },
  parent: {
    id: "parent",
    label: "Parent",
    shortLabel: "Family",
    description: "Student progress, attendance updates, and school notices.",
    basePath: "/parent",
    loginPath: "/parent/login",
    icon: Users,
    user: {
      name: "Ananya Kapoor",
      email: "guardian@simpluxe.example",
      role: "Parent",
      initials: "AK",
    },
    navGroups: [
      {
        label: "Student",
        items: [
          { title: "Overview", href: "/parent", icon: LayoutDashboard },
          {
            title: "Attendance",
            href: "/parent#attendance",
            icon: CheckSquare,
          },
          { title: "Timetable", href: "/parent#timetable", icon: Calendar },
          { title: "Report Cards", href: "/parent#reports", icon: FileText },
        ],
      },
      {
        label: "Communication",
        items: [
          {
            title: "School Notices",
            href: "/parent#notices",
            icon: MessageSquare,
          },
        ],
      },
    ],
  },
};

export const portalList: PortalConfig[] = [
  portalConfigs["super-admin"],
  portalConfigs["school-admin"],
  portalConfigs.teacher,
  portalConfigs.parent,
];
