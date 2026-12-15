"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Building2,
  Loader2,
  LogOut,
  Users,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { BrandLogo } from "@/components/brand/brand-logo";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { WorkspaceRole } from "@/lib/auth/session-cookies";
import type { WorkspaceOption } from "@/lib/auth/workspace-routing";

const ROLE_META: Record<
  WorkspaceRole,
  { label: string; icon: LucideIcon }
> = {
  SCHOOL_ADMIN: { label: "School Admin", icon: Building2 },
  TEACHER: { label: "Teacher", icon: BookOpen },
  PARENT: { label: "Parent", icon: Users },
};

interface WorkspaceSelectorProps {
  userName: string;
  userEmail: string;
  workspaces: WorkspaceOption[];
}

export function WorkspaceSelector({
  userName,
  userEmail,
  workspaces,
}: WorkspaceSelectorProps) {
  const router = useRouter();
  const [pendingKey, setPendingKey] = React.useState<string | null>(null);
  const [signingOut, setSigningOut] = React.useState(false);
  const [signOutDialogOpen, setSignOutDialogOpen] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function fetchCsrfToken(): Promise<string> {
    const response = await fetch("/api/auth/csrf", {
      credentials: "include",
      cache: "no-store",
    });
    const body = (await response.json().catch(() => null)) as {
      csrfToken?: string;
    } | null;
    if (!response.ok || !body?.csrfToken) {
      throw new Error("Unable to initialize secure session");
    }
    return body.csrfToken;
  }

  async function handleSelect(option: WorkspaceOption) {
    const key = `${option.schoolId}:${option.role}`;
    setPendingKey(key);
    setError(null);
    try {
      const csrfToken = await fetchCsrfToken();
      const response = await fetch("/api/auth/select-workspace", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "x-csrf-token": csrfToken,
        },
        body: JSON.stringify({
          schoolId: option.schoolId,
          role: option.role,
        }),
      });
      const body = (await response.json().catch(() => null)) as {
        error?: string;
        redirectTo?: string;
      } | null;

      if (!response.ok || !body?.redirectTo) {
        const message = body?.error ?? "Unable to open selected workspace.";
        setError(message);
        toast.error("Workspace selection failed", { description: message });
        setPendingKey(null);
        return;
      }

      router.replace(body.redirectTo);
      router.refresh();
    } catch {
      const message = "Unable to open selected workspace right now.";
      setError(message);
      toast.error("Workspace selection failed", { description: message });
      setPendingKey(null);
    }
  }

  async function handleSignOut() {
    setSigningOut(true);
    try {
      const csrfToken = await fetchCsrfToken();
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
        headers: { "x-csrf-token": csrfToken },
      });
      if (!response.ok) {
        throw new Error("Your session could not be ended. Please try again.");
      }
      router.replace("/");
      router.refresh();
      return { toast: { title: "Signed out successfully" } };
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("Your session could not be ended. Please try again.");
    } finally {
      setSigningOut(false);
    }
  }

  const busy = pendingKey !== null || signingOut;

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-lg space-y-6">
        <div className="flex justify-center">
          <Link
            href="/"
            className="rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <BrandLogo />
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold">
              Select workspace
            </CardTitle>
            <CardDescription>
              Signed in as <span className="font-medium text-foreground">{userName}</span>{" "}
              ({userEmail}). Choose a school and role to continue.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3">
            {error ? (
              <Alert variant="destructive" role="alert">
                <AlertCircle className="size-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : null}

            <div className="space-y-2.5" role="list" aria-label="Authorized workspaces">
              {workspaces.map((option) => {
                const key = `${option.schoolId}:${option.role}`;
                const meta = ROLE_META[option.role];
                const Icon = meta.icon;
                const isSelecting = pendingKey === key;

                return (
                  <button
                    key={key}
                    type="button"
                    disabled={busy}
                    onClick={() => handleSelect(option)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border border-border bg-card p-3.5 text-left transition-colors hover:border-primary/50 hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {option.schoolName}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {meta.label}
                          </Badge>
                          {option.schoolCode ? (
                            <span className="text-xs text-muted-foreground">
                              {option.schoolCode}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    {isSelecting ? (
                      <Loader2
                        className="size-4 shrink-0 animate-spin text-primary"
                        aria-hidden="true"
                      />
                    ) : (
                      <ArrowRight
                        className="size-4 shrink-0 text-muted-foreground"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </CardContent>

          <CardFooter className="border-t border-border pt-4">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="w-full gap-2 text-muted-foreground"
              disabled={busy}
              onClick={() => setSignOutDialogOpen(true)}
            >
              <LogOut className="size-4" aria-hidden="true" />
              {signingOut ? "Signing out..." : "Use another Google account"}
            </Button>
          </CardFooter>
        </Card>
      </div>
      <ConfirmationDialog
        open={signOutDialogOpen}
        onOpenChange={setSignOutDialogOpen}
        title="Use another Google account?"
        description="This signs you out of the current account and returns you to the sign-in page."
        confirmLabel="Sign out"
        loadingLabel="Signing out..."
        variant="brand"
        onConfirm={handleSignOut}
        errorToastTitle="Sign out failed"
      />
    </div>
  );
}
