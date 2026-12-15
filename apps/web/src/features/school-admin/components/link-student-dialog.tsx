"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type {
  LinkParentStudentInput,
  ParentItem,
  ParentRelationshipValue,
  SelectableStudentItem,
} from "../lib/parents-api";

interface LinkStudentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  parent: ParentItem | null;
  students: SelectableStudentItem[];
  onLink: (
    membershipId: string,
    values: LinkParentStudentInput,
  ) => Promise<void>;
}

export function LinkStudentDialog({
  open,
  onOpenChange,
  parent,
  students,
  onLink,
}: LinkStudentDialogProps) {
  const availableStudents = React.useMemo(() => {
    if (!parent) return students;
    const linkedIds = new Set(parent.linkedStudents.map((s) => s.studentId));
    return students.filter((student) => !linkedIds.has(student.id));
  }, [parent, students]);

  const [studentId, setStudentId] = React.useState(
    () => availableStudents[0]?.id ?? "",
  );
  const [relationship, setRelationship] =
    React.useState<ParentRelationshipValue>("GUARDIAN");
  const [isPrimary, setIsPrimary] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [isPending, setIsPending] = React.useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!parent || isPending) return;
    if (!studentId) {
      setError("Please select a student to link.");
      return;
    }

    setIsPending(true);
    setError(null);
    try {
      await onLink(parent.membershipId, {
        studentId,
        relationship,
        isPrimary,
      });
      onOpenChange(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not link student.",
      );
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] gap-0 overflow-hidden p-0 sm:max-w-[460px]">
        <DialogHeader className="border-b border-border px-6 py-5 text-center sm:text-center">
          <DialogTitle className="text-xl font-bold text-foreground">
            Link Student
          </DialogTitle>
          <DialogDescription>
            {parent
              ? `Link a student to ${parent.fullName}.`
              : "Link a student to this parent account."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 px-6 py-5">
            {error ? (
              <div
                role="alert"
                className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive"
              >
                {error}
              </div>
            ) : null}

            {availableStudents.length === 0 ? (
              <p className="rounded-lg border border-border bg-muted/20 px-4 py-3 text-center text-xs text-muted-foreground">
                All students in this school are already linked to this parent, or
                no students exist yet.
              </p>
            ) : (
              <>
                <div className="space-y-1.5">
                  <Label htmlFor="link-student-select">
                    Student <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={studentId}
                    onValueChange={(value) => {
                      if (value) setStudentId(value);
                    }}
                    disabled={isPending}
                  >
                    <SelectTrigger id="link-student-select">
                      <SelectValue placeholder="Choose a student" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableStudents.map((student) => (
                        <SelectItem key={student.id} value={student.id}>
                          {student.fullName} ({student.admissionNo})
                          {student.className
                            ? ` — ${student.className}${student.sectionName ? ` ${student.sectionName}` : ""}`
                            : ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 sm:items-end">
                  <div className="space-y-1.5">
                    <Label htmlFor="link-relationship-select">
                      Relationship <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={relationship}
                      onValueChange={(value) => {
                        if (value) {
                          setRelationship(value as ParentRelationshipValue);
                        }
                      }}
                      disabled={isPending}
                    >
                      <SelectTrigger id="link-relationship-select">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="MOTHER">Mother</SelectItem>
                        <SelectItem value="FATHER">Father</SelectItem>
                        <SelectItem value="GUARDIAN">Guardian</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <label className="flex h-9 cursor-pointer items-center gap-2 rounded-md border border-input bg-background px-3 text-xs font-medium text-foreground">
                    <Checkbox
                      checked={isPrimary}
                      onCheckedChange={(checked) =>
                        setIsPrimary(checked === true)
                      }
                      disabled={isPending}
                    />
                    Primary guardian
                  </label>
                </div>
              </>
            )}
          </div>

          <DialogFooter className="border-t border-border bg-muted/20 px-6 py-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending || availableStudents.length === 0}
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-1.5 size-4 animate-spin" />
                  Linking...
                </>
              ) : (
                "Link Student"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
