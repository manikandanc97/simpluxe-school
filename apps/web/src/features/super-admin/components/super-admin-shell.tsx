"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  Building2,
  Lock,
  LogOut,
  Mail,
  Shield,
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

interface SuperAdminNavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

interface SuperAdminNavGroup {
  label: string;
  items: SuperAdminNavItem[];
}

const SUPER_ADMIN_NAV_GROUPS: SuperAdminNavGroup[] = [
  {
    label: "WORKSPACE",
    items: [
      { title: "Overview", href: "/super-admin", icon: Shield },
      { title: "Schools", href: "/super-admin/schools", icon: Building2 },
      {
        title: "Subscriptions",
        href: "/super-admin/subscriptions",
        icon: BookOpen,
      },
      { title: "Analytics", href: "/super-admin/analytics", icon: Users },
    ],
  },
  {
    label: "GOVERNANCE",
    items: [
      { title: "Access & Roles", href: "/super-admin/access-roles", icon: Mail },
      { title: "System Settings", href: "/super-admin/settings", icon: Lock },
    ],
  },
];

const SIDEBAR_STYLE = { "--sidebar-width": "248px" } as React.CSSProperties;

interface SuperAdminBreadcrumbItem {
  label: string;
  href?: string;
}

type NavGuardHandler = (href: string) => void;

interface SuperAdminNavGuardContextValue {
  registerGuard: (handler: NavGuardHandler | null) => void;
  handleLinkClick: (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => void;
}

const SuperAdminNavGuardContext =
  React.createContext<SuperAdminNavGuardContextValue | null>(null);

export function useSuperAdminNavGuard(handler: NavGuardHandler | null) {
  const ctx = React.useContext(SuperAdminNavGuardContext);
  React.useEffect(() => {
    if (!ctx) {
      return;
    }
    ctx.registerGuard(handler);
    return () => {
      ctx.registerGuard(null);
    };
  }, [ctx, handler]);
}

function isNavItemActive(pathname: string, href: string): boolean {
  if (href.includes("#")) {
    return false;
  }
  const itemPath = href.split("#")[0];
  if (itemPath === "/super-admin") {
    return pathname === itemPath;
  }
  return pathname === itemPath || pathname.startsWith(`${itemPath}/`);
}

function resolveBreadcrumbsForPath(
  pathname: string
): SuperAdminBreadcrumbItem[] {
  if (
    pathname === "/super-admin/schools/new" ||
    pathname.startsWith("/super-admin/schools/new/")
  ) {
    return [
      { label: "Schools", href: "/super-admin/schools" },
      { label: "Add school" },
    ];
  }
  const editMatch = pathname.match(/^\/super-admin\/schools\/([^/]+)\/edit\/?$/);
  if (editMatch) {
    const schoolId = editMatch[1];
    return [
      { label: "Schools", href: "/super-admin/schools" },
      { label: "School details", href: `/super-admin/schools/${schoolId}` },
      { label: "Edit school" },
    ];
  }
  if (pathname.startsWith("/super-admin/schools/")) {
    return [
      { label: "Schools", href: "/super-admin/schools" },
      { label: "School details" },
    ];
  }
  if (pathname === "/super-admin/schools") {
    return [{ label: "Schools" }];
  }
  if (
    pathname === "/super-admin/subscriptions" ||
    pathname.startsWith("/super-admin/subscriptions/")
  ) {
    return [{ label: "Subscriptions" }];
  }
  if (
    pathname === "/super-admin/analytics" ||
    pathname.startsWith("/super-admin/analytics/")
  ) {
    return [{ label: "Analytics" }];
  }
  if (
    pathname === "/super-admin/access-roles" ||
    pathname.startsWith("/super-admin/access-roles/")
  ) {
    return [{ label: "Access & Roles" }];
  }
  if (
    pathname === "/super-admin/settings" ||
    pathname.startsWith("/super-admin/settings/")
  ) {
    return [{ label: "System Settings" }];
  }
  return [{ label: "Overview" }];
}

const SuperAdminSidebarNav = React.memo(function SuperAdminSidebarNav() {
  const pathname = usePathname();
  const navGuard = React.useContext(SuperAdminNavGuardContext);

  return (
    <SidebarContent className="gap-0 bg-white px-4 pt-6">
      {SUPER_ADMIN_NAV_GROUPS.map((group, groupIndex) => (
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
                      render={
                        <Link
                          href={item.href}
                          onClick={(event) =>
                            navGuard?.handleLinkClick(event, item.href)
                          }
                        />
                      }
                      className={cn(
                        "h-[42px] gap-3 rounded-[8px] px-3 text-[14px] transition-colors",
                        isActive
                          ? "bg-[#e3f2fa] font-bold text-[#086b98] hover:bg-[#e3f2fa] hover:text-[#086b98]"
                          : "font-normal text-[#102c40] hover:bg-[#f4f7fb] hover:text-[#102c40]"
                      )}
                    >
                      <Icon
                        className={cn(
                          "size-[19px] shrink-0",
                          isActive ? "text-[#086b98]" : "text-[#526a7a]"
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

const SuperAdminBreadcrumbs = React.memo(function SuperAdminBreadcrumbs() {
  const pathname = usePathname();
  const navGuard = React.useContext(SuperAdminNavGuardContext);
  const resolvedBreadcrumbs = React.useMemo(
    () => resolveBreadcrumbsForPath(pathname),
    [pathname]
  );

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2.5 text-[14px]">
      <span className="text-[#526a7a]">Platform</span>
      {resolvedBreadcrumbs.map((crumb, index) => {
        const isLast = index === resolvedBreadcrumbs.length - 1;
        return (
          <React.Fragment key={crumb.label}>
            <span aria-hidden="true" className="text-[#526a7a]">
              /
            </span>
            {crumb.href && !isLast ? (
              <Link
                href={crumb.href}
                onClick={(event) =>
                  navGuard?.handleLinkClick(event, crumb.href!)
                }
                className="font-bold text-[#102c40] transition-colors hover:text-[#086b98]"
              >
                {crumb.label}
              </Link>
            ) : (
              <span
                className={cn(
                  "font-bold text-[#102c40]",
                  isLast ? "" : "text-[#526a7a]"
                )}
              >
                {crumb.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
});

interface AccountMenuProps {
  userDisplay: DashboardUserDisplay;
  isSigningOut: boolean;
  onSignOut: () => void;
}

const SuperAdminSidebarAccountMenu = React.memo(
  function SuperAdminSidebarAccountMenu({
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
  }
);

const SuperAdminHeaderAccountMenu = React.memo(
  function SuperAdminHeaderAccountMenu({
    userDisplay,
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
              aria-label="Platform account menu"
              className="flex h-auto flex-col items-end gap-0 rounded-[8px] px-2.5 py-1.5 text-right transition-colors hover:bg-[#f4f7fb] focus-visible:ring-2 focus-visible:ring-[#086b98]/40"
            />
          }
        >
          <span className="text-[14px] leading-tight font-bold text-[#102c40]">
            {userDisplay.name}
          </span>
          <span className="text-[12px] leading-tight text-[#526a7a]">
            Platform account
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
  }
);

interface SuperAdminShellProps {
  userDisplay: DashboardUserDisplay;
  logoutRedirectTo: string;
  children: React.ReactNode;
}

export const SuperAdminShell = React.memo(function SuperAdminShell({
  userDisplay,
  logoutRedirectTo,
  children,
}: SuperAdminShellProps) {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = React.useState(false);
  const [signOutDialogOpen, setSignOutDialogOpen] = React.useState(false);
  const guardRef = React.useRef<NavGuardHandler | null>(null);

  const navGuardValue = React.useMemo<SuperAdminNavGuardContextValue>(
    () => ({
      registerGuard: (handler) => {
        guardRef.current = handler;
      },
      handleLinkClick: (event, href) => {
        if (!guardRef.current) {
          return;
        }
        if (
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.button !== 0
        ) {
          return;
        }
        event.preventDefault();
        guardRef.current(href);
      },
    }),
    []
  );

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
    <SuperAdminNavGuardContext.Provider value={navGuardValue}>
      <SidebarProvider style={SIDEBAR_STYLE}>
        <Sidebar
          collapsible="offcanvas"
          className="border-r border-[#e2e9ed] bg-white"
        >
          <SidebarHeader className="gap-0 bg-white p-0">
            <Link
              href="/super-admin"
              onClick={(event) =>
                navGuardValue.handleLinkClick(event, "/super-admin")
              }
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

          <SuperAdminSidebarNav />

          <SuperAdminSidebarAccountMenu
            userDisplay={userDisplay}
            isSigningOut={isSigningOut}
            onSignOut={handleSignOutClick}
          />
        </Sidebar>

        <SidebarInset className="min-h-screen bg-[#f4f7fb]">
          <header className="sticky top-0 z-20 flex h-[76px] shrink-0 items-center justify-between border-b border-[#e2e9ed] bg-white px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="text-[#526a7a] lg:hidden" />
              <SuperAdminBreadcrumbs />
            </div>

            <SuperAdminHeaderAccountMenu
              userDisplay={userDisplay}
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
          description="You will need to sign in again to access the platform administration workspace."
          confirmLabel="Sign out"
          loadingLabel="Signing out..."
          variant="brand"
          onConfirm={handleSignOut}
          errorToastTitle="Sign out failed"
        />
      </SidebarProvider>
    </SuperAdminNavGuardContext.Provider>
  );
});
