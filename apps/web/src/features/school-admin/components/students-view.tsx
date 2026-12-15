"use client";

import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  GraduationCap,
  MoreHorizontal,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  UserCheck,
  Users,
  UserX,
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
import { PageHeader } from "@/components/shared/page-header";
import {
  createStudent,
  fetchStudents,
  updateStudent,
  updateStudentStatus,
  type CreateStudentInput,
  type StudentItem,
  type StudentStatus,
  type StudentStatusFilterValue,
  type StudentsResponse,
  type UpdateStudentInput,
} from "../lib/students-api";
import { StudentDetailDialog } from "./student-detail-dialog";
import { StudentDialog } from "./student-dialog";

const PAGE_SIZE = 10;

function statusBadgeVariant(status: StudentStatus) {
  if (status === "ACTIVE") return "default" as const;
  if (status === "INACTIVE") return "destructive" as const;
  return "secondary" as const;
}

function statusLabel(status: StudentStatus) {
  if (status === "ACTIVE") return "Active";
  if (status === "INACTIVE") return "Inactive";
  if (status === "TRANSFERRED") return "Transferred";
  return "Alumni";
}

export function StudentsView() {
  const [data, setData] = React.useState<StudentsResponse | null>(null);
  const [selectedAcademicYearId, setSelectedAcademicYearId] = React.useState<
    string | undefined
  >(undefined);
  const [classFilter, setClassFilter] = React.useState<string>("ALL");
  const [sectionFilter, setSectionFilter] = React.useState<string>("ALL");
  const [statusFilter, setStatusFilter] =
    React.useState<StudentStatusFilterValue>("ALL");
  const [searchInput, setSearchInput] = React.useState("");
  const [debouncedSearch, setDebouncedSearch] = React.useState("");
  const [page, setPage] = React.useState(1);

  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [studentDialogOpen, setStudentDialogOpen] = React.useState(false);
  const [editingStudent, setEditingStudent] = React.useState<StudentItem | null>(
    null,
  );
  const [viewingStudentId, setViewingStudentId] = React.useState<string | null>(
    null,
  );
  const [statusConfirmTarget, setStatusConfirmTarget] = React.useState<{
    student: StudentItem;
    nextStatus: "ACTIVE" | "INACTIVE";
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
        const res = await fetchStudents(
          {
            academicYearId: selectedAcademicYearId,
            classId: classFilter !== "ALL" ? classFilter : undefined,
            sectionId: sectionFilter !== "ALL" ? sectionFilter : undefined,
            status: statusFilter,
            search: debouncedSearch || undefined,
            page,
            pageSize: PAGE_SIZE,
          },
          signal,
        );
        setData(res);
        if (!selectedAcademicYearId && res.selectedAcademicYearId) {
          setSelectedAcademicYearId(res.selectedAcademicYearId);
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
            : "Students could not be loaded.",
        );
      } finally {
        if (!signal?.aborted) setIsLoading(false);
      }
    },
    [
      selectedAcademicYearId,
      classFilter,
      sectionFilter,
      statusFilter,
      debouncedSearch,
      page,
    ],
  );

  React.useEffect(() => {
    const controller = new AbortController();
    Promise.resolve().then(() => {
      if (!controller.signal.aborted) {
        void load(controller.signal);
      }
    });
    return () => controller.abort();
  }, [load]);

  const classesList = data?.classes;
  const availableSections = React.useMemo(() => {
    if (!classesList) return [];
    if (classFilter === "ALL") {
      return classesList.flatMap((cls) =>
        cls.sections.map((sec) => ({
          ...sec,
          label: `${cls.name} — ${sec.name}`,
        })),
      );
    }
    const matchedClass = classesList.find((cls) => cls.id === classFilter);
    return (matchedClass?.sections ?? []).map((sec) => ({
      ...sec,
      label: sec.name,
    }));
  }, [classesList, classFilter]);

  const handleAcademicYearChange = (value: string | null) => {
    if (value === null) return;
    setSelectedAcademicYearId(value);
    setSectionFilter("ALL");
    setPage(1);
  };

  const handleClassChange = (value: string | null) => {
    if (value === null) return;
    setClassFilter(value);
    setSectionFilter("ALL");
    setPage(1);
  };

  const handleSectionChange = (value: string | null) => {
    if (value === null) return;
    setSectionFilter(value);
    setPage(1);
  };

  const handleStatusChange = (value: string | null) => {
    if (value === null) return;
    setStatusFilter(value as StudentStatusFilterValue);
    setPage(1);
  };

  const handleResetFilters = () => {
    setSearchInput("");
    setDebouncedSearch("");
    setClassFilter("ALL");
    setSectionFilter("ALL");
    setStatusFilter("ALL");
    setPage(1);
  };

  const handleStudentSubmit = async (
    values: CreateStudentInput | UpdateStudentInput,
    studentId?: string,
  ) => {
    if (studentId) {
      await updateStudent(studentId, values as UpdateStudentInput);
      toast.success("Student updated", {
        description: "Student details and enrollment have been saved.",
      });
    } else {
      await createStudent(values as CreateStudentInput);
      toast.success("Student added", {
        description: "Student created and enrolled successfully.",
      });
    }
    await load();
  };

  const hasActiveFilters =
    Boolean(debouncedSearch) ||
    classFilter !== "ALL" ||
    sectionFilter !== "ALL" ||
    statusFilter !== "ALL";

  const summary = data?.summary ?? {
    totalStudents: 0,
    activeStudents: 0,
    inactiveStudents: 0,
  };

  const pagination = data?.pagination ?? {
    page: 1,
    pageSize: PAGE_SIZE,
    totalItems: 0,
    totalPages: 1,
  };

  const items = data?.items ?? [];
  const startItem =
    pagination.totalItems === 0
      ? 0
      : (pagination.page - 1) * pagination.pageSize + 1;
  const endItem = Math.min(
    pagination.page * pagination.pageSize,
    pagination.totalItems,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Students"
        description="Manage student admissions, class section enrollments, and active status."
        actions={
          <Button
            onClick={() => {
              setEditingStudent(null);
              setStudentDialogOpen(true);
            }}
          >
            <Plus className="mr-1.5 h-4 w-4" />
            Add student
          </Button>
        }
      />

      <section
        aria-label="Students summary"
        className="grid gap-4 sm:grid-cols-3"
      >
        <Card className="border-[#dce9f1] bg-[#f2f8fc] shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm font-semibold text-[#526a7a]">
                Total Students
              </p>
              {isLoading && !data ? (
                <Skeleton className="mt-2 h-9 w-14" />
              ) : (
                <p className="mt-1 text-3xl font-bold text-[#102c40]">
                  {error || !data ? "—" : summary.totalStudents}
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
                Active Students
              </p>
              {isLoading && !data ? (
                <Skeleton className="mt-2 h-9 w-14" />
              ) : (
                <p className="mt-1 text-3xl font-bold text-success">
                  {error || !data ? "—" : summary.activeStudents}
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
                Inactive Students
              </p>
              {isLoading && !data ? (
                <Skeleton className="mt-2 h-9 w-14" />
              ) : (
                <p className="mt-1 text-3xl font-bold text-[#102c40]">
                  {error || !data ? "—" : summary.inactiveStudents}
                </p>
              )}
            </div>
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#dceef7] text-[#086b98]">
              <UserX className="size-5" aria-hidden="true" />
            </div>
          </CardContent>
        </Card>
      </section>

      <Card className="border-border/70">
        <CardContent className="p-4">
          <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-xs">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search name, admission no, roll no..."
                className="h-9 pl-8 text-sm"
                aria-label="Search students"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Select
                value={selectedAcademicYearId ?? ""}
                onValueChange={handleAcademicYearChange}
                disabled={!data?.academicYears.length}
              >
                <SelectTrigger className="h-9 w-[170px] text-xs">
                  <SelectValue placeholder="Academic year">
                    {data?.academicYears.find(
                      (y) => y.id === selectedAcademicYearId,
                    )?.name ?? "Academic year"}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {(data?.academicYears ?? []).map((year) => (
                    <SelectItem key={year.id} value={year.id}>
                      {year.name}
                      {year.isCurrent ? " (Current)" : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={classFilter} onValueChange={handleClassChange}>
                <SelectTrigger className="h-9 w-[145px] text-xs">
                  <SelectValue placeholder="All classes">
                    {classFilter === "ALL"
                      ? "All classes"
                      : (data?.classes.find((c) => c.id === classFilter)
                          ?.name ?? "All classes")}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All classes</SelectItem>
                  {(data?.classes ?? []).map((cls) => (
                    <SelectItem key={cls.id} value={cls.id}>
                      {cls.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={sectionFilter}
                onValueChange={handleSectionChange}
                disabled={availableSections.length === 0}
              >
                <SelectTrigger className="h-9 w-[155px] text-xs">
                  <SelectValue placeholder="All sections">
                    {sectionFilter === "ALL"
                      ? "All sections"
                      : (availableSections.find((s) => s.id === sectionFilter)
                          ?.label ?? "All sections")}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All sections</SelectItem>
                  {availableSections.map((sec) => (
                    <SelectItem key={sec.id} value={sec.id}>
                      {sec.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={handleStatusChange}>
                <SelectTrigger className="h-9 w-[135px] text-xs">
                  <SelectValue placeholder="All statuses">
                    {statusFilter === "ALL"
                      ? "All statuses"
                      : statusLabel(statusFilter)}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All statuses</SelectItem>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="INACTIVE">Inactive</SelectItem>
                  <SelectItem value="TRANSFERRED">Transferred</SelectItem>
                  <SelectItem value="ALUMNI">Alumni</SelectItem>
                </SelectContent>
              </Select>

              {hasActiveFilters ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleResetFilters}
                  className="h-9 px-2.5 text-xs text-muted-foreground"
                >
                  <X className="mr-1 h-3.5 w-3.5" />
                  Clear
                </Button>
              ) : null}
            </div>
          </div>

          {error ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 py-10 text-center">
              <p className="text-sm font-medium text-destructive">{error}</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => void load()}
              >
                <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                Retry
              </Button>
            </div>
          ) : isLoading && !data ? (
            <div className="space-y-2">
              {Array.from({ length: 6 }).map((_, idx) => (
                <Skeleton key={idx} className="h-11 w-full" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <EmptyState
              icon={GraduationCap}
              title={
                hasActiveFilters
                  ? "No matching students"
                  : "No students registered yet"
              }
              description={
                hasActiveFilters
                  ? "Try adjusting your search or filter criteria."
                  : "Add your first student and enroll them into a class section."
              }
              action={
                hasActiveFilters ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleResetFilters}
                  >
                    Clear filters
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => {
                      setEditingStudent(null);
                      setStudentDialogOpen(true);
                    }}
                  >
                    <Plus className="mr-1.5 h-4 w-4" />
                    Add student
                  </Button>
                )
              }
            />
          ) : (
            <>
              <div className="overflow-x-auto rounded-md border border-border/70">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/40 hover:bg-muted/40">
                      <TableHead className="h-9 text-xs font-medium">
                        Admission No
                      </TableHead>
                      <TableHead className="h-9 text-xs font-medium">
                        Student Name
                      </TableHead>
                      <TableHead className="h-9 text-xs font-medium">
                        Class &amp; Section
                      </TableHead>
                      <TableHead className="h-9 text-xs font-medium">
                        Roll No
                      </TableHead>
                      <TableHead className="h-9 text-xs font-medium">
                        Status
                      </TableHead>
                      <TableHead className="h-9 w-[64px] text-right text-xs font-medium">
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((student) => {
                      const isActive = student.status === "ACTIVE";
                      return (
                        <TableRow key={student.id} className="h-11">
                          <TableCell className="py-2 font-mono text-xs font-medium text-foreground">
                            {student.admissionNo}
                          </TableCell>
                          <TableCell className="py-2 text-sm font-medium text-foreground">
                            {student.fullName}
                          </TableCell>
                          <TableCell className="py-2 text-xs text-muted-foreground">
                            {student.currentEnrollment ? (
                              <span className="text-foreground">
                                {student.currentEnrollment.className} ·{" "}
                                {student.currentEnrollment.sectionName}
                              </span>
                            ) : (
                              <span>Not enrolled</span>
                            )}
                          </TableCell>
                          <TableCell className="py-2 text-xs text-muted-foreground">
                            {student.currentEnrollment?.rollNumber ?? "—"}
                          </TableCell>
                          <TableCell className="py-2">
                            <Badge variant={statusBadgeVariant(student.status)}>
                              {statusLabel(student.status)}
                            </Badge>
                          </TableCell>
                          <TableCell className="py-2 text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger
                                render={
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-7 w-7"
                                    aria-label={`Actions for ${student.fullName}`}
                                  >
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                }
                              />
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem
                                  onSelect={() =>
                                    setViewingStudentId(student.id)
                                  }
                                >
                                  <Eye className="mr-2 h-3.5 w-3.5" />
                                  View details
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onSelect={() => {
                                    setEditingStudent(student);
                                    setStudentDialogOpen(true);
                                  }}
                                >
                                  <Pencil className="mr-2 h-3.5 w-3.5" />
                                  Edit student
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onSelect={() =>
                                    setStatusConfirmTarget({
                                      student,
                                      nextStatus: isActive
                                        ? "INACTIVE"
                                        : "ACTIVE",
                                    })
                                  }
                                >
                                  {isActive ? (
                                    <>
                                      <UserX className="mr-2 h-3.5 w-3.5 text-destructive" />
                                      Deactivate
                                    </>
                                  ) : (
                                    <>
                                      <UserCheck className="mr-2 h-3.5 w-3.5 text-emerald-600" />
                                      Reactivate
                                    </>
                                  )}
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-3 flex flex-col items-center justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
                <p>
                  Showing {startItem}–{endItem} of {pagination.totalItems}{" "}
                  students
                </p>
                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-8 px-2.5 text-xs"
                    disabled={pagination.page <= 1 || isLoading}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    <ChevronLeft className="mr-1 h-3.5 w-3.5" />
                    Previous
                  </Button>
                  <span className="px-2 font-medium text-foreground">
                    Page {pagination.page} of {pagination.totalPages}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-8 px-2.5 text-xs"
                    disabled={
                      pagination.page >= pagination.totalPages || isLoading
                    }
                    onClick={() =>
                      setPage((p) => Math.min(pagination.totalPages, p + 1))
                    }
                  >
                    Next
                    <ChevronRight className="ml-1 h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <StudentDialog
        open={studentDialogOpen}
        onOpenChange={setStudentDialogOpen}
        student={editingStudent}
        academicYears={data?.academicYears ?? []}
        defaultAcademicYearId={selectedAcademicYearId ?? null}
        initialClasses={data?.classes ?? []}
        onSubmit={handleStudentSubmit}
      />

      <StudentDetailDialog
        studentId={viewingStudentId}
        academicYearId={selectedAcademicYearId}
        onOpenChange={(open) => {
          if (!open) setViewingStudentId(null);
        }}
        onEdit={(student) => {
          setEditingStudent(student);
          setStudentDialogOpen(true);
        }}
        onToggleStatus={(student) => {
          setStatusConfirmTarget({
            student,
            nextStatus: student.status === "ACTIVE" ? "INACTIVE" : "ACTIVE",
          });
        }}
      />

      <ConfirmationDialog
        open={Boolean(statusConfirmTarget)}
        onOpenChange={(open) => {
          if (!open) setStatusConfirmTarget(null);
        }}
        variant={
          statusConfirmTarget?.nextStatus === "INACTIVE"
            ? "warning"
            : "positive"
        }
        title={
          statusConfirmTarget?.nextStatus === "INACTIVE"
            ? "Deactivate student?"
            : "Reactivate student?"
        }
        description={
          statusConfirmTarget?.nextStatus === "INACTIVE"
            ? `This will mark ${statusConfirmTarget.student.fullName} (${statusConfirmTarget.student.admissionNo}) as Inactive while preserving all historical enrollment records.`
            : `This will restore ${statusConfirmTarget?.student.fullName ?? ""} (${statusConfirmTarget?.student.admissionNo ?? ""}) to Active status.`
        }
        confirmLabel={
          statusConfirmTarget?.nextStatus === "INACTIVE"
            ? "Deactivate"
            : "Reactivate"
        }
        onConfirm={async () => {
          if (!statusConfirmTarget) return;
          await updateStudentStatus(
            statusConfirmTarget.student.id,
            statusConfirmTarget.nextStatus,
          );
          await load();
          return {
            toast: {
              title:
                statusConfirmTarget.nextStatus === "INACTIVE"
                  ? "Student deactivated"
                  : "Student reactivated",
              description: `${statusConfirmTarget.student.fullName} is now ${
                statusConfirmTarget.nextStatus === "ACTIVE"
                  ? "Active"
                  : "Inactive"
              }.`,
            },
          };
        }}
      />
    </div>
  );
}
