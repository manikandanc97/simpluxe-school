"use client";

import * as React from "react";
import {
  Award,
  BookOpen,
  CalendarRange,
  Loader2,
  Mail,
  Phone,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import type { ClassItem } from "../lib/classes-api";
import {
  createTeacherAssignment,
  deleteTeacherAssignment,
  type TeacherAssignmentItem,
  type TeacherItem,
  type TeacherMembershipStatus,
} from "../lib/teachers-api";

interface TeacherDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  teacher: TeacherItem | null;
  academicYearName: string | null;
  classes: ClassItem[];
  onChanged: () => Promise<void>;
}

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

export function TeacherDetailDialog({
  open,
  onOpenChange,
  teacher,
  academicYearName,
  classes,
  onChanged,
}: TeacherDetailDialogProps) {
  const sectionOptions = React.useMemo(
    () =>
      classes.flatMap((cls) =>
        cls.sections.map((section) => ({
          id: section.id,
          label: `${cls.name} — Section ${section.name}`,
        })),
      ),
    [classes],
  );

  const [selectedSectionId, setSelectedSectionId] = React.useState(
    () => sectionOptions[0]?.id ?? "",
  );
  const [subjectName, setSubjectName] = React.useState("");
  const [isClassTeacher, setIsClassTeacher] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [assignError, setAssignError] = React.useState<string | null>(null);
  const [removingAssignment, setRemovingAssignment] =
    React.useState<TeacherAssignmentItem | null>(null);

  const effectiveSectionId = sectionOptions.some(
    (option) => option.id === selectedSectionId,
  )
    ? selectedSectionId
    : (sectionOptions[0]?.id ?? "");

  if (!teacher) return null;

  const isSuspended = teacher.membershipStatus === "SUSPENDED";

  async function handleAssign(event: React.FormEvent) {
    event.preventDefault();
    if (!teacher || !effectiveSectionId || isSubmitting || isSuspended) return;

    setIsSubmitting(true);
    setAssignError(null);
    try {
      await createTeacherAssignment(teacher.membershipId, {
        sectionId: effectiveSectionId,
        subjectName: subjectName.trim() ? subjectName.trim() : null,
        isClassTeacher,
      });
      toast.success("Section assigned", {
        description: `${teacher.fullName} has been assigned to the section.`,
      });
      setSubjectName("");
      setIsClassTeacher(false);
      await onChanged();
    } catch (error) {
      setAssignError(
        error instanceof Error
          ? error.message
          : "Unable to assign this section.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="w-[calc(100%-2rem)] gap-0 overflow-hidden p-0 sm:max-w-[620px]">
          <DialogHeader className="border-b border-border px-6 py-5 text-center sm:text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2">
                <DialogTitle className="text-xl font-bold text-foreground">
                  {teacher.fullName}
                </DialogTitle>
                <Badge variant={statusBadgeVariant(teacher.membershipStatus)}>
                  {statusLabel(teacher.membershipStatus)}
                </Badge>
              </div>
              <DialogDescription className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="size-3.5" />
                  {teacher.email}
                </span>
                {teacher.phone ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="size-3.5" />
                    {teacher.phone}
                  </span>
                ) : null}
              </DialogDescription>
            </div>
          </DialogHeader>

          <div className="max-h-[70vh] space-y-5 overflow-y-auto px-6 py-5">
            <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-3.5 py-2.5 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <CalendarRange className="size-4 text-primary" />
                <span>Academic year</span>
              </div>
              <span className="font-medium text-foreground">
                {academicYearName ?? "No academic year selected"}
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-foreground">
                  Assigned classes & sections ({teacher.assignments.length})
                </h3>
              </div>

              {teacher.assignments.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border bg-muted/20 px-4 py-6 text-center text-sm text-muted-foreground">
                  No class or section assignments for{" "}
                  {academicYearName ?? "this academic year"} yet.
                </div>
              ) : (
                <div className="divide-y divide-border rounded-lg border border-border">
                  {teacher.assignments.map((assignment) => (
                    <div
                      key={assignment.id}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium text-foreground">
                            {assignment.className} — Section{" "}
                            {assignment.sectionName}
                          </span>
                          {assignment.isClassTeacher ? (
                            <Badge variant="secondary" className="gap-1">
                              <Award className="size-3" />
                              Class Teacher
                            </Badge>
                          ) : null}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {assignment.subjectName
                            ? `Subject: ${assignment.subjectName}`
                            : "General / No specific subject"}
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        className="text-muted-foreground hover:text-destructive"
                        aria-label={`Remove ${assignment.className} Section ${assignment.sectionName}`}
                        onClick={() => setRemovingAssignment(assignment)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={handleAssign}
              className="space-y-3.5 rounded-lg border border-border bg-card p-4"
            >
              <div className="flex items-center gap-2">
                <BookOpen className="size-4 text-primary" />
                <h4 className="text-sm font-semibold text-foreground">
                  Assign to section
                </h4>
              </div>

              {isSuspended ? (
                <p className="text-xs text-destructive">
                  Suspended teachers cannot receive new section assignments.
                  Reactivate this teacher first.
                </p>
              ) : sectionOptions.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  No sections are available for{" "}
                  {academicYearName ?? "the selected academic year"}. Create
                  classes and sections first.
                </p>
              ) : (
                <>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="assign-section">Class & section</Label>
                      <Select
                        value={effectiveSectionId}
                        onValueChange={(value) =>
                          setSelectedSectionId(value ?? "")
                        }
                      >
                        <SelectTrigger id="assign-section">
                          <SelectValue placeholder="Select a section" />
                        </SelectTrigger>
                        <SelectContent>
                          {sectionOptions.map((option) => (
                            <SelectItem key={option.id} value={option.id}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="assign-subject">Subject (optional)</Label>
                      <Input
                        id="assign-subject"
                        placeholder="e.g. Mathematics"
                        value={subjectName}
                        onChange={(event) => setSubjectName(event.target.value)}
                        maxLength={80}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="assign-class-teacher"
                        checked={isClassTeacher}
                        onCheckedChange={(checked) =>
                          setIsClassTeacher(checked === true)
                        }
                      />
                      <Label
                        htmlFor="assign-class-teacher"
                        className="cursor-pointer text-sm font-normal text-foreground"
                      >
                        Designate as Class Teacher
                      </Label>
                    </div>

                    <Button
                      type="submit"
                      size="sm"
                      disabled={isSubmitting || !effectiveSectionId}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="size-4 animate-spin" />
                          Assigning...
                        </>
                      ) : (
                        <>
                          <Plus className="size-4" />
                          Add assignment
                        </>
                      )}
                    </Button>
                  </div>

                  {assignError ? (
                    <div
                      role="alert"
                      className="rounded-md border border-destructive/25 bg-destructive/10 px-3 py-2 text-xs text-destructive"
                    >
                      {assignError}
                    </div>
                  ) : null}
                </>
              )}
            </form>
          </div>

          <DialogFooter className="border-t border-border bg-muted/30 px-6 py-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmationDialog
        open={removingAssignment !== null}
        onOpenChange={(next) => !next && setRemovingAssignment(null)}
        variant="destructive"
        title="Remove section assignment"
        description={
          removingAssignment
            ? `Remove ${teacher.fullName} from ${removingAssignment.className} — Section ${removingAssignment.sectionName}${removingAssignment.subjectName ? ` (${removingAssignment.subjectName})` : ""}?`
            : ""
        }
        confirmLabel="Remove assignment"
        loadingLabel="Removing..."
        successToast={{
          title: "Assignment removed",
          description: "The section assignment has been removed.",
        }}
        onConfirm={async () => {
          if (!removingAssignment) return;
          await deleteTeacherAssignment(
            teacher.membershipId,
            removingAssignment.id,
          );
          setRemovingAssignment(null);
          await onChanged();
        }}
      />
    </>
  );
}
