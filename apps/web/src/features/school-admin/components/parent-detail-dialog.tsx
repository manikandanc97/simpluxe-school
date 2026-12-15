"use client";

import * as React from "react";
import { GraduationCap, Link2, Mail, Phone, Unlink } from "lucide-react";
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
  ParentItem,
  ParentLinkedStudentItem,
  ParentMembershipStatus,
  ParentRelationshipValue,
} from "../lib/parents-api";

interface ParentDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  parent: ParentItem | null;
  onOpenLinkStudent: (parent: ParentItem) => void;
  onRequestUnlink: (
    parent: ParentItem,
    link: ParentLinkedStudentItem,
  ) => void;
}

function statusBadgeVariant(status: ParentMembershipStatus) {
  if (status === "ACTIVE") return "default" as const;
  if (status === "SUSPENDED") return "destructive" as const;
  return "secondary" as const;
}

function statusLabel(status: ParentMembershipStatus) {
  if (status === "ACTIVE") return "Active";
  if (status === "SUSPENDED") return "Inactive";
  return "Invited";
}

function relationshipLabel(relationship: ParentRelationshipValue) {
  if (relationship === "MOTHER") return "Mother";
  if (relationship === "FATHER") return "Father";
  return "Guardian";
}

export function ParentDetailDialog({
  open,
  onOpenChange,
  parent,
  onOpenLinkStudent,
  onRequestUnlink,
}: ParentDetailDialogProps) {
  if (!parent) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] gap-0 overflow-hidden p-0 sm:max-w-[540px]">
        <DialogHeader className="border-b border-border px-6 py-5 text-center sm:text-center">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              <DialogTitle className="text-xl font-bold text-foreground">
                {parent.fullName}
              </DialogTitle>
              <Badge variant={statusBadgeVariant(parent.membershipStatus)}>
                {statusLabel(parent.membershipStatus)}
              </Badge>
            </div>
            <DialogDescription className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="size-3.5" />
                {parent.email}
              </span>
              {parent.phone ? (
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="size-3.5" />
                  {parent.phone}
                </span>
              ) : null}
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="space-y-4 px-6 py-5">
          <div className="grid gap-3 rounded-lg border border-border bg-muted/20 p-4 sm:grid-cols-3">
            <div className="space-y-0.5">
              <p className="text-xs text-muted-foreground">Authentication</p>
              <p className="text-sm font-medium text-foreground">
                Google OAuth
              </p>
            </div>
            <div className="space-y-0.5">
              <p className="text-xs text-muted-foreground">Phone</p>
              <p className="text-sm font-medium text-foreground">
                {parent.phone ?? "—"}
              </p>
            </div>
            <div className="space-y-0.5">
              <p className="text-xs text-muted-foreground">Member since</p>
              <p className="text-sm font-medium text-foreground">
                {new Date(parent.createdAt).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-foreground">
                Linked Students ({parent.linkedStudents.length})
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 text-xs"
                onClick={() => onOpenLinkStudent(parent)}
              >
                <Link2 className="mr-1.5 size-3.5" />
                Link Student
              </Button>
            </div>

            {parent.linkedStudents.length === 0 ? (
              <div className="rounded-lg border border-dashed border-border px-4 py-6 text-center text-xs text-muted-foreground">
                No students are currently linked to this parent.
              </div>
            ) : (
              <div className="max-h-60 space-y-2 overflow-y-auto pr-1">
                {parent.linkedStudents.map((link) => (
                  <div
                    key={link.linkId}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <GraduationCap className="size-3.5 shrink-0 text-muted-foreground" />
                        <span className="truncate text-sm font-medium text-foreground">
                          {link.fullName}
                        </span>
                        <Badge variant="outline" className="text-[11px]">
                          {relationshipLabel(link.relationship)}
                        </Badge>
                        {link.isPrimary ? (
                          <Badge variant="secondary" className="text-[11px]">
                            Primary
                          </Badge>
                        ) : null}
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Adm. {link.admissionNo}
                        {link.className
                          ? ` • ${link.className}${link.sectionName ? ` ${link.sectionName}` : ""}`
                          : " • Not enrolled"}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-8 shrink-0 px-2 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => onRequestUnlink(parent, link)}
                    >
                      <Unlink className="mr-1 size-3.5" />
                      Unlink
                    </Button>
                  </div>
                ))}
              </div>
            )}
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
