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
import type { ClassInput, ClassItem } from "../lib/classes-api";

interface ClassDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  classItem: ClassItem | null;
  defaultDisplayOrder: number;
  onSubmit: (values: ClassInput) => Promise<void>;
}

type Errors = Partial<Record<"name" | "displayOrder" | "form", string>>;

export function ClassDialog({
  open,
  onOpenChange,
  classItem,
  defaultDisplayOrder,
  onSubmit,
}: ClassDialogProps) {
  const [name, setName] = React.useState(() => classItem?.name ?? "");
  const [displayOrder, setDisplayOrder] = React.useState(() =>
    String(classItem?.displayOrder ?? defaultDisplayOrder),
  );
  const [errors, setErrors] = React.useState<Errors>({});
  const [isPending, setIsPending] = React.useState(false);

  function validate(): { valid: boolean; parsedOrder: number } {
    const next: Errors = {};
    const trimmedName = name.trim();
    if (!trimmedName) {
      next.name = "Class name is required.";
    } else if (trimmedName.length > 60) {
      next.name = "Class name must be 60 characters or fewer.";
    }

    const parsedOrder = Number(displayOrder);
    if (
      displayOrder.trim() === "" ||
      !Number.isInteger(parsedOrder) ||
      parsedOrder < 0 ||
      parsedOrder > 9999
    ) {
      next.displayOrder = "Display order must be a whole number from 0 to 9999.";
    }

    setErrors(next);
    return { valid: Object.keys(next).length === 0, parsedOrder };
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const { valid, parsedOrder } = validate();
    if (!valid || isPending) return;
    setIsPending(true);
    setErrors({});
    try {
      await onSubmit({
        name: name.trim(),
        displayOrder: parsedOrder,
      });
      onOpenChange(false);
    } catch (error) {
      setErrors({
        form:
          error instanceof Error
            ? error.message
            : "The class could not be saved.",
      });
    } finally {
      setIsPending(false);
    }
  }

  const isEdit = classItem !== null;

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => !isPending && onOpenChange(next)}
    >
      <DialogContent className="w-[calc(100%-2rem)] gap-0 overflow-hidden p-0 sm:max-w-[460px]">
        <form onSubmit={handleSubmit} noValidate>
          <DialogHeader className="border-b border-border px-6 py-5 text-center sm:text-center">
            <DialogTitle className="text-xl font-bold text-foreground">
              {isEdit ? "Edit class" : "Add class"}
            </DialogTitle>
            <DialogDescription>
              Define a class name and display order for your school structure.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 px-6 py-5">
            <FormField
              id="class-name"
              label="Class name"
              placeholder="e.g. Grade 1, Nursery, Class X"
              value={name}
              onChange={(event) => setName(event.target.value)}
              error={errors.name}
              maxLength={60}
              required
              autoFocus
            />

            <FormField
              id="class-display-order"
              label="Display order"
              type="number"
              min={0}
              max={9999}
              step={1}
              value={displayOrder}
              onChange={(event) => setDisplayOrder(event.target.value)}
              hint="Controls the order classes appear across the school."
              error={errors.displayOrder}
              required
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
                "Create class"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
