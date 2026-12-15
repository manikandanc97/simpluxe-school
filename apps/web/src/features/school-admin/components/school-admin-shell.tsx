"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import {
  Calendar,
  CalendarRange,
  FileText,
  GraduationCap,
  Layers,
  LayoutDashboard,
  LogOut,
  Settings,
  UserRoundCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import type { DashboardUserDisplay } from "@/components/layout/dashboard-shell";

interface SchoolAdminNavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

interface SchoolAdminNavGroup {
  label: string;
  items: SchoolAdminNavItem[];
}

const SCHOOL_ADMIN_NAV_GROUPS: SchoolAdminNavGroup[] = [
  {
    label: "OVERVIEW",
    items: [
      { title: "Dashboard", href: "/school-admin", icon: LayoutDashboard },
    ],
  },
  {
    label: "ACADEMICS",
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
        title: "Classes & Timetable",
        href: "/school-admin#classes",
        icon: Calendar,
      },
    ],
  },
  {
    label: "DAILY OPERATIONS",
    items: [
      {
        title: "Students",
        href: "/school-admin/students",
        icon: GraduationCap,
      },
    ],
  },
  {
    label: "MANAGEMENT",
    items: [
      { title: "Teachers", href: "/school-admin/teachers", icon: Users },
      {
        title: "Parents",
        href: "/school-admin/parents",
        icon: UserRoundCheck,
      },
      { title: "Reports", href: "/school-admin#reports", icon: FileText },
      {
        title: "School Settings",
        href: "/school-admin#settings",
        icon: Settings,
      },
    ],
  },
];

const SIDEBAR_STYLE = { "--sidebar-width": "248px" } as React.CSSProperties;

function isNavItemActive(pathname: string, href: string): boolean {
  if (href.includes("#")) {
    return false;
  }
  if (href === "/school-admin") {
    return pathname === "/school-admin";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

const SchoolAdminSidebarNav = React.memo(function SchoolAdminSidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarContent className="gap-0 bg-white px-4 pt-6">
      {SCHOOL_ADMIN_NAV_GROUPS.map((group, groupIndex) => (
        <SidebarGroup
          key={group.label}
          className={cn("p-0", groupIndex > 0 ? "mt-7" : "")}
        >
          <SidebarGroupLabel className="mb-2.5 h-auto px-2 text-[11px] font-bold tracking-[0.04em] text-[#526a7a] uppercase">
            {group.label}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = isNavItemActive(pathname, item.href);

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      isActive={isActive}
                      tooltip={item.title}
                      render={<Link href={item.href} />}
                      className={cn(
                        "h-[42px] gap-3 rounded-[8px] px-3 text-[14px] transition-colors",
                        isActive
                          ? "bg-[#e3f2fa] font-bold text-[#086b98] hover:bg-[#e3f2fa] hover:text-[#086b98]"
                          : "font-normal text-[#102c40] hover:bg-[#f4f7fb] hover:text-[#102c40]",
                      )}
                    >
                      <Icon
                        className={cn(
                          "size-[19px] shrink-0",
                          isActive ? "text-[#086b98]" : "text-[#526a7a]",
                        )}
                        strokeWidth={1.85}
                      />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ))}
    </SidebarContent>
  );
});

interface AccountMenuProps {
  userDisplay: DashboardUserDisplay;
  schoolName: string;
  isSigningOut: boolean;
  onSignOut: () => void;
}

const SchoolAdminSidebarAccountMenu = React.memo(
  function SchoolAdminSidebarAccountMenu({
    userDisplay,
    isSigningOut,
    onSignOut,
  }: AccountMenuProps) {
    return (
      <SidebarFooter className="gap-0 bg-white p-0">
        <div className="mx-5 h-px bg-[#e2e9ed]" />
        <div className="p-3">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  aria-label="Account menu"
                  className="flex h-auto w-full items-center justify-start gap-3 rounded-[8px] px-3 py-2.5 text-left transition-colors hover:bg-[#f4f7fb] focus-visible:ring-2 focus-visible:ring-[#086b98]/40"
                />
              }
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#eaf4f9] text-[13px] font-bold text-[#086b98]">
                {userDisplay.initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] leading-tight font-bold text-[#102c40]">
                  {userDisplay.name}
                </p>
                <p className="truncate text-[11px] leading-tight text-[#526a7a]">
                  {userDisplay.role}
                </p>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="start" className="w-56">
              <DropdownMenuGroup>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-0.5">
                    <p className="text-sm font-semibold text-[#102c40]">
                      {userDisplay.name}
                    </p>
                    <p className="truncate text-xs text-[#526a7a]">
                      {userDisplay.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  disabled={isSigningOut}
                  onClick={onSignOut}
                >
                  <LogOut className="size-4" />
                  <span>{isSigningOut ? "Signing out..." : "Sign out"}</span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </SidebarFooter>
    );
  },
);

const SchoolAdminHeaderAccountMenu = React.memo(
  function SchoolAdminHeaderAccountMenu({
    userDisplay,
    schoolName,
    isSigningOut,
    onSignOut,
  }: AccountMenuProps) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              type="button"
              variant="ghost"
              aria-label="School account menu"
              className="flex h-auto flex-col items-end gap-0 rounded-[8px] px-2.5 py-1.5 text-right transition-colors hover:bg-[#f4f7fb] focus-visible:ring-2 focus-visible:ring-[#086b98]/40"
            />
          }
        >
          <span className="text-[14px] leading-tight font-bold text-[#102c40]">
            {userDisplay.name}
          </span>
          <span className="text-[12px] leading-tight text-[#526a7a]">
            {schoolName}
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-0.5">
                <p className="text-sm font-semibold text-[#102c40]">
                  {userDisplay.name}
                </p>
                <p className="truncate text-xs text-[#526a7a]">
                  {userDisplay.email}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              disabled={isSigningOut}
              onClick={onSignOut}
            >
              <LogOut className="size-4" />
              <span>{isSigningOut ? "Signing out..." : "Sign out"}</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
);

interface SchoolAdminShellProps {
  userDisplay: DashboardUserDisplay;
  schoolName: string;
  logoutRedirectTo: string;
  children: React.ReactNode;
}

export function SchoolAdminShell({
  userDisplay,
  schoolName,
  logoutRedirectTo,
  children,
}: SchoolAdminShellProps) {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = React.useState(false);
  const [signOutDialogOpen, setSignOutDialogOpen] = React.useState(false);

  const handleSignOut = React.useCallback(async () => {
    if (!logoutRedirectTo || isSigningOut) {
      return;
    }

    setIsSigningOut(true);
    try {
      const csrfRes = await fetch("/api/auth/csrf", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });
      const csrfPayload = (await csrfRes.json().catch(() => null)) as {
        csrfToken?: string;
      } | null;

      const logoutRes = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
        headers: csrfPayload?.csrfToken
          ? { "x-csrf-token": csrfPayload.csrfToken }
          : undefined,
      });

      if (!logoutRes.ok) {
        throw new Error("Your session could not be ended. Please try again.");
      }

      router.replace(logoutRedirectTo);
      router.refresh();
      return { toast: { title: "Signed out successfully" } };
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("Your session could not be ended. Please try again.");
    } finally {
      setIsSigningOut(false);
    }
  }, [isSigningOut, logoutRedirectTo, router]);

  const handleSignOutClick = React.useCallback(() => {
    setSignOutDialogOpen(true);
  }, []);

  return (
    <SidebarProvider style={SIDEBAR_STYLE}>
      <Sidebar
        collapsible="offcanvas"
        className="border-r border-[#e2e9ed] bg-white"
      >
        <SidebarHeader className="gap-0 bg-white p-0">
          <Link
            href="/school-admin"
            className="flex h-[84px] items-center gap-3 px-6 outline-none focus-visible:ring-2 focus-visible:ring-[#086b98]/40"
          >
            <div
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#086b98] text-[21px] leading-none font-bold text-white"
            >
              S
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[20px] leading-tight font-bold tracking-tight text-[#102c40]">
                Simpluxe
              </span>
              <span className="text-[10px] leading-tight font-bold tracking-[0.04em] text-[#086b98] uppercase">
                SCHOOL
              </span>
            </div>
          </Link>
          <div className="mx-5 h-px bg-[#e2e9ed]" />
        </SidebarHeader>

        <SchoolAdminSidebarNav />

        <SchoolAdminSidebarAccountMenu
          userDisplay={userDisplay}
          schoolName={schoolName}
          isSigningOut={isSigningOut}
          onSignOut={handleSignOutClick}
        />
      </Sidebar>

      <SidebarInset className="min-h-screen bg-[#f4f7fb]">
        <header className="sticky top-0 z-20 flex h-[76px] shrink-0 items-center justify-between border-b border-[#e2e9ed] bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <SidebarTrigger className="text-[#526a7a] lg:hidden" />
            <nav
              aria-label="Breadcrumb"
              className="flex min-w-0 items-center gap-2.5 text-[14px]"
            >
              <span className="shrink-0 text-[#526a7a]">School Admin</span>
              <span aria-hidden="true" className="text-[#526a7a]">
                /
              </span>
              <span className="truncate font-bold text-[#102c40]">
                {schoolName}
              </span>
            </nav>
          </div>

          <SchoolAdminHeaderAccountMenu
            userDisplay={userDisplay}
            schoolName={schoolName}
            isSigningOut={isSigningOut}
            onSignOut={handleSignOutClick}
          />
        </header>

        <main className="flex-1 bg-[#f4f7fb]">
          <div className="mx-auto w-full max-w-[1192px] px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
            {children}
          </div>
        </main>
      </SidebarInset>

      <ConfirmationDialog
        open={signOutDialogOpen}
        onOpenChange={setSignOutDialogOpen}
        title="Sign out of Simpluxe?"
        description="You will need to sign in again to access this school workspace."
        confirmLabel="Sign out"
        loadingLabel="Signing out..."
        variant="brand"
        onConfirm={handleSignOut}
        errorToastTitle="Sign out failed"
      />
    </SidebarProvider>
  );
}
