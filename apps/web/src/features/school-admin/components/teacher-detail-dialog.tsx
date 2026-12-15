"use client";

import * as React from "react";
import { Hash, Mail, Phone } from "lucide-react";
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
import type {
  TeacherItem,
  TeacherMembershipStatus,
} from "../lib/teachers-api";

interface TeacherDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  teacher: TeacherItem | null;
}

function statusBadgeVariant(status: TeacherMembershipStatus) {
  if (status === "ACTIVE") return "default" as const;
  if (status === "SUSPENDED") return "destructive" as const;
  return "secondary" as const;
}

function statusLabel(status: TeacherMembershipStatus) {
  if (status === "ACTIVE") return "Active";
  if (status === "SUSPENDED") return "Inactive";
  return "Invited";
}

export function TeacherDetailDialog({
  open,
  onOpenChange,
  teacher,
}: TeacherDetailDialogProps) {
  if (!teacher) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] gap-0 overflow-hidden p-0 sm:max-w-[520px]">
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

        <div className="space-y-4 px-6 py-5">
          <div className="grid gap-3 rounded-lg border border-border bg-muted/20 p-4 sm:grid-cols-2">
            <div className="space-y-0.5">
              <p className="text-xs text-muted-foreground">Employee ID</p>
              <p className="flex items-center gap-1.5 font-mono text-sm font-medium text-foreground">
                <Hash className="size-3.5 text-muted-foreground" />
                {teacher.employeeId ?? "Not assigned"}
              </p>
            </div>
            <div className="space-y-0.5">
              <p className="text-xs text-muted-foreground">Phone number</p>
              <p className="text-sm font-medium text-foreground">
                {teacher.phone ?? "—"}
              </p>
            </div>
            <div className="space-y-0.5">
              <p className="text-xs text-muted-foreground">Authentication</p>
              <p className="text-sm font-medium text-foreground">
                Google Workspace / OAuth
              </p>
            </div>
            <div className="space-y-0.5">
              <p className="text-xs text-muted-foreground">Member since</p>
              <p className="text-sm font-medium text-foreground">
                {new Date(teacher.createdAt).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
        </div>

        <DialogFooter className="border-t border-border bg-muted/20 px-6 py-4">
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
  );
}
