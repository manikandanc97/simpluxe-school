"use client";

import * as React from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DatePicker,
  formatIsoDateOnly,
  parseIsoDateOnly,
} from "@/components/shared/date-picker";
import { FormField } from "@/components/shared/form-field";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type {
  AcademicYearInput,
  AcademicYearItem,
} from "../lib/academic-years-api";

interface AcademicYearDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  academicYear: AcademicYearItem | null;
  onSubmit: (values: AcademicYearInput) => Promise<void>;
}

type Errors = Partial<
  Record<"name" | "startDate" | "endDate" | "form", string>
>;

export function AcademicYearDialog({
  open,
  onOpenChange,
  academicYear,
  onSubmit,
}: AcademicYearDialogProps) {
  const [values, setValues] = React.useState<AcademicYearInput>(() =>
    academicYear
      ? {
          name: academicYear.name,
          startDate: academicYear.startDate,
          endDate: academicYear.endDate,
          isCurrent: academicYear.isCurrent,
        }
      : { name: "", startDate: "", endDate: "", isCurrent: false },
  );
  const [errors, setErrors] = React.useState<Errors>({});
  const [isPending, setIsPending] = React.useState(false);

  function validate(): boolean {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Academic year name is required.";
    if (!values.startDate) next.startDate = "Start date is required.";
    if (!values.endDate) next.endDate = "End date is required.";
    if (
      values.startDate &&
      values.endDate &&
      values.endDate <= values.startDate
    ) {
      next.endDate = "End date must be after the start date.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!validate() || isPending) return;
    setIsPending(true);
    setErrors({});
    try {
      await onSubmit({ ...values, name: values.name.trim() });
      onOpenChange(false);
    } catch (error) {
      setErrors({
        form:
          error instanceof Error
            ? error.message
            : "The academic year could not be saved.",
      });
    } finally {
      setIsPending(false);
    }
  }

  const isEdit = academicYear !== null;
  const minEndDate = React.useMemo(() => {
    const start = parseIsoDateOnly(values.startDate);
    if (!start) return undefined;
    const nextDay = new Date(
      start.getFullYear(),
      start.getMonth(),
      start.getDate() + 1,
    );
    return formatIsoDateOnly(nextDay);
  }, [values.startDate]);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => !isPending && onOpenChange(next)}
    >
      <DialogContent className="w-[calc(100%-2rem)] gap-0 overflow-hidden p-0 sm:max-w-[500px]">
        <form onSubmit={handleSubmit} noValidate>
          <DialogHeader className="border-b border-border px-6 py-5 text-center sm:text-center">
            <DialogTitle className="text-xl font-bold text-foreground">
              {isEdit ? "Edit academic year" : "Create academic year"}
            </DialogTitle>
            <DialogDescription>
              Define a unique, non-overlapping academic period for this school.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 px-6 py-5">
            <FormField
              id="academic-year-name"
              label="Academic year"
              placeholder="e.g. 2026–2027"
              value={values.name}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  name: event.target.value,
                }))
              }
              error={errors.name}
              maxLength={60}
              required
              autoFocus
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <DatePicker
                id="academic-year-start"
                label="Start date"
                value={values.startDate}
                onChange={(nextDate) => {
                  setValues((current) => ({
                    ...current,
                    startDate: nextDate,
                  }));
                  setErrors((current) => ({
                    ...current,
                    startDate: undefined,
                    endDate: undefined,
                  }));
                }}
                error={errors.startDate}
                disabled={isPending}
                required
              />
              <DatePicker
                id="academic-year-end"
                label="End date"
                value={values.endDate}
                minDate={minEndDate}
                onChange={(nextDate) => {
                  setValues((current) => ({
                    ...current,
                    endDate: nextDate,
                  }));
                  setErrors((current) => ({
                    ...current,
                    endDate: undefined,
                  }));
                }}
                error={errors.endDate}
                disabled={isPending}
                required
              />
            </div>

            {!isEdit ? (
              <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/35 p-3.5">
                <Checkbox
                  id="academic-year-current"
                  checked={values.isCurrent}
                  onCheckedChange={(checked) =>
                    setValues((current) => ({
                      ...current,
                      isCurrent: checked === true,
                    }))
                  }
                />
                <div className="space-y-0.5">
                  <Label
                    htmlFor="academic-year-current"
                    className="text-sm font-semibold"
                  >
                    Set as current academic year
                  </Label>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    This will replace the current academic year for the school.
                  </p>
                </div>
              </div>
            ) : null}

            {errors.form ? (
              <Alert variant="destructive" role="alert">
                <AlertCircle className="size-4" />
                <AlertDescription>{errors.form}</AlertDescription>
              </Alert>
            ) : null}
          </div>

          <DialogFooter className="border-t border-border bg-muted/30 px-6 py-4">
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : null}
              {isPending
                ? "Saving..."
                : isEdit
                  ? "Save changes"
                  : "Create academic year"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
