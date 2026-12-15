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
import { FormField } from "@/components/shared/form-field";
import type {
  CreateParentInput,
  ParentItem,
  ParentRelationshipValue,
  SelectableStudentItem,
  UpdateParentInput,
} from "../lib/parents-api";

interface ParentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  parent: ParentItem | null;
  students: SelectableStudentItem[];
  onCreate: (values: CreateParentInput) => Promise<void>;
  onUpdate: (membershipId: string, values: UpdateParentInput) => Promise<void>;
}

type Errors = Partial<
  Record<"fullName" | "email" | "phone" | "studentId" | "form", string>
>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ParentDialog({
  open,
  onOpenChange,
  parent,
  students,
  onCreate,
  onUpdate,
}: ParentDialogProps) {
  const isEdit = parent !== null;
  const [fullName, setFullName] = React.useState(() => parent?.fullName ?? "");
  const [email, setEmail] = React.useState(() => parent?.email ?? "");
  const [phone, setPhone] = React.useState(() => parent?.phone ?? "");
  const [studentId, setStudentId] = React.useState<string>("NONE");
  const [relationship, setRelationship] =
    React.useState<ParentRelationshipValue>("GUARDIAN");
  const [isPrimary, setIsPrimary] = React.useState(false);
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
      if (isEdit && parent) {
        await onUpdate(parent.membershipId, {
          fullName: fullName.trim(),
          phone: normalizedPhone,
        });
      } else {
        await onCreate({
          fullName: fullName.trim(),
          email: email.trim().toLowerCase(),
          phone: normalizedPhone,
          ...(studentId !== "NONE"
            ? { studentId, relationship, isPrimary }
            : {}),
        });
      }
      onOpenChange(false);
    } catch (error) {
      setErrors({
        form:
          error instanceof Error
            ? error.message
            : "The parent account could not be saved.",
      });
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] gap-0 overflow-hidden p-0 sm:max-w-[500px]">
        <DialogHeader className="border-b border-border px-6 py-5 text-center sm:text-center">
          <DialogTitle className="text-xl font-bold text-foreground">
            {isEdit ? "Edit Parent" : "Add Parent"}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Update parent contact details. Google email identity cannot be changed."
              : "Provision a parent account with Google sign-in and optionally link their first child."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 px-6 py-5">
            {errors.form ? (
              <div
                role="alert"
                className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive"
              >
                {errors.form}
              </div>
            ) : null}

            <FormField
              id="parent-full-name"
              label="Full name"
              required
              error={errors.fullName}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Priya Sharma"
              disabled={isPending}
              autoFocus
            />

            <FormField
              id="parent-email"
              label="Google email"
              type="email"
              required={!isEdit}
              error={errors.email}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="parent@gmail.com"
              disabled={isEdit || isPending}
            />

            <FormField
              id="parent-phone"
              label="Phone number"
              type="tel"
              error={errors.phone}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Optional phone number"
              disabled={isPending}
            />

            {!isEdit ? (
              <div className="space-y-3 rounded-lg border border-border bg-muted/20 p-3.5">
                <p className="text-xs font-medium text-foreground">
                  Student Linking (Optional)
                </p>

                <div className="space-y-1.5">
                  <Label htmlFor="parent-student-select">Select student</Label>
                  <Select
                    value={studentId}
                    onValueChange={(value) => {
                      if (value) setStudentId(value);
                    }}
                    disabled={isPending}
                  >
                    <SelectTrigger id="parent-student-select">
                      <SelectValue placeholder="Choose a student" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="NONE">
                        Link student later
                      </SelectItem>
                      {students.map((student) => (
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

                {studentId !== "NONE" ? (
                  <div className="grid gap-3 sm:grid-cols-2 sm:items-end">
                    <div className="space-y-1.5">
                      <Label htmlFor="parent-relationship-select">
                        Relationship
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
                        <SelectTrigger id="parent-relationship-select">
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
                ) : null}
              </div>
            ) : null}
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
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-1.5 size-4 animate-spin" />
                  Saving...
                </>
              ) : isEdit ? (
                "Save Changes"
              ) : (
                "Add Parent"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
