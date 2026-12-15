"use client";

import * as React from "react";
import {
  Award,
  BookOpen,
  CalendarRange,
  GraduationCap,
  Layers,
  RefreshCw,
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DashboardShell,
  type DashboardUserDisplay,
} from "@/components/layout/dashboard-shell";
import { EmptyState } from "@/components/shared/empty-state";

interface TeacherWorkspaceResponse {
  school: {
    id: string;
    name: string;
    code: string;
  };
  academicYears: Array<{
    id: string;
    name: string;
    isCurrent: boolean;
  }>;
  selectedAcademicYearId: string | null;
  summary: {
    assignedSectionsCount: number;
    totalAssignments: number;
    classTeacherCount: number;
    totalEnrolledStudents: number;
  };
  assignments: Array<{
    id: string;
    sectionId: string;
    sectionName: string;
    capacity: number | null;
    enrolledStudentCount: number;
    classId: string;
    className: string;
    academicYearId: string;
    subjectName: string | null;
    isClassTeacher: boolean;
    createdAt: string;
  }>;
}

interface TeacherWorkspaceViewProps {
  userDisplay: DashboardUserDisplay;
  schoolName: string;
  logoutRedirectTo?: string;
}

export function TeacherWorkspaceView({
  userDisplay,
  schoolName,
  logoutRedirectTo = "/",
}: TeacherWorkspaceViewProps) {
  const [data, setData] = React.useState<TeacherWorkspaceResponse | null>(null);
  const [selectedAcademicYearId, setSelectedAcademicYearId] = React.useState<
    string | undefined
  >(undefined);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const load = React.useCallback(
    async (academicYearId?: string, signal?: AbortSignal) => {
      setIsLoading(true);
      setError(null);
      try {
        const query = academicYearId
          ? `?academicYearId=${encodeURIComponent(academicYearId)}`
          : "";
        const response = await fetch(`/api/teacher/workspace${query}`, {
          credentials: "include",
          cache: "no-store",
          signal,
        });
        const payload = (await response.json().catch(() => null)) as
          | (TeacherWorkspaceResponse & { error?: string; message?: string })
          | null;
        if (!response.ok || !payload) {
          throw new Error(
            payload?.error ??
              payload?.message ??
              "Unable to load your teaching workspace.",
          );
        }
        setData(payload);
        if (!academicYearId && payload.selectedAcademicYearId) {
          setSelectedAcademicYearId(payload.selectedAcademicYearId);
        }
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
            : "Unable to load your teaching workspace.",
        );
      } finally {
        if (!signal?.aborted) setIsLoading(false);
      }
    },
    [],
  );

  React.useEffect(() => {
    const controller = new AbortController();
    const query = selectedAcademicYearId
      ? `?academicYearId=${encodeURIComponent(selectedAcademicYearId)}`
      : "";
    fetch(`/api/teacher/workspace${query}`, {
      credentials: "include",
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        const payload = (await response.json().catch(() => null)) as
          | (TeacherWorkspaceResponse & { error?: string; message?: string })
          | null;
        if (!response.ok || !payload) {
          throw new Error(
            payload?.error ??
              payload?.message ??
              "Unable to load your teaching workspace.",
          );
        }
        setData(payload);
        if (!selectedAcademicYearId && payload.selectedAcademicYearId) {
          setSelectedAcademicYearId(payload.selectedAcademicYearId);
        }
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
            : "Unable to load your teaching workspace.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });
    return () => controller.abort();
  }, [selectedAcademicYearId]);

  const academicYears = data?.academicYears ?? [];
  const selectedYear =
    academicYears.find((y) => y.id === data?.selectedAcademicYearId) ?? null;
  const assignments = data?.assignments ?? [];
  const summary = data?.summary ?? {
    assignedSectionsCount: 0,
    totalAssignments: 0,
    classTeacherCount: 0,
    totalEnrolledStudents: 0,
  };

  return (
    <DashboardShell
      portalId="teacher"
      title="Teacher Workspace"
      description={`Assigned classes and sections at ${data?.school.name ?? schoolName}.`}
      badge={<Badge variant="secondary">Free Access</Badge>}
      userDisplay={userDisplay}
      logoutRedirectTo={logoutRedirectTo}
      breadcrumbs={[{ label: "Teacher Workspace" }]}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          {academicYears.length > 0 ? (
            <Select
              value={data?.selectedAcademicYearId ?? ""}
              onValueChange={(value) =>
                setSelectedAcademicYearId(value || undefined)
              }
            >
              <SelectTrigger
                className="w-[190px] bg-background"
                aria-label="Select academic year"
              >
                <CalendarRange className="mr-1.5 size-4 text-muted-foreground" />
                <SelectValue placeholder="Academic year" />
              </SelectTrigger>
              <SelectContent>
                {academicYears.map((year) => (
                  <SelectItem key={year.id} value={year.id}>
                    {year.name}
                    {year.isCurrent ? " (Current)" : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : null}
          <Button
            variant="outline"
            size="sm"
            onClick={() => void load(selectedAcademicYearId)}
            disabled={isLoading}
          >
            <RefreshCw
              className={`size-4 ${isLoading ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="flex items-center justify-between p-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Assigned sections
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {isLoading && !data ? "—" : summary.assignedSectionsCount}
                </p>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Layers className="size-5" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center justify-between p-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Subject assignments
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {isLoading && !data ? "—" : summary.totalAssignments}
                </p>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
                <BookOpen className="size-5" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center justify-between p-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Class teacher roles
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {isLoading && !data ? "—" : summary.classTeacherCount}
                </p>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
                <Award className="size-5" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center justify-between p-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Students in sections
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {isLoading && !data ? "—" : summary.totalEnrolledStudents}
                </p>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <GraduationCap className="size-5" />
              </div>
            </CardContent>
          </Card>
        </div>

        {error ? (
          <Card className="border-destructive/30">
            <CardContent className="flex flex-col items-center justify-between gap-3 p-6 text-center sm:flex-row sm:text-left">
              <div className="space-y-1">
                <p className="font-medium text-destructive">
                  Unable to load assigned classes
                </p>
                <p className="text-sm text-muted-foreground">{error}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => void load(selectedAcademicYearId)}
              >
                Try again
              </Button>
            </CardContent>
          </Card>
        ) : isLoading && !data ? (
          <Card>
            <CardContent className="space-y-3 p-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-12 w-full" />
              ))}
            </CardContent>
          </Card>
        ) : assignments.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No assigned classes yet"
            description={`You do not have any class or section assignments for ${selectedYear?.name ?? "the selected academic year"} yet.`}
          />
        ) : (
          <Card>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Class</TableHead>
                    <TableHead>Section</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Designation</TableHead>
                    <TableHead className="text-right">Students</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {assignments.map((assignment) => (
                    <TableRow key={assignment.id}>
                      <TableCell className="font-medium text-foreground">
                        {assignment.className}
                      </TableCell>
                      <TableCell>Section {assignment.sectionName}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {assignment.subjectName ?? "General"}
                      </TableCell>
                      <TableCell>
                        {assignment.isClassTeacher ? (
                          <Badge variant="secondary" className="gap-1">
                            <Award className="size-3" />
                            Class Teacher
                          </Badge>
                        ) : (
                          <span className="text-xs text-muted-foreground">
                            Subject Teacher
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-right text-sm text-muted-foreground">
                        {assignment.enrolledStudentCount}
                        {assignment.capacity !== null
                          ? ` / ${assignment.capacity}`
                          : ""}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        )}
      </div>
    </DashboardShell>
  );
}
