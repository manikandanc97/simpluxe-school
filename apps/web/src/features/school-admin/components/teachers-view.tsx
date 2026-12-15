"use client";

import * as React from "react";
import {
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
  if (status === "SUSPENDED") return "Inactive";
  return "Invited";
}

export function TeachersView() {
  const [data, setData] = React.useState<TeachersResponse | null>(null);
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
        const teachersRes = await fetchTeachers(
          {
            search: debouncedSearch || undefined,
            status: statusFilter,
            page,
            pageSize: PAGE_SIZE,
          },
          signal,
        );
        setData(teachersRes);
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
    [debouncedSearch, statusFilter, page],
  );

  React.useEffect(() => {
    const controller = new AbortController();
    fetchTeachers(
      {
        search: debouncedSearch || undefined,
        status: statusFilter,
        page,
        pageSize: PAGE_SIZE,
      },
      controller.signal,
    )
      .then((teachersRes) => {
        setData(teachersRes);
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
  }, [debouncedSearch, statusFilter, page]);

  const teachers = React.useMemo(() => data?.items ?? [], [data]);
  const summary = data?.summary ?? {
    totalTeachers: 0,
    activeTeachers: 0,
    inactiveTeachers: 0,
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
            Manage faculty accounts, employee IDs, and free Google sign-in
            access.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">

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
      <section
        aria-label="Teachers summary"
        className="grid gap-4 sm:grid-cols-3"
      >
        <Card className="border-[#dce9f1] bg-[#f2f8fc] shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm font-semibold text-[#526a7a]">
                Total Teachers
              </p>
              {isLoading && !data ? (
                <Skeleton className="mt-2 h-9 w-14" />
              ) : (
                <p className="mt-1 text-3xl font-bold text-[#102c40]">
                  {error || !data ? "—" : summary.totalTeachers}
                </p>
              )}
            </div>
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#dceef7] text-[#086b98]">
              <Users className="size-5" aria-hidden="true" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#d5e9de] bg-[#f2faf6] shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm font-semibold text-[#526a7a]">
                Active Teachers
              </p>
              {isLoading && !data ? (
                <Skeleton className="mt-2 h-9 w-14" />
              ) : (
                <p className="mt-1 text-3xl font-bold text-success">
                  {error || !data ? "—" : summary.activeTeachers}
                </p>
              )}
            </div>
            <div className="flex size-11 items-center justify-center rounded-xl bg-success/10 text-success">
              <UserCheck className="size-5" aria-hidden="true" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#dce9f1] bg-[#f2f8fc] shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm font-semibold text-[#526a7a]">
                Inactive Teachers
              </p>
              {isLoading && !data ? (
                <Skeleton className="mt-2 h-9 w-14" />
              ) : (
                <p className="mt-1 text-3xl font-bold text-[#102c40]">
                  {error || !data ? "—" : summary.inactiveTeachers}
                </p>
              )}
            </div>
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#dceef7] text-[#086b98]">
              <UserX className="size-5" aria-hidden="true" />
            </div>
          </CardContent>
        </Card>
      </section>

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
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead className="h-9 text-xs font-medium">
                    Employee ID
                  </TableHead>
                  <TableHead className="h-9 text-xs font-medium">
                    Teacher
                  </TableHead>
                  <TableHead className="h-9 text-xs font-medium">
                    Phone
                  </TableHead>
                  <TableHead className="h-9 text-xs font-medium">
                    Status
                  </TableHead>
                  <TableHead className="h-9 w-[70px] text-right text-xs font-medium">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {teachers.map((teacher) => (
                  <TableRow key={teacher.membershipId} className="h-11">
                    <TableCell className="py-2 font-mono text-xs font-medium text-foreground">
                      {teacher.employeeId ?? "—"}
                    </TableCell>
                    <TableCell className="py-2">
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
                    <TableCell className="py-2 text-sm text-muted-foreground">
                      {teacher.phone ?? "—"}
                    </TableCell>
                    <TableCell className="py-2">
                      <Badge
                        variant={statusBadgeVariant(teacher.membershipStatus)}
                      >
                        {statusLabel(teacher.membershipStatus)}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-2 text-right">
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
                            View details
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
                              Deactivate teacher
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

      {/* View Teacher Dialog */}
      <TeacherDetailDialog
        key={viewingTeacher?.membershipId ?? "none"}
        open={viewingTeacher !== null}
        onOpenChange={(next) => !next && setViewingTeacherId(null)}
        teacher={viewingTeacher}
      />

      {/* Deactivate / Reactivate Confirmation Dialog */}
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
            ? "Deactivate teacher"
            : "Reactivate teacher"
        }
        description={
          statusConfirmTarget
            ? statusConfirmTarget.nextStatus === "SUSPENDED"
              ? `Deactivate ${statusConfirmTarget.teacher.fullName}? They will immediately lose access to this school without affecting any other authorized school memberships.`
              : `Reactivate ${statusConfirmTarget.teacher.fullName}? They will regain access to this school's Teacher workspace.`
            : ""
        }
        confirmLabel={
          statusConfirmTarget?.nextStatus === "SUSPENDED"
            ? "Deactivate teacher"
            : "Reactivate teacher"
        }
        loadingLabel={
          statusConfirmTarget?.nextStatus === "SUSPENDED"
            ? "Deactivating..."
            : "Reactivating..."
        }
        successToast={
          statusConfirmTarget?.nextStatus === "SUSPENDED"
            ? {
                title: "Teacher deactivated",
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
