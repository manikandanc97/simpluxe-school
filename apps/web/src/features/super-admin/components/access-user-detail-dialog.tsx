"use client";

import {
  Building2,
  Calendar,
  Globe,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatSchoolDateLabel } from "../lib/schools-api";
import type { AccessUserRecord } from "../lib/super-admin-api";
import {
  ACCOUNT_STATUS_BADGE_MAP,
  getUserInitials,
  ROLE_BADGE_MAP,
} from "./access-roles-badges";

interface AccessUserDetailDialogProps {
  user: AccessUserRecord | null;
  isCurrentUser?: boolean;
  onClose: () => void;
}

export function AccessUserDetailDialog({
  user,
  isCurrentUser = false,
  onClose,
}: AccessUserDetailDialogProps) {
  const roleBadge = user ? ROLE_BADGE_MAP[user.role] : null;
  const statusBadge = user ? ACCOUNT_STATUS_BADGE_MAP[user.status] : null;

  return (
    <Dialog
      open={Boolean(user)}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <DialogContent className="flex max-h-[calc(100dvh-2rem)] w-full flex-col gap-0 overflow-hidden rounded-[14px] border border-[#e2e9ed] bg-white p-0 shadow-[0px_16px_40px_-12px_rgba(15,43,64,0.18)] ring-0 sm:max-w-[520px]">
        {user && roleBadge && statusBadge ? (
          <>
            <DialogHeader className="border-b border-[#e2e9ed] px-6 py-5 pr-12">
              <div className="flex items-start gap-3.5">
                <div
                  aria-hidden="true"
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-[10px] text-[14px] font-semibold",
                    user.role === "SUPER_ADMIN"
                      ? "bg-[#e3f2fa] text-[#086b98]"
                      : "bg-[#edf4f8] text-[#102c40]",
                  )}
                >
                  {getUserInitials(user.fullName)}
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <DialogTitle className="font-sans text-[18px] leading-snug font-semibold text-[#102c40]">
                      {user.fullName}
                    </DialogTitle>
                    {isCurrentUser ? (
                      <span className="inline-flex h-[20px] items-center rounded-full bg-[#e3f2fa] px-2 text-[11px] font-semibold text-[#086b98]">
                        Current session
                      </span>
                    ) : null}
                  </div>
                  <DialogDescription className="flex flex-wrap items-center gap-2 text-[13px] text-[#526a7a]">
                    <span
                      className={cn(
                        "inline-flex h-[22px] items-center rounded-[11px] px-2.5 text-[11px] font-semibold",
                        roleBadge.className,
                      )}
                    >
                      {roleBadge.label}
                    </span>
                    <span
                      className={cn(
                        "inline-flex h-[22px] items-center rounded-[11px] px-2.5 text-[11px] font-semibold",
                        statusBadge.className,
                      )}
                    >
                      {statusBadge.label}
                    </span>
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <dl className="divide-y divide-[#e2e9ed] px-6 py-2 text-[13px]">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="flex items-center gap-2 text-[#526a7a]">
                  <Mail className="size-4" aria-hidden="true" />
                  <span>Email</span>
                </dt>
                <dd className="font-medium text-[#102c40] break-all">
                  {user.email}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="flex items-center gap-2 text-[#526a7a]">
                  <Phone className="size-4" aria-hidden="true" />
                  <span>Phone</span>
                </dt>
                <dd className="font-medium text-[#102c40] tabular-nums">
                  {user.phone ?? "Not provided"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="flex items-center gap-2 text-[#526a7a]">
                  {user.schoolName ? (
                    <Building2 className="size-4" aria-hidden="true" />
                  ) : (
                    <Globe className="size-4" aria-hidden="true" />
                  )}
                  <span>Scope</span>
                </dt>
                <dd className="text-right font-medium text-[#102c40]">
                  {user.schoolName
                    ? `${user.schoolName} (${user.schoolCode})`
                    : "Platform-wide"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="flex items-center gap-2 text-[#526a7a]">
                  <ShieldCheck className="size-4" aria-hidden="true" />
                  <span>Platform Super Admin</span>
                </dt>
                <dd className="font-medium text-[#102c40]">
                  {user.isPlatformSuperAdmin ? "Yes" : "No"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="flex items-center gap-2 text-[#526a7a]">
                  <Calendar className="size-4" aria-hidden="true" />
                  <span>Created</span>
                </dt>
                <dd className="font-medium text-[#102c40]">
                  {formatSchoolDateLabel(user.createdAt)}
                </dd>
              </div>
            </dl>

            <DialogFooter className="border-t border-[#e2e9ed] px-6 py-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="rounded-[8px] border-[#e2e9ed] text-[13px] font-medium text-[#102c40]"
              >
                Close
              </Button>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
