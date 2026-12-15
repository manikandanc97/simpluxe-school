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
import type {
  CreateTeacherInput,
  TeacherItem,
  UpdateTeacherInput,
} from "../lib/teachers-api";

interface TeacherDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  teacher: TeacherItem | null;
  onCreate: (values: CreateTeacherInput) => Promise<void>;
  onUpdate: (membershipId: string, values: UpdateTeacherInput) => Promise<void>;
}

type Errors = Partial<
  Record<"fullName" | "employeeId" | "email" | "phone" | "form", string>
>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function TeacherDialog({
  open,
  onOpenChange,
  teacher,
  onCreate,
  onUpdate,
}: TeacherDialogProps) {
  const isEdit = teacher !== null;
  const [fullName, setFullName] = React.useState(() => teacher?.fullName ?? "");
  const [employeeId, setEmployeeId] = React.useState(
    () => teacher?.employeeId ?? "",
  );
  const [email, setEmail] = React.useState(() => teacher?.email ?? "");
  const [phone, setPhone] = React.useState(() => teacher?.phone ?? "");
  const [errors, setErrors] = React.useState<Errors>({});
  const [isPending, setIsPending] = React.useState(false);

  function validate(): boolean {
    const next: Errors = {};
    const trimmedName = fullName.trim();
    if (trimmedName.length < 2) {
      next.fullName = "Full name must be at least 2 characters.";
    } else if (trimmedName.length > 120) {
      next.fullName = "Full name must be 120 characters or fewer.";
    }

    const trimmedEmployeeId = employeeId.trim();
    if (!isEdit && trimmedEmployeeId.length === 0) {
      next.employeeId = "Employee ID is required.";
    } else if (trimmedEmployeeId.length > 64) {
      next.employeeId = "Employee ID must be 64 characters or fewer.";
    }

    if (!isEdit) {
      const trimmedEmail = email.trim().toLowerCase();
      if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
        next.email = "Enter a valid Google email address.";
      } else if (trimmedEmail.length > 254) {
        next.email = "Email address is too long.";
      }
    }

    const trimmedPhone = phone.trim();
    if (trimmedPhone.length > 32) {
      next.phone = "Phone number must be 32 characters or fewer.";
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
      const normalizedPhone = phone.trim() ? phone.trim() : null;
      const trimmedEmployeeId = employeeId.trim();
      if (isEdit && teacher) {
        await onUpdate(teacher.membershipId, {
          fullName: fullName.trim(),
          ...(trimmedEmployeeId ? { employeeId: trimmedEmployeeId } : {}),
          phone: normalizedPhone,
        });
      } else {
        await onCreate({
          fullName: fullName.trim(),
          employeeId: trimmedEmployeeId,
          email: email.trim().toLowerCase(),
          phone: normalizedPhone,
        });
      }
      onOpenChange(false);
    } catch (error) {
      setErrors({
        form:
          error instanceof Error
            ? error.message
            : "The teacher could not be saved.",
      });
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => !isPending && onOpenChange(next)}
    >
      <DialogContent className="w-[calc(100%-2rem)] gap-0 overflow-hidden p-0 sm:max-w-[460px]">
        <form onSubmit={handleSubmit} noValidate>
          <DialogHeader className="border-b border-border px-6 py-5 text-center sm:text-center">
            <DialogTitle className="text-xl font-bold text-foreground">
              {isEdit ? "Edit teacher" : "Add teacher"}
            </DialogTitle>
            <DialogDescription>
              {isEdit
                ? "Update the teacher's profile details."
                : "Provision a teacher account with free Google sign-in access."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 px-6 py-5">
            <FormField
              id="teacher-full-name"
              label="Full name"
              placeholder="e.g. Anita Sharma"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              error={errors.fullName}
              maxLength={120}
              required
              autoFocus
            />

            <FormField
              id="teacher-employee-id"
              label="Employee ID"
              placeholder="e.g. TCH-2026-001"
              value={employeeId}
              onChange={(event) => setEmployeeId(event.target.value)}
              error={errors.employeeId}
              hint={
                isEdit && !teacher?.employeeId
                  ? "Optional for existing teachers without an assigned Employee ID."
                  : "Unique within this school."
              }
              maxLength={64}
              required={!isEdit}
            />

            <FormField
              id="teacher-email"
              label="Google email"
              type="email"
              placeholder="teacher@gmail.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              error={errors.email}
              hint={
                isEdit
                  ? "Google sign-in email cannot be changed after provisioning."
                  : "Used for free Google sign-in to the Teacher workspace."
              }
              maxLength={254}
              disabled={isEdit}
              required={!isEdit}
            />

            <FormField
              id="teacher-phone"
              label="Phone number"
              type="tel"
              placeholder="e.g. +91 98765 43210"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              error={errors.phone}
              hint="Optional contact number for school administration."
              maxLength={32}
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
                "Add teacher"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
