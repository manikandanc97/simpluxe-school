"use client";

import * as React from "react";
import Link from "next/link";
import {
  BookOpen,
  CalendarRange,
  GraduationCap,
  Layers,
  LayoutGrid,
  MoreHorizontal,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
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
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { ClassDialog } from "./class-dialog";
import { SectionDialog } from "./section-dialog";
import {
  createClass,
  createSection,
  deleteClass,
  deleteSection,
  fetchClasses,
  updateClass,
  updateSection,
  type ClassInput,
  type ClassItem,
  type ClassesResponse,
  type SectionItem,
} from "../lib/classes-api";

export function ClassesView() {
  const [data, setData] = React.useState<ClassesResponse | null>(null);
  const [selectedAcademicYearId, setSelectedAcademicYearId] = React.useState<
    string | undefined
  >(undefined);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [classDialogOpen, setClassDialogOpen] = React.useState(false);
  const [editingClass, setEditingClass] = React.useState<ClassItem | null>(
    null,
  );
  const [deletingClass, setDeletingClass] = React.useState<ClassItem | null>(
    null,
  );

  const [sectionDialogState, setSectionDialogState] = React.useState<{
    open: boolean;
    targetClass: ClassItem | null;
    editingSection: SectionItem | null;
  }>({
    open: false,
    targetClass: null,
    editingSection: null,
  });
  const [deletingSection, setDeletingSection] = React.useState<{
    className: string;
    section: SectionItem;
  } | null>(null);

  const load = React.useCallback(
    async (academicYearId?: string, signal?: AbortSignal) => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetchClasses(academicYearId, signal);
        setData(response);
        setSelectedAcademicYearId(response.selectedAcademicYearId ?? undefined);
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
            : "Classes and sections could not be loaded.",
        );
      } finally {
        if (!signal?.aborted) setIsLoading(false);
      }
    },
    [],
  );

  React.useEffect(() => {
    const controller = new AbortController();
    fetchClasses(selectedAcademicYearId, controller.signal)
      .then((response) => {
        setData(response);
        setSelectedAcademicYearId(response.selectedAcademicYearId ?? undefined);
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
            : "Classes and sections could not be loaded.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });
    return () => controller.abort();
  }, [selectedAcademicYearId]);

  const academicYears = data?.academicYears ?? [];
  const selectedYear =
    academicYears.find((year) => year.id === data?.selectedAcademicYearId) ??
    null;
  const classes = data?.items ?? [];
  const hasAcademicYears = academicYears.length > 0;
  const nextDisplayOrder =
    classes.length > 0
      ? Math.max(...classes.map((item) => item.displayOrder)) + 1
      : 1;

  async function handleSaveClass(input: ClassInput) {
    if (editingClass) {
      await updateClass(editingClass.id, input);
      toast.success(`Class ${input.name} updated`);
    } else {
      await createClass(input);
      toast.success(`Class ${input.name} created`);
    }
    setEditingClass(null);
    await load(selectedAcademicYearId);
  }

  async function handleDeleteClass() {
    if (!deletingClass) return;
    const name = deletingClass.name;
    await deleteClass(deletingClass.id);
    setDeletingClass(null);
    await load(selectedAcademicYearId);
    return { toast: { title: `Class ${name} deleted` } };
  }

  async function handleSaveSection(values: {
    name: string;
    capacity: number | null;
  }) {
    if (!sectionDialogState.targetClass || !selectedYear) return;
    if (sectionDialogState.editingSection) {
      await updateSection(sectionDialogState.editingSection.id, values);
      toast.success(`Section ${values.name} updated`);
    } else {
      await createSection(sectionDialogState.targetClass.id, {
        academicYearId: selectedYear.id,
        name: values.name,
        capacity: values.capacity,
      });
      toast.success(
        `Section ${values.name} added to ${sectionDialogState.targetClass.name}`,
      );
    }
    setSectionDialogState({
      open: false,
      targetClass: null,
      editingSection: null,
    });
    await load(selectedAcademicYearId);
  }

  async function handleDeleteSection() {
    if (!deletingSection) return;
    const { section, className } = deletingSection;
    await deleteSection(section.id);
    setDeletingSection(null);
    await load(selectedAcademicYearId);
    return {
      toast: { title: `Section ${section.name} removed from ${className}` },
    };
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-[28px] font-bold tracking-tight text-[#102c40] sm:text-[32px]">
            Classes &amp; Sections
          </h1>
          <p className="text-[15px] text-[#526a7a]">
            Organize classes, sections, and seat capacities for each academic
            year.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {hasAcademicYears ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[#526a7a]">
                Academic year
              </span>
              <Select
                value={selectedYear?.id ?? ""}
                onValueChange={(value) => {
                  if (value && value !== selectedAcademicYearId) {
                    setIsLoading(true);
                    setError(null);
                    setSelectedAcademicYearId(value);
                  }
                }}
              >
                <SelectTrigger
                  aria-label="Select academic year"
                  className="h-9 min-w-[190px] bg-card"
                >
                  <SelectValue placeholder="Select academic year">
                    {selectedYear
                      ? `${selectedYear.name}${selectedYear.isCurrent ? " (Current)" : ""}`
                      : "Select academic year"}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent align="end">
                  {academicYears.map((year) => (
                    <SelectItem key={year.id} value={year.id}>
                      {year.name}
                      {year.isCurrent ? " (Current)" : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ) : null}

          <Button
            className="gap-2"
            disabled={!hasAcademicYears && !isLoading}
            onClick={() => {
              setEditingClass(null);
              setClassDialogOpen(true);
            }}
          >
            <Plus className="size-4" aria-hidden="true" />
            Add class
          </Button>
        </div>
      </div>

      <section
        aria-label="Classes and sections summary"
        className="grid gap-4 sm:grid-cols-3"
      >
        <Card className="border-[#dce9f1] bg-[#f2f8fc] shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm font-semibold text-[#526a7a]">
                Total classes
              </p>
              {isLoading ? (
                <Skeleton className="mt-2 h-9 w-14" />
              ) : (
                <p className="mt-1 text-3xl font-bold text-[#102c40]">
                  {data?.summary.totalClasses ?? 0}
                </p>
              )}
            </div>
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#dceef7] text-[#086b98]">
              <Layers className="size-5" aria-hidden="true" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#dce9f1] bg-[#f2f8fc] shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#526a7a]">
                {selectedYear
                  ? `Sections (${selectedYear.name})`
                  : "Total sections"}
              </p>
              {isLoading ? (
                <Skeleton className="mt-2 h-9 w-14" />
              ) : (
                <p className="mt-1 text-3xl font-bold text-[#102c40]">
                  {data?.summary.totalSections ?? 0}
                </p>
              )}
            </div>
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#dceef7] text-[#086b98]">
              <LayoutGrid className="size-5" aria-hidden="true" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#d5e9de] bg-[#f2faf6] shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm font-semibold text-[#526a7a]">
                Enrolled students
              </p>
              {isLoading ? (
                <Skeleton className="mt-2 h-9 w-16" />
              ) : (
                <p className="mt-1 text-3xl font-bold text-success">
                  {data?.summary.totalEnrolledStudents ?? 0}
                </p>
              )}
            </div>
            <div className="flex size-11 items-center justify-center rounded-xl bg-success/10 text-success">
              <GraduationCap className="size-5" aria-hidden="true" />
            </div>
          </CardContent>
        </Card>
      </section>

      {error ? (
        <div
          role="alert"
          className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card px-6 text-center shadow-sm"
        >
          <p className="font-semibold text-destructive">
            Unable to load classes and sections
          </p>
          <p className="max-w-md text-sm text-muted-foreground">{error}</p>
          <Button
            variant="outline"
            onClick={() => void load(selectedAcademicYearId)}
          >
            <RefreshCw className="size-4" />
            Try again
          </Button>
        </div>
      ) : isLoading ? (
        <div
          className="space-y-4"
          aria-label="Loading classes and sections"
        >
          {Array.from({ length: 3 }).map((_, index) => (
            <Card key={index} className="overflow-hidden border-border shadow-sm">
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <div className="space-y-2">
                  <Skeleton className="h-5 w-36" />
                  <Skeleton className="h-4 w-48" />
                </div>
                <Skeleton className="h-8 w-28" />
              </div>
              <div className="space-y-3 p-5">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            </Card>
          ))}
        </div>
      ) : !hasAcademicYears ? (
        <EmptyState
          icon={CalendarRange}
          title="Create an academic year first"
          description="Classes and sections are organized by academic year. Set up your first academic year before adding classes and sections."
          action={
            <Button render={<Link href="/school-admin/academic-years" />}>
              <CalendarRange className="size-4" aria-hidden="true" />
              Go to Academic Years
            </Button>
          }
        />
      ) : classes.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No classes yet"
          description="Create your first class (for example, Nursery, Grade 1, or Class X) and then add sections for this academic year."
          action={
            <Button
              onClick={() => {
                setEditingClass(null);
                setClassDialogOpen(true);
              }}
            >
              <Plus className="size-4" aria-hidden="true" />
              Add first class
            </Button>
          }
        />
      ) : (
        <section
          aria-label="Classes and associated sections"
          className="space-y-5"
        >
          {classes.map((cls) => (
            <Card
              key={cls.id}
              className="overflow-hidden border-border/80 bg-card shadow-xs"
            >
              <div className="flex items-center justify-between gap-4 border-b border-border/70 bg-card px-5 py-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary ring-1 ring-primary/15"
                  >
                    <GraduationCap className="size-5" />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate text-base font-semibold tracking-tight text-foreground sm:text-lg">
                        {cls.name}
                      </h2>
                      <Badge
                        variant="secondary"
                        className="border border-primary/15 bg-secondary text-[11px] font-medium text-primary"
                      >
                        Order {cls.displayOrder}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground sm:text-sm">
                      {cls.sectionCount}{" "}
                      {cls.sectionCount === 1 ? "section" : "sections"} ·{" "}
                      {cls.enrolledStudentCount}{" "}
                      {cls.enrolledStudentCount === 1 ? "student" : "students"}
                    </p>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Actions for ${cls.name}`}
                        className="shrink-0 text-muted-foreground hover:text-foreground"
                      />
                    }
                  >
                    <MoreHorizontal className="size-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-44">
                    <DropdownMenuItem
                      onClick={() => {
                        setEditingClass(cls);
                        setClassDialogOpen(true);
                      }}
                    >
                      <Pencil className="size-4" />
                      Edit class
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={() => setDeletingClass(cls)}
                    >
                      <Trash2 className="size-4" />
                      Delete class
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <CardContent className="p-5">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {cls.sections.map((section) => {
                    const capacity = section.capacity;
                    const enrolled = section.enrolledStudentCount;
                    const occupancyPct =
                      capacity && capacity > 0
                        ? Math.min(
                            100,
                            Math.round((enrolled / capacity) * 100),
                          )
                        : 0;

                    return (
                      <div
                        key={section.id}
                        className="flex min-h-[126px] flex-col justify-between gap-3 rounded-xl border border-border/80 bg-background/40 p-4 transition-colors hover:border-primary/30 hover:bg-card"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="truncate text-sm font-semibold text-foreground">
                            Section {section.name}
                          </h3>

                          <DropdownMenu>
                            <DropdownMenuTrigger
                              render={
                                <Button
                                  variant="ghost"
                                  size="icon-xs"
                                  aria-label={`Actions for section ${section.name} in ${cls.name}`}
                                  className="shrink-0 text-muted-foreground hover:text-foreground"
                                />
                              }
                            >
                              <MoreHorizontal className="size-4" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-40">
                              <DropdownMenuItem
                                onClick={() =>
                                  setSectionDialogState({
                                    open: true,
                                    targetClass: cls,
                                    editingSection: section,
                                  })
                                }
                              >
                                <Pencil className="size-4" />
                                Edit section
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                variant="destructive"
                                onClick={() =>
                                  setDeletingSection({
                                    className: cls.name,
                                    section,
                                  })
                                }
                              >
                                <Trash2 className="size-4" />
                                Delete section
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>

                        <div className="space-y-2.5">
                          <div className="text-sm tabular-nums">
                            <span className="text-lg font-bold text-foreground">
                              {enrolled}
                            </span>
                            {capacity !== null ? (
                              <span className="text-muted-foreground">
                                {" "}
                                / {capacity}
                              </span>
                            ) : null}
                          </div>

                          {capacity !== null ? (
                            <Progress
                              value={occupancyPct}
                              aria-label={`Section ${section.name} occupancy`}
                              className="gap-0 [&_[data-slot=progress-track]]:h-1.5"
                            />
                          ) : (
                            <div className="h-1.5 w-full rounded-full bg-muted" />
                          )}

                          <p className="text-xs text-muted-foreground">
                            {capacity !== null
                              ? "Students"
                              : "Students · No seat limit"}
                          </p>
                        </div>
                      </div>
                    );
                  })}

                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() =>
                      setSectionDialogState({
                        open: true,
                        targetClass: cls,
                        editingSection: null,
                      })
                    }
                    className="flex h-auto min-h-[126px] w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-primary/35 bg-secondary/45 p-4 text-primary transition-colors hover:border-primary/60 hover:bg-secondary/80 hover:text-primary"
                  >
                    <Plus className="size-4" aria-hidden="true" />
                    <span className="text-sm font-medium">Add section</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>
      )}

      <ClassDialog
        key={`${editingClass?.id ?? "new"}-${classDialogOpen ? "open" : "closed"}`}
        open={classDialogOpen}
        onOpenChange={(open) => {
          setClassDialogOpen(open);
          if (!open) setEditingClass(null);
        }}
        classItem={editingClass}
        defaultDisplayOrder={nextDisplayOrder}
        onSubmit={handleSaveClass}
      />

      <SectionDialog
        key={`${sectionDialogState.targetClass?.id ?? "none"}-${sectionDialogState.editingSection?.id ?? "new"}-${sectionDialogState.open ? "open" : "closed"}`}
        open={sectionDialogState.open}
        onOpenChange={(open) => {
          if (!open) {
            setSectionDialogState({
              open: false,
              targetClass: null,
              editingSection: null,
            });
          }
        }}
        classNameLabel={sectionDialogState.targetClass?.name ?? "Class"}
        academicYearLabel={selectedYear?.name ?? "Academic Year"}
        section={sectionDialogState.editingSection}
        onSubmit={handleSaveSection}
      />

      <ConfirmationDialog
        open={deletingClass !== null}
        onOpenChange={(open) => !open && setDeletingClass(null)}
        title={`Delete ${deletingClass?.name ?? "class"}?`}
        description="This is permanent. Classes that still have sections in any academic year cannot be deleted."
        confirmLabel="Delete class"
        loadingLabel="Deleting..."
        variant="destructive"
        typedConfirmation={
          deletingClass ? { value: deletingClass.name } : undefined
        }
        onConfirm={handleDeleteClass}
        errorToastTitle="Class could not be deleted"
      />

      <ConfirmationDialog
        open={deletingSection !== null}
        onOpenChange={(open) => !open && setDeletingSection(null)}
        title={`Delete section ${deletingSection?.section.name ?? ""}?`}
        description={`Remove section ${deletingSection?.section.name ?? ""} from ${deletingSection?.className ?? "this class"} for ${selectedYear?.name ?? "this academic year"}. Sections with enrolled students or teacher assignments cannot be deleted.`}
        confirmLabel="Delete section"
        loadingLabel="Deleting..."
        variant="destructive"
        onConfirm={handleDeleteSection}
        errorToastTitle="Section could not be deleted"
      />
    </div>
  );
}
