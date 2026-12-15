"use client";

import * as React from "react";
import {
  Award,
  BookOpen,
  CalendarRange,
  ChevronLeft,
  ChevronRight,
  Eye,
  MoreHorizontal,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  ShieldOff,
  UserCheck,
  UserX,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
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
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { fetchClasses, type ClassItem } from "../lib/classes-api";
import {
  createTeacher,
  fetchTeachers,
  updateTeacher,
  updateTeacherStatus,
  type CreateTeacherInput,
  type TeacherItem,
  type TeacherMembershipStatus,
  type TeacherStatusFilterValue,
  type TeachersResponse,
  type UpdateTeacherInput,
} from "../lib/teachers-api";
import { TeacherDetailDialog } from "./teacher-detail-dialog";
import { TeacherDialog } from "./teacher-dialog";

const PAGE_SIZE = 10;

function statusBadgeVariant(status: TeacherMembershipStatus) {
  if (status === "ACTIVE") return "default" as const;
  if (status === "SUSPENDED") return "destructive" as const;
  return "secondary" as const;
}

function statusLabel(status: TeacherMembershipStatus) {
  if (status === "ACTIVE") return "Active";
  if (status === "SUSPENDED") return "Suspended";
  return "Invited";
}

export function TeachersView() {
  const [data, setData] = React.useState<TeachersResponse | null>(null);
  const [classes, setClasses] = React.useState<ClassItem[]>([]);
  const [selectedAcademicYearId, setSelectedAcademicYearId] = React.useState<
    string | undefined
  >(undefined);
  const [searchInput, setSearchInput] = React.useState("");
  const [debouncedSearch, setDebouncedSearch] = React.useState("");
  const [statusFilter, setStatusFilter] =
    React.useState<TeacherStatusFilterValue>("ALL");
  const [page, setPage] = React.useState(1);

  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [teacherDialogOpen, setTeacherDialogOpen] = React.useState(false);
  const [editingTeacher, setEditingTeacher] = React.useState<TeacherItem | null>(
    null,
  );
  const [viewingTeacherId, setViewingTeacherId] = React.useState<string | null>(
    null,
  );
  const [statusConfirmTarget, setStatusConfirmTarget] = React.useState<{
    teacher: TeacherItem;
    nextStatus: "ACTIVE" | "SUSPENDED";
  } | null>(null);

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const load = React.useCallback(
    async (signal?: AbortSignal) => {
      setIsLoading(true);
      setError(null);
      try {
        const [teachersRes, classesRes] = await Promise.all([
          fetchTeachers(
            {
              academicYearId: selectedAcademicYearId,
              search: debouncedSearch || undefined,
              status: statusFilter,
              page,
              pageSize: PAGE_SIZE,
            },
            signal,
          ),
          fetchClasses(selectedAcademicYearId, signal),
        ]);
        setData(teachersRes);
        setClasses(classesRes.items);
        if (
          !selectedAcademicYearId &&
          teachersRes.selectedAcademicYearId
        ) {
          setSelectedAcademicYearId(teachersRes.selectedAcademicYearId);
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
            : "Teachers could not be loaded.",
        );
      } finally {
        if (!signal?.aborted) setIsLoading(false);
      }
    },
    [selectedAcademicYearId, debouncedSearch, statusFilter, page],
  );

  React.useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      fetchTeachers(
        {
          academicYearId: selectedAcademicYearId,
          search: debouncedSearch || undefined,
          status: statusFilter,
          page,
          pageSize: PAGE_SIZE,
        },
        controller.signal,
      ),
      fetchClasses(selectedAcademicYearId, controller.signal),
    ])
      .then(([teachersRes, classesRes]) => {
        setData(teachersRes);
        setClasses(classesRes.items);
        if (!selectedAcademicYearId && teachersRes.selectedAcademicYearId) {
          setSelectedAcademicYearId(teachersRes.selectedAcademicYearId);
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
            : "Teachers could not be loaded.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });
    return () => controller.abort();
  }, [selectedAcademicYearId, debouncedSearch, statusFilter, page]);

  const academicYears = data?.academicYears ?? [];
  const selectedYear =
    academicYears.find((year) => year.id === data?.selectedAcademicYearId) ??
    null;
  const teachers = React.useMemo(() => data?.items ?? [], [data]);
  const summary = data?.summary ?? {
    totalTeachers: 0,
    activeTeachers: 0,
    suspendedTeachers: 0,
    invitedTeachers: 0,
    assignedTeachersInYear: 0,
  };
  const pagination = data?.pagination ?? {
    page: 1,
    pageSize: PAGE_SIZE,
    totalItems: 0,
    totalPages: 1,
  };

  const viewingTeacher = React.useMemo(
    () =>
      viewingTeacherId
        ? teachers.find((t) => t.membershipId === viewingTeacherId) ?? null
        : null,
    [teachers, viewingTeacherId],
  );

  async function handleCreateTeacher(values: CreateTeacherInput) {
    const created = await createTeacher(values);
    toast.success("Teacher added", {
      description:
        created.provisioning === "EXISTING_USER"
          ? `${created.fullName} was linked to this school using their existing account.`
          : `${created.fullName} can now sign in with Google (${created.email}).`,
    });
    await load();
  }

  async function handleUpdateTeacher(
    membershipId: string,
    values: UpdateTeacherInput,
  ) {
    const updated = await updateTeacher(membershipId, values);
    toast.success("Teacher updated", {
      description: `Profile details for ${updated.fullName} have been saved.`,
    });
    await load();
  }

  const hasActiveFilters =
    debouncedSearch.length > 0 || statusFilter !== "ALL";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground">
            Teachers
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage faculty accounts, free Google sign-in access, and section
            assignments by academic year.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {academicYears.length > 0 ? (
            <Select
              value={data?.selectedAcademicYearId ?? ""}
              onValueChange={(value) => {
                setSelectedAcademicYearId(value || undefined);
                setPage(1);
              }}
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
            onClick={() => void load()}
            disabled={isLoading}
          >
            <RefreshCw
              className={`size-4 ${isLoading ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>

          <Button
            size="sm"
            onClick={() => {
              setEditingTeacher(null);
              setTeacherDialogOpen(true);
            }}
          >
            <Plus className="size-4" />
            Add teacher
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                Total teachers
              </p>
              <p className="text-2xl font-bold text-foreground">
                {isLoading && !data ? "—" : summary.totalTeachers}
              </p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Users className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                Active
              </p>
              <p className="text-2xl font-bold text-foreground">
                {isLoading && !data ? "—" : summary.activeTeachers}
              </p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
              <UserCheck className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                Suspended
              </p>
              <p className="text-2xl font-bold text-foreground">
                {isLoading && !data ? "—" : summary.suspendedTeachers}
              </p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
              <UserX className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                Assigned{selectedYear ? ` (${selectedYear.name})` : ""}
              </p>
              <p className="text-2xl font-bold text-foreground">
                {isLoading && !data ? "—" : summary.assignedTeachersInYear}
              </p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
              <BookOpen className="size-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search name, email, phone, or section..."
              className="pl-9 pr-9"
              aria-label="Search teachers"
            />
            {searchInput ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                onClick={() => setSearchInput("")}
                className="absolute top-1/2 right-1.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="size-3.5" />
              </Button>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <Select
              value={statusFilter}
              onValueChange={(value) => {
                setStatusFilter((value as TeacherStatusFilterValue) || "ALL");
                setPage(1);
              }}
            >
              <SelectTrigger
                className="w-[160px]"
                aria-label="Filter by status"
              >
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All statuses</SelectItem>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="SUSPENDED">Suspended</SelectItem>
                <SelectItem value="INVITED">Invited</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Content */}
      {error ? (
        <Card className="border-destructive/30">
          <CardContent className="flex flex-col items-center justify-between gap-3 p-6 text-center sm:flex-row sm:text-left">
            <div className="space-y-1">
              <p className="font-medium text-destructive">
                Unable to load teachers
              </p>
              <p className="text-sm text-muted-foreground">{error}</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => void load()}>
              Try again
            </Button>
          </CardContent>
        </Card>
      ) : isLoading && !data ? (
        <Card>
          <CardContent className="space-y-3 p-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="flex items-center gap-4 py-2">
                <Skeleton className="h-9 w-9 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-48" />
                  <Skeleton className="h-3 w-32" />
                </div>
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-8 w-8 rounded-md" />
              </div>
            ))}
          </CardContent>
        </Card>
      ) : teachers.length === 0 ? (
        hasActiveFilters ? (
          <EmptyState
            icon={Search}
            title="No matching teachers"
            description="No teachers match your current search or status filter."
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchInput("");
                  setDebouncedSearch("");
                  setStatusFilter("ALL");
                  setPage(1);
                }}
              >
                Clear filters
              </Button>
            }
          />
        ) : (
          <EmptyState
            icon={Users}
            title="No teachers added yet"
            description="Add your first teacher with their Google email so they can access their classes and sections."
            action={
              <Button
                size="sm"
                onClick={() => {
                  setEditingTeacher(null);
                  setTeacherDialogOpen(true);
                }}
              >
                <Plus className="size-4" />
                Add teacher
              </Button>
            }
          />
        )
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Teacher</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>
                    Assignments{selectedYear ? ` (${selectedYear.name})` : ""}
                  </TableHead>
                  <TableHead className="w-[70px] text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {teachers.map((teacher) => (
                  <TableRow key={teacher.membershipId}>
                    <TableCell>
                      <div className="min-w-0">
                        <Button
                          type="button"
                          variant="link"
                          onClick={() =>
                            setViewingTeacherId(teacher.membershipId)
                          }
                          className="h-auto p-0 text-left font-medium text-foreground hover:text-primary"
                        >
                          {teacher.fullName}
                        </Button>
                        <p className="truncate text-xs text-muted-foreground">
                          {teacher.email}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {teacher.phone ?? "—"}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={statusBadgeVariant(teacher.membershipStatus)}
                      >
                        {statusLabel(teacher.membershipStatus)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {teacher.assignments.length === 0 ? (
                        <span className="text-xs text-muted-foreground">
                          Unassigned
                        </span>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {teacher.assignments.slice(0, 3).map((assignment) => (
                            <Badge
                              key={assignment.id}
                              variant="outline"
                              className="gap-1 font-normal"
                            >
                              {assignment.isClassTeacher ? (
                                <Award
                                  className="size-3 text-primary"
                                  aria-label="Class Teacher"
                                />
                              ) : null}
                              <span>
                                {assignment.className} {assignment.sectionName}
                                {assignment.subjectName
                                  ? ` · ${assignment.subjectName}`
                                  : ""}
                              </span>
                            </Badge>
                          ))}
                          {teacher.assignments.length > 3 ? (
                            <Badge variant="secondary" className="font-normal">
                              +{teacher.assignments.length - 3} more
                            </Badge>
                          ) : null}
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              aria-label={`Actions for ${teacher.fullName}`}
                            />
                          }
                        >
                          <MoreHorizontal className="size-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() =>
                              setViewingTeacherId(teacher.membershipId)
                            }
                          >
                            <Eye className="size-4" />
                            View & assign sections
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => {
                              setEditingTeacher(teacher);
                              setTeacherDialogOpen(true);
                            }}
                          >
                            <Pencil className="size-4" />
                            Edit details
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {teacher.membershipStatus === "SUSPENDED" ? (
                            <DropdownMenuItem
                              onClick={() =>
                                setStatusConfirmTarget({
                                  teacher,
                                  nextStatus: "ACTIVE",
                                })
                              }
                            >
                              <ShieldCheck className="size-4 text-emerald-600" />
                              Reactivate teacher
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem
                              className="text-destructive focus:text-destructive"
                              onClick={() =>
                                setStatusConfirmTarget({
                                  teacher,
                                  nextStatus: "SUSPENDED",
                                })
                              }
                            >
                              <ShieldOff className="size-4" />
                              Suspend teacher
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-border px-4 py-3 text-sm sm:flex-row">
            <p className="text-xs text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {(pagination.page - 1) * pagination.pageSize + 1}
              </span>{" "}
              to{" "}
              <span className="font-medium text-foreground">
                {Math.min(
                  pagination.page * pagination.pageSize,
                  pagination.totalItems,
                )}
              </span>{" "}
              of{" "}
              <span className="font-medium text-foreground">
                {pagination.totalItems}
              </span>{" "}
              teachers
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={pagination.page <= 1 || isLoading}
              >
                <ChevronLeft className="size-4" />
                Previous
              </Button>
              <span className="text-xs text-muted-foreground">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setPage((p) => Math.min(pagination.totalPages, p + 1))
                }
                disabled={pagination.page >= pagination.totalPages || isLoading}
              >
                Next
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Add / Edit Teacher Dialog */}
      <TeacherDialog
        key={`${teacherDialogOpen ? "open" : "closed"}-${editingTeacher?.membershipId ?? "new"}`}
        open={teacherDialogOpen}
        onOpenChange={setTeacherDialogOpen}
        teacher={editingTeacher}
        onCreate={handleCreateTeacher}
        onUpdate={handleUpdateTeacher}
      />

      {/* View & Assign Sections Dialog */}
      <TeacherDetailDialog
        key={viewingTeacher?.membershipId ?? "none"}
        open={viewingTeacher !== null}
        onOpenChange={(next) => !next && setViewingTeacherId(null)}
        teacher={viewingTeacher}
        academicYearName={selectedYear?.name ?? null}
        classes={classes}
        onChanged={load}
      />

      {/* Suspend / Reactivate Confirmation Dialog */}
      <ConfirmationDialog
        open={statusConfirmTarget !== null}
        onOpenChange={(next) => !next && setStatusConfirmTarget(null)}
        variant={
          statusConfirmTarget?.nextStatus === "SUSPENDED"
            ? "destructive"
            : "positive"
        }
        title={
          statusConfirmTarget?.nextStatus === "SUSPENDED"
            ? "Suspend teacher"
            : "Reactivate teacher"
        }
        description={
          statusConfirmTarget
            ? statusConfirmTarget.nextStatus === "SUSPENDED"
              ? `Suspend ${statusConfirmTarget.teacher.fullName}? They will immediately lose access to this school's Teacher workspace until reactivated.`
              : `Reactivate ${statusConfirmTarget.teacher.fullName}? They will regain access to this school's Teacher workspace.`
            : ""
        }
        confirmLabel={
          statusConfirmTarget?.nextStatus === "SUSPENDED"
            ? "Suspend teacher"
            : "Reactivate teacher"
        }
        loadingLabel={
          statusConfirmTarget?.nextStatus === "SUSPENDED"
            ? "Suspending..."
            : "Reactivating..."
        }
        successToast={
          statusConfirmTarget?.nextStatus === "SUSPENDED"
            ? {
                title: "Teacher suspended",
                description: `${statusConfirmTarget.teacher.fullName} can no longer access this school.`,
              }
            : {
                title: "Teacher reactivated",
                description: `${statusConfirmTarget?.teacher.fullName} now has active access.`,
              }
        }
        onConfirm={async () => {
          if (!statusConfirmTarget) return;
          await updateTeacherStatus(
            statusConfirmTarget.teacher.membershipId,
            statusConfirmTarget.nextStatus,
          );
          setStatusConfirmTarget(null);
          await load();
        }}
      />
    </div>
  );
}
