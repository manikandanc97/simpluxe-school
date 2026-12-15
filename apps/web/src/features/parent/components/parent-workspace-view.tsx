"use client";

import * as React from "react";
import {
  BookOpen,
  CalendarRange,
  GraduationCap,
  Hash,
  RefreshCw,
  UserRoundCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DashboardShell,
  type DashboardUserDisplay,
} from "@/components/layout/dashboard-shell";
import { EmptyState } from "@/components/shared/empty-state";

interface ParentChildEnrollment {
  id: string;
  academicYearId: string;
  academicYearName: string;
  academicYearIsCurrent: boolean;
  className: string;
  sectionName: string;
  rollNumber: string | null;
  status: string;
}

interface ParentChildItem {
  linkId: string;
  studentId: string;
  admissionNo: string;
  firstName: string;
  lastName: string;
  fullName: string;
  status: "ACTIVE" | "ALUMNI" | "TRANSFERRED" | "INACTIVE";
  relationship: "MOTHER" | "FATHER" | "GUARDIAN";
  isPrimary: boolean;
  currentEnrollment: ParentChildEnrollment | null;
}

interface ParentWorkspaceResponse {
  school: {
    id: string;
    name: string;
    code: string;
  };
  children: ParentChildItem[];
}

interface ParentWorkspaceViewProps {
  userDisplay: DashboardUserDisplay;
  schoolName: string;
  logoutRedirectTo?: string;
}

function relationshipLabel(relationship: ParentChildItem["relationship"]) {
  if (relationship === "MOTHER") return "Mother";
  if (relationship === "FATHER") return "Father";
  return "Guardian";
}

function studentStatusVariant(status: ParentChildItem["status"]) {
  if (status === "ACTIVE") return "default" as const;
  if (status === "INACTIVE" || status === "TRANSFERRED") {
    return "destructive" as const;
  }
  return "secondary" as const;
}

export function ParentWorkspaceView({
  userDisplay,
  schoolName,
  logoutRedirectTo = "/",
}: ParentWorkspaceViewProps) {
  const [data, setData] = React.useState<ParentWorkspaceResponse | null>(null);
  const [selectedStudentId, setSelectedStudentId] = React.useState<string>("");
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const load = React.useCallback(async (signal?: AbortSignal) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/parent/workspace", {
        credentials: "include",
        cache: "no-store",
        signal,
      });
      const payload = (await response.json().catch(() => null)) as
        | (ParentWorkspaceResponse & { error?: string; message?: string })
        | null;
      if (!response.ok || !payload) {
        throw new Error(
          payload?.error ??
            payload?.message ??
            "Unable to load your parent workspace.",
        );
      }
      setData(payload);
      setSelectedStudentId((prev) => {
        if (prev && payload.children.some((c) => c.studentId === prev)) {
          return prev;
        }
        return payload.children[0]?.studentId ?? "";
      });
    } catch (loadError) {
      if (
        loadError instanceof DOMException &&
        loadError.name === "AbortError"
      ) {
        return;
      }
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load your parent workspace.",
      );
    } finally {
      if (!signal?.aborted) setIsLoading(false);
    }
  }, []);

  React.useEffect(() => {
    const controller = new AbortController();
    fetch("/api/parent/workspace", {
      credentials: "include",
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        const payload = (await response.json().catch(() => null)) as
          | (ParentWorkspaceResponse & { error?: string; message?: string })
          | null;
        if (!response.ok || !payload) {
          throw new Error(
            payload?.error ??
              payload?.message ??
              "Unable to load your parent workspace.",
          );
        }
        setData(payload);
        setSelectedStudentId((prev) => {
          if (prev && payload.children.some((c) => c.studentId === prev)) {
            return prev;
          }
          return payload.children[0]?.studentId ?? "";
        });
        setError(null);
      })
      .catch((loadError: unknown) => {
        if (
          loadError instanceof DOMException &&
          loadError.name === "AbortError"
        ) {
          return;
        }
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load your parent workspace.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });
    return () => controller.abort();
  }, []);

  const children = data?.children ?? [];
  const selectedChild =
    children.find((child) => child.studentId === selectedStudentId) ??
    children[0] ??
    null;

  return (
    <DashboardShell
      portalId="parent"
      title="Parent Portal"
      description={`Authorized student details at ${data?.school.name ?? schoolName}.`}
      userDisplay={userDisplay}
      logoutRedirectTo={logoutRedirectTo}
      breadcrumbs={[{ label: "Parent Portal" }]}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              {data?.school.name ?? schoolName}
            </h1>
            <p className="text-sm text-muted-foreground">
              View authorized academic details for your linked{" "}
              {children.length === 1 ? "child" : "children"}.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {children.length > 1 ? (
              <Select
                value={selectedChild?.studentId ?? ""}
                onValueChange={(value) => {
                  if (value) setSelectedStudentId(value);
                }}
              >
                <SelectTrigger
                  className="w-[240px]"
                  aria-label="Select child"
                >
                  <SelectValue placeholder="Select child" />
                </SelectTrigger>
                <SelectContent>
                  {children.map((child) => (
                    <SelectItem key={child.studentId} value={child.studentId}>
                      {child.fullName} ({child.admissionNo})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : null}

            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => void load()}
              disabled={isLoading}
              aria-label="Refresh parent workspace"
            >
              <RefreshCw
                className={`size-4 ${isLoading ? "animate-spin" : ""}`}
              />
            </Button>
          </div>
        </div>

        {isLoading && !data ? (
          <div className="grid gap-4 sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="border-border bg-card">
                <CardContent className="p-5">
                  <Skeleton className="h-3.5 w-24" />
                  <Skeleton className="mt-2 h-7 w-32" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : error ? (
          <Card className="border-border bg-card">
            <CardContent className="py-10 text-center">
              <p className="text-sm font-medium text-destructive">{error}</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => void load()}
              >
                Retry
              </Button>
            </CardContent>
          </Card>
        ) : children.length === 0 ? (
          <Card className="border-border bg-card">
            <CardContent className="py-10">
              <EmptyState
                icon={GraduationCap}
                title="No linked students"
                description="Your account is active, but no students are currently linked to it in this school. Please contact your school administrator."
              />
            </CardContent>
          </Card>
        ) : selectedChild ? (
          <>
            {children.length > 1 ? (
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Linked children"
              >
                {children.map((child) => {
                  const isSelected = child.studentId === selectedChild.studentId;
                  return (
                    <Button
                      key={child.studentId}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      variant={isSelected ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedStudentId(child.studentId)}
                    >
                      <GraduationCap className="mr-1.5 size-3.5" />
                      {child.fullName}
                    </Button>
                  );
                })}
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-3">
              <Card className="border-border bg-card">
                <CardContent className="flex items-center justify-between p-5">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      Linked Children
                    </p>
                    <p className="mt-1 text-2xl font-bold text-foreground">
                      {children.length}
                    </p>
                  </div>
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <GraduationCap className="size-5" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardContent className="flex items-center justify-between p-5">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      Relationship
                    </p>
                    <p className="mt-1 text-2xl font-bold text-foreground">
                      {relationshipLabel(selectedChild.relationship)}
                    </p>
                  </div>
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <UserRoundCheck className="size-5" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardContent className="flex items-center justify-between p-5">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      Current Class
                    </p>
                    <p className="mt-1 text-2xl font-bold text-foreground">
                      {selectedChild.currentEnrollment
                        ? `${selectedChild.currentEnrollment.className} ${selectedChild.currentEnrollment.sectionName}`
                        : "Unassigned"}
                    </p>
                  </div>
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <BookOpen className="size-5" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-semibold text-foreground">
                        {selectedChild.fullName}
                      </h2>
                      <Badge
                        variant={studentStatusVariant(selectedChild.status)}
                      >
                        {selectedChild.status}
                      </Badge>
                      {selectedChild.isPrimary ? (
                        <Badge variant="secondary">Primary Guardian</Badge>
                      ) : null}
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                      <Hash className="size-3.5" />
                      Admission No: {selectedChild.admissionNo}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-lg border border-border bg-muted/20 p-4">
                    <p className="text-xs text-muted-foreground">
                      Academic Year
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-foreground">
                      <CalendarRange className="size-3.5 text-muted-foreground" />
                      {selectedChild.currentEnrollment?.academicYearName ?? "—"}
                    </p>
                  </div>

                  <div className="rounded-lg border border-border bg-muted/20 p-4">
                    <p className="text-xs text-muted-foreground">
                      Class & Section
                    </p>
                    <p className="mt-1 text-sm font-semibold text-foreground">
                      {selectedChild.currentEnrollment
                        ? `${selectedChild.currentEnrollment.className} — ${selectedChild.currentEnrollment.sectionName}`
                        : "Not currently enrolled"}
                    </p>
                  </div>

                  <div className="rounded-lg border border-border bg-muted/20 p-4">
                    <p className="text-xs text-muted-foreground">Roll Number</p>
                    <p className="mt-1 font-mono text-sm font-semibold text-foreground">
                      {selectedChild.currentEnrollment?.rollNumber ?? "—"}
                    </p>
                  </div>

                  <div className="rounded-lg border border-border bg-muted/20 p-4">
                    <p className="text-xs text-muted-foreground">
                      Enrollment Status
                    </p>
                    <p className="mt-1 text-sm font-semibold text-foreground">
                      {selectedChild.currentEnrollment?.status ?? "—"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        ) : null}
      </div>
    </DashboardShell>
  );
}
