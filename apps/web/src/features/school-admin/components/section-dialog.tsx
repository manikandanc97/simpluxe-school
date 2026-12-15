"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FormField } from "@/components/shared/form-field";
import type { SectionItem } from "../lib/classes-api";

interface SectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  classNameLabel: string;
  academicYearLabel: string;
  section: SectionItem | null;
  onSubmit: (values: { name: string; capacity: number | null }) => Promise<void>;
}

type Errors = Partial<Record<"name" | "capacity" | "form", string>>;

export function SectionDialog({
  open,
  onOpenChange,
  classNameLabel,
  academicYearLabel,
  section,
  onSubmit,
}: SectionDialogProps) {
  const [name, setName] = React.useState(() => section?.name ?? "");
  const [capacity, setCapacity] = React.useState(() =>
    section?.capacity !== null && section?.capacity !== undefined
      ? String(section.capacity)
      : "",
  );
  const [errors, setErrors] = React.useState<Errors>({});
  const [isPending, setIsPending] = React.useState(false);

  function validate(): { valid: boolean; parsedCapacity: number | null } {
    const next: Errors = {};
    const trimmedName = name.trim();
    if (!trimmedName) {
      next.name = "Section name is required.";
    } else if (trimmedName.length > 40) {
      next.name = "Section name must be 40 characters or fewer.";
    }

    let parsedCapacity: number | null = null;
    const trimmedCapacity = capacity.trim();
    if (trimmedCapacity !== "") {
      const numeric = Number(trimmedCapacity);
      if (!Number.isInteger(numeric) || numeric < 1 || numeric > 500) {
        next.capacity = "Capacity must be a whole number between 1 and 500.";
      } else if (section && numeric < section.enrolledStudentCount) {
        next.capacity = `Capacity cannot be less than ${section.enrolledStudentCount} enrolled students.`;
      } else {
        parsedCapacity = numeric;
      }
    }

    setErrors(next);
    return { valid: Object.keys(next).length === 0, parsedCapacity };
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const { valid, parsedCapacity } = validate();
    if (!valid || isPending) return;
    setIsPending(true);
    setErrors({});
    try {
      await onSubmit({
        name: name.trim(),
        capacity: parsedCapacity,
      });
      onOpenChange(false);
    } catch (error) {
      setErrors({
        form:
          error instanceof Error
            ? error.message
            : "The section could not be saved.",
      });
    } finally {
      setIsPending(false);
    }
  }

  const isEdit = section !== null;

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => !isPending && onOpenChange(next)}
    >
      <DialogContent className="w-[calc(100%-2rem)] gap-0 overflow-hidden p-0 sm:max-w-[460px]">
        <form onSubmit={handleSubmit} noValidate>
          <DialogHeader className="border-b border-border px-6 py-5 text-center sm:text-center">
            <DialogTitle className="text-xl font-bold text-foreground">
              {isEdit ? "Edit section" : "Add section"}
            </DialogTitle>
            <DialogDescription>
              {classNameLabel} · {academicYearLabel}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 px-6 py-5">
            <FormField
              id="section-name"
              label="Section name"
              placeholder="e.g. A, B, Rose, Lotus"
              value={name}
              onChange={(event) => setName(event.target.value)}
              error={errors.name}
              maxLength={40}
              required
              autoFocus
            />

            <FormField
              id="section-capacity"
              label="Seat capacity (optional)"
              type="number"
              min={1}
              max={500}
              step={1}
              placeholder="Leave blank for no limit"
              value={capacity}
              onChange={(event) => setCapacity(event.target.value)}
              hint="Maximum number of students for this section."
              error={errors.capacity}
            />

            {errors.form ? (
              <div
                role="alert"
                className="rounded-lg border border-destructive/25 bg-destructive/10 px-3 py-2 text-sm text-destructive"
              >
                {errors.form}
              </div>
            ) : null}
          </div>

          <DialogFooter className="border-t border-border bg-muted/30 px-6 py-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Saving...
                </>
              ) : isEdit ? (
                "Save changes"
              ) : (
                "Create section"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
