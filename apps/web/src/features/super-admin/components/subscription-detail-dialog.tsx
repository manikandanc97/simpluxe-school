"use client";

import Link from "next/link";
import { ArrowUpRight, Building2, Calendar, IndianRupee } from "lucide-react";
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
import type { SchoolStatus } from "../lib/schools-api";
import type { SubscriptionSchoolItem } from "../lib/super-admin-api";

const SCHOOL_STATUS_BADGE_MAP: Record<
  SchoolStatus,
  { label: string; className: string }
> = {
  ACTIVE: {
    label: "Active",
    className: "bg-[#e8f5ef] text-[#187653]",
  },
  SUSPENDED: {
    label: "Suspended",
    className: "bg-amber-50 text-amber-700",
  },
  ARCHIVED: {
    label: "Archived",
    className: "bg-[#edf1f4] text-[#526a7a]",
  },
};

interface SubscriptionDetailDialogProps {
  subscription: SubscriptionSchoolItem | null;
  ratePerStudentInr: number;
  onClose: () => void;
}

export function SubscriptionDetailDialog({
  subscription,
  ratePerStudentInr,
  onClose,
}: SubscriptionDetailDialogProps) {
  const statusStyle = subscription
    ? SCHOOL_STATUS_BADGE_MAP[subscription.schoolStatus]
    : null;

  return (
    <Dialog
      open={Boolean(subscription)}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <DialogContent className="flex max-h-[calc(100dvh-2rem)] w-full flex-col gap-0 overflow-hidden rounded-[14px] border border-[#e2e9ed] bg-white p-0 shadow-[0px_16px_40px_-12px_rgba(15,43,64,0.18)] ring-0 sm:max-w-[600px]">
        {subscription && statusStyle ? (
          <>
            <DialogHeader className="border-b border-[#e2e9ed] px-6 py-5 pr-12">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 items-start gap-3">
                  <div
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#e3f2fa] text-[#086b98]"
                  >
                    <Building2 className="size-5" strokeWidth={1.85} />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <DialogTitle className="font-sans text-[18px] leading-snug font-semibold text-[#102c40]">
                      {subscription.schoolName}
                    </DialogTitle>
                    <DialogDescription className="text-[13px] text-[#526a7a]">
                      {subscription.schoolCode} · {subscription.city || "—"}
                    </DialogDescription>
                  </div>
                </div>
                <span
                  className={cn(
                    "inline-flex h-[26px] shrink-0 items-center self-start rounded-[13px] px-3 text-[12px] font-semibold",
                    statusStyle.className,
                  )}
                >
                  {statusStyle.label}
                </span>
              </div>
            </DialogHeader>

            <div className="space-y-5 overflow-y-auto px-6 py-5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-[12px] border border-[#dce9f1] bg-[#f2f8fc] p-4">
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-[#526a7a]">
                    <IndianRupee className="size-3.5 text-[#086b98]" />
                    <span>Estimated subscription value</span>
                  </div>
                  <p className="mt-2 text-[24px] leading-none font-semibold text-[#102c40] tabular-nums">
                    ₹
                    {subscription.estimatedAnnualPlanInr.toLocaleString(
                      "en-IN",
                    )}
                  </p>
                  <p className="mt-1.5 text-[12px] text-[#526a7a] tabular-nums">
                    {subscription.schoolStatus === "ACTIVE"
                      ? `${subscription.studentCount.toLocaleString("en-IN")} eligible students × ₹${ratePerStudentInr}`
                      : "Inactive school (₹0 estimate)"}
                  </p>
                </div>

                <div className="rounded-[12px] border border-[#e2e9ed] bg-[#f9fbfc] p-4">
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-[#526a7a]">
                    <Calendar className="size-3.5 text-[#526a7a]" />
                    <span>Academic year</span>
                  </div>
                  <p className="mt-2 text-[18px] leading-none font-semibold text-[#102c40] tabular-nums">
                    {subscription.academicYear ?? "Not configured"}
                  </p>
                  <p className="mt-1.5 text-[12px] text-[#526a7a] tabular-nums">
                    {subscription.studentCount.toLocaleString("en-IN")} eligible{" "}
                    {subscription.studentCount === 1 ? "student" : "students"}
                  </p>
                </div>
              </div>

              <div className="rounded-[10px] border border-[#edf2f6] bg-[#f6f9fb] px-4 py-3 text-[12px] leading-relaxed text-[#526a7a]">
                Parents will pay Simpluxe directly. Invoicing and payment
                collection are not enabled yet, so this view shows an estimate
                only and not collected revenue.
              </div>
            </div>

            <DialogFooter className="border-t border-[#e2e9ed] px-6 py-4 sm:justify-between">
              <Button
                nativeButton={false}
                render={
                  <Link
                    href={`/super-admin/schools/${subscription.schoolId}`}
                  />
                }
                variant="outline"
                className="gap-1.5 rounded-[8px] border-[#e2e9ed] text-[13px] font-semibold text-[#086b98]"
              >
                <span>Open school profile</span>
                <ArrowUpRight className="size-3.5" />
              </Button>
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
