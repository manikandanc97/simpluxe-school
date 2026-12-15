"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Check,
  ChevronsUpDown,
  LogOut,
  Settings,
  User,
} from "lucide-react";
import { cn } from "cn";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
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
import { Separator } from "@/components/ui/separator";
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
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { BrandLogo } from "@/components/brand/brand-logo";
import { PageHeader } from "@/components/shared/page-header";
import {
  portalConfigs,
  portalList,
  type PortalId,
} from "@/config/navigation";

export interface BreadcrumbEntry {
  label: string;
  href?: string;
}

export interface DashboardUserDisplay {
  name: string;
  email: string;
  role: string;
  initials: string;
}

interface DashboardShellProps {
  portalId: PortalId;
  title: string;
  description?: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  breadcrumbs?: BreadcrumbEntry[];
  userDisplay?: DashboardUserDisplay;
  logoutRedirectTo?: string;
  children: React.ReactNode;
}

const dummyNotifications = [
  {
    id: "n1",
    title: "Term 2 timetable published",
    time: "12m ago",
    unread: true,
  },
  {
    id: "n2",
    title: "Monthly attendance summary ready",
    time: "2h ago",
    unread: true,
  },
  {
    id: "n3",
    title: "System maintenance window scheduled",
    time: "Yesterday",
    unread: false,
  },
];

function SidebarBrandHeader() {
  const { state, isMobile } = useSidebar();
  const collapsed = state === "collapsed" && !isMobile;

  return (
    <SidebarHeader className="h-14 justify-center border-b border-sidebar-border px-3">
      <Link
        href="/"
        className="flex items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
      >
        <BrandLogo collapsed={collapsed} />
      </Link>
    </SidebarHeader>
  );
}

function PortalSwitcherFooter({ portalId }: { portalId: PortalId }) {
  const activePortal = portalConfigs[portalId];
  const ActiveIcon = activePortal.icon;

  return (
    <SidebarFooter className="border-t border-sidebar-border p-2">
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <SidebarMenuButton
                  size="lg"
                  tooltip={`Portal: ${activePortal.label}`}
                  className="data-popup-open:bg-sidebar-accent data-popup-open:text-sidebar-accent-foreground"
                />
              }
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <ActiveIcon className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium text-sidebar-foreground">
                  {activePortal.label}
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  {activePortal.shortLabel} Portal
                </span>
              </div>
              <ChevronsUpDown className="ml-auto size-4 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              side="top"
              align="start"
              className="w-60"
            >
              <DropdownMenuGroup>
                <DropdownMenuLabel>Switch Portal</DropdownMenuLabel>
                {portalList.map((portal) => {
                  const Icon = portal.icon;
                  const isSelected = portal.id === portalId;
                  return (
                    <DropdownMenuItem
                      key={portal.id}
                      render={<Link href={portal.basePath} />}
                    >
                      <Icon className="size-4 text-muted-foreground" />
                      <div className="flex flex-1 flex-col">
                        <span className="text-sm font-medium">{portal.label}</span>
                        <span className="text-[11px] text-muted-foreground">
                          {portal.shortLabel}
                        </span>
                      </div>
                      {isSelected ? (
                        <Check className="ml-auto size-4 text-primary" />
                      ) : null}
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  );
}

export function DashboardShell({
  portalId,
  title,
  description,
  badge,
  actions,
  breadcrumbs,
  userDisplay,
  logoutRedirectTo,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const portal = portalConfigs[portalId];
  const displayUser = userDisplay ?? portal.user;
  const [isSigningOut, setIsSigningOut] = React.useState(false);
  const [signOutDialogOpen, setSignOutDialogOpen] = React.useState(false);
  const unreadCount = dummyNotifications.filter((n) => n.unread).length;

  async function handleSignOut() {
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
  }

  const resolvedBreadcrumbs: BreadcrumbEntry[] = breadcrumbs ?? [
    { label: portal.label, href: portal.basePath },
    { label: title },
  ];

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarBrandHeader />

        <SidebarContent>
          {portal.navGroups.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const itemPath = item.href.split("#")[0];
                    const isActive =
                      pathname === itemPath && !item.href.includes("#");

                    return (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                          isActive={isActive}
                          tooltip={item.title}
                          render={<Link href={item.href} />}
                        >
                          <Icon />
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                        {item.badge ? (
                          <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                        ) : null}
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>

        <PortalSwitcherFooter portalId={portalId} />
        <SidebarRail />
      </Sidebar>

      <SidebarInset>
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border bg-card/95 px-4 backdrop-blur-xs">
          <div className="flex min-w-0 items-center gap-2">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-1 h-4" />
            <Breadcrumb className="min-w-0">
              <BreadcrumbList className="flex-nowrap">
                {resolvedBreadcrumbs.map((crumb, index) => {
                  const isLast = index === resolvedBreadcrumbs.length - 1;
                  return (
                    <React.Fragment key={`${crumb.label}-${index}`}>
                      <BreadcrumbItem
                        className={cn(
                          index > 0 && !isLast ? "hidden sm:inline-flex" : ""
                        )}
                      >
                        {isLast || !crumb.href ? (
                          <BreadcrumbPage className="truncate font-medium">
                            {crumb.label}
                          </BreadcrumbPage>
                        ) : (
                          <BreadcrumbLink
                            render={<Link href={crumb.href} />}
                            className="truncate"
                          >
                            {crumb.label}
                          </BreadcrumbLink>
                        )}
                      </BreadcrumbItem>
                      {!isLast ? (
                        <BreadcrumbSeparator
                          className={cn(index > 0 ? "hidden sm:block" : "")}
                        />
                      ) : null}
                    </React.Fragment>
                  );
                })}
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Notifications"
                    className="relative"
                  />
                }
              >
                <Bell className="size-4" />
                {unreadCount > 0 ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 right-1.5 size-2 rounded-full bg-brand-accent ring-2 ring-card"
                  />
                ) : null}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-72">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="flex items-center justify-between">
                    <span>Notifications</span>
                    <Badge variant="secondary" className="h-4 px-1.5 text-[10px]">
                      {unreadCount} new
                    </Badge>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {dummyNotifications.map((notification) => (
                    <DropdownMenuItem
                      key={notification.id}
                      className="flex flex-col items-start gap-0.5 py-2"
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-xs font-medium text-foreground">
                          {notification.title}
                        </span>
                        {notification.unread ? (
                          <span className="size-1.5 shrink-0 rounded-full bg-primary" />
                        ) : null}
                      </div>
                      <span className="text-[11px] text-muted-foreground">
                        {notification.time}
                      </span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    className="h-9 gap-2 px-2"
                    aria-label="User menu"
                  />
                }
              >
                <Avatar className="size-7 border border-border">
                  <AvatarFallback className="bg-secondary text-xs font-semibold text-primary">
                    {displayUser.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden text-left leading-tight md:block">
                  <p className="text-xs font-medium text-foreground">
                    {displayUser.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {displayUser.role}
                  </p>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-0.5">
                      <p className="text-sm font-medium text-foreground">
                        {displayUser.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {displayUser.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="size-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="size-4" />
                    <span>Preferences</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    variant="destructive"
                    disabled={isSigningOut}
                    onClick={logoutRedirectTo ? () => setSignOutDialogOpen(true) : undefined}
                  >
                    <LogOut className="size-4" />
                    <span>{isSigningOut ? "Signing out..." : "Sign out"}</span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
            <PageHeader
              title={title}
              description={description}
              badge={badge}
              actions={actions}
            />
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
