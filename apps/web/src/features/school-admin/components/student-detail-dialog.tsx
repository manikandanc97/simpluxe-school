"use client";

import * as React from "react";
import { Calendar, GraduationCap, Hash, Pencil, UserCheck, UserX } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import {
  fetchStudent,
  type EnrollmentStatus,
  type StudentDetailItem,
  type StudentStatus,
} from "../lib/students-api";

interface StudentDetailDialogProps {
  studentId: string | null;
  academicYearId?: string;
  onOpenChange: (open: boolean) => void;
  onEdit: (student: StudentDetailItem) => void;
  onToggleStatus: (student: StudentDetailItem) => void;
}

function studentStatusBadgeVariant(status: StudentStatus) {
  if (status === "ACTIVE") return "default" as const;
  if (status === "INACTIVE") return "destructive" as const;
  return "secondary" as const;
}

function studentStatusLabel(status: StudentStatus) {
  if (status === "ACTIVE") return "Active";
  if (status === "INACTIVE") return "Inactive";
  if (status === "TRANSFERRED") return "Transferred";
  return "Alumni";
}

function enrollmentStatusLabel(status: EnrollmentStatus) {
  switch (status) {
    case "ACTIVE":
      return "Active";
    case "PROMOTED":
      return "Promoted";
    case "RETAINED":
      return "Retained";
    case "TRANSFERRED":
      return "Transferred";
    case "GRADUATED":
      return "Graduated";
    case "WITHDRAWN":
      return "Withdrawn";
  }
}

function formatDate(value: string | null | undefined): string {
  if (!value) return "—";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function StudentDetailDialog({
  studentId,
  academicYearId,
  onOpenChange,
  onEdit,
  onToggleStatus,
}: StudentDetailDialogProps) {
  const [state, setState] = React.useState<{
    loadedId: string | null;
    student: StudentDetailItem | null;
    error: string | null;
  }>({ loadedId: null, student: null, error: null });

  React.useEffect(() => {
    if (!studentId) return;

    const controller = new AbortController();
    fetchStudent(studentId, academicYearId, controller.signal)
      .then((res) => {
        setState({ loadedId: studentId, student: res, error: null });
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setState({
          loadedId: studentId,
          student: null,
          error:
            err instanceof Error
              ? err.message
              : "Student details could not be loaded.",
        });
      });

    return () => controller.abort();
  }, [studentId, academicYearId]);

  const isLoading = Boolean(studentId) && state.loadedId !== studentId;
  const student = state.loadedId === studentId ? state.student : null;
  const error = state.loadedId === studentId ? state.error : null;

  return (
    <Dialog open={Boolean(studentId)} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[580px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span>{student ? student.fullName : "Student details"}</span>
            {student ? (
              <Badge variant={studentStatusBadgeVariant(student.status)}>
                {studentStatusLabel(student.status)}
              </Badge>
            ) : null}
          </DialogTitle>
          <DialogDescription>
            Student profile and historical enrollment records.
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="space-y-3 py-2">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-28 w-full" />
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive"
          >
            {error}
          </div>
        ) : student ? (
          <div className="space-y-5">
            <div className="grid gap-3 rounded-lg border border-border/70 bg-muted/20 p-3.5 sm:grid-cols-2">
              <div className="space-y-0.5">
                <p className="text-xs text-muted-foreground">Admission no.</p>
                <p className="flex items-center gap-1.5 font-mono text-sm font-medium">
                  <Hash className="h-3.5 w-3.5 text-muted-foreground" />
                  {student.admissionNo}
                </p>
              </div>
              <div className="space-y-0.5">
                <p className="text-xs text-muted-foreground">Date of birth</p>
                <p className="flex items-center gap-1.5 text-sm font-medium">
                  <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                  {formatDate(student.dateOfBirth)}
                </p>
              </div>
              <div className="space-y-0.5">
                <p className="text-xs text-muted-foreground">
                  Current class &amp; section
                </p>
                <p className="flex items-center gap-1.5 text-sm font-medium">
                  <GraduationCap className="h-3.5 w-3.5 text-muted-foreground" />
                  {student.currentEnrollment
                    ? `${student.currentEnrollment.className} — Section ${student.currentEnrollment.sectionName}`
                    : "Not enrolled"}
                </p>
              </div>
              <div className="space-y-0.5">
                <p className="text-xs text-muted-foreground">Roll number</p>
                <p className="text-sm font-medium">
                  {student.currentEnrollment?.rollNumber ?? "—"}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Enrollment history
              </h3>
              {student.enrollments.length === 0 ? (
                <p className="rounded-md border border-dashed border-border p-3 text-xs text-muted-foreground">
                  No enrollment records found.
                </p>
              ) : (
                <div className="max-h-56 divide-y divide-border/70 overflow-y-auto rounded-lg border border-border/70">
                  {student.enrollments.map((enrollment) => (
                    <div
                      key={enrollment.id}
                      className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 text-xs"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2 font-medium text-foreground">
                          <span>
                            {enrollment.className} · Section{" "}
                            {enrollment.sectionName}
                          </span>
                          <Badge
                            variant={
                              enrollment.status === "ACTIVE"
                                ? "default"
                                : "secondary"
                            }
                            className="h-5 px-1.5 text-[10px]"
                          >
                            {enrollmentStatusLabel(enrollment.status)}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground">
                          {enrollment.academicYearName}
                          {enrollment.rollNumber
                            ? ` · Roll #${enrollment.rollNumber}`
                            : ""}
                        </p>
                      </div>
                      <div className="text-right text-muted-foreground">
                        <span>From {formatDate(enrollment.effectiveFrom)}</span>
                        {enrollment.effectiveTo ? (
                          <span className="block">
                            To {formatDate(enrollment.effectiveTo)}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : null}

        <DialogFooter className="gap-2 sm:justify-between">
          {student ? (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onOpenChange(false);
                onToggleStatus(student);
              }}
            >
              {student.status === "ACTIVE" ? (
                <>
                  <UserX className="mr-1.5 h-3.5 w-3.5" />
                  Deactivate
                </>
              ) : (
                <>
                  <UserCheck className="mr-1.5 h-3.5 w-3.5" />
                  Reactivate
                </>
              )}
            </Button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
            {student ? (
              <Button
                type="button"
                onClick={() => {
                  onOpenChange(false);
                  onEdit(student);
                }}
              >
                <Pencil className="mr-1.5 h-3.5 w-3.5" />
                Edit student
              </Button>
            ) : null}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
