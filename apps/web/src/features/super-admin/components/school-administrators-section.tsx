"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Mail, MoreHorizontal, PauseCircle, Phone, ShieldCheck, UserPlus, X } from "lucide-react";
import { cn } from "cn";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { EmptyState } from "@/components/shared/empty-state";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  assignSchoolAdministratorRequest,
  formatSchoolDateLabel,
  SchoolsApiError,
  updateSchoolAdministratorStatusRequest,
  type SchoolAdminMembershipStatus,
} from "../lib/schools-api";
import { schoolAdministratorSchema, type SchoolAdministratorFormValues } from "../lib/add-school-schema";

export interface SchoolAdministratorDisplay {
  id: string;
  membershipId: string;
  fullName: string;
  email: string;
  phone: string | null;
  membershipStatus: SchoolAdminMembershipStatus;
  assignedAt?: string;
  assignedAtLabel?: string;
}

const BADGES: Record<SchoolAdminMembershipStatus, { label: string; className: string }> = {
  ACTIVE: { label: "Active", className: "bg-[#e8f5ef] text-[#187653]" },
  INVITED: { label: "Invited", className: "bg-amber-50 text-amber-700" },
  SUSPENDED: { label: "Suspended", className: "bg-[#edf1f4] text-[#526a7a]" },
};
const FIELD_CLASS = "h-10 rounded-[8px] border-[#e2e9ed] bg-white px-3.5 text-base text-[#102c40] shadow-none placeholder:text-[#8ea0ad] focus-visible:border-[#086b98] focus-visible:ring-3 focus-visible:ring-[#086b98]/15 sm:text-[14px]";

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return (parts.length > 1 ? `${parts[0][0]}${parts[1][0]}` : name.slice(0, 2)).toUpperCase() || "SA";
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} role="alert" className="flex gap-1.5 text-[12px] font-medium text-destructive">
      <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  ) : null;
}

function AdministratorFormDialog({ schoolId, schoolName, onClose }: { schoolId: string; schoolName: string; onClose: () => void }) {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SchoolAdministratorFormValues>({
    resolver: zodResolver(schoolAdministratorSchema),
    mode: "onBlur",
    defaultValues: { fullName: "", email: "", phone: "" },
  });

  async function onSubmit(values: SchoolAdministratorFormValues) {
    try {
      const result = await assignSchoolAdministratorRequest(schoolId, {
        fullName: values.fullName.trim(),
        email: values.email.trim().toLowerCase(),
        phone: values.phone.trim() || null,
      });
      onClose();
      toast.success(result.provisioning === "INVITED" ? "Administrator invited" : "Administrator assigned", {
        description: result.provisioning === "INVITED"
          ? "A secure password setup invitation was sent."
          : "The existing eligible user now has school access.",
      });
      router.refresh();
    } catch (error) {
      toast.error("Unable to assign administrator", {
        description: error instanceof SchoolsApiError ? error.message : "Please try again.",
      });
    }
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="p-0 sm:max-w-[480px]">
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <DialogHeader className="border-b border-[#e2e9ed] px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-[10px] bg-[#e3f2fa] text-[#086b98]"><UserPlus className="size-[18px]" aria-hidden="true" /></div>
              <div className="space-y-0.5">
                <DialogTitle className="text-[17px] text-[#102c40]">Add school administrator</DialogTitle>
                <DialogDescription className="text-[13px] text-[#526a7a]">
                  Existing users are assigned; new users receive a secure invite for {schoolName}.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
          <div className="space-y-4 px-6 py-5">
            <div className="space-y-1.5">
              <Label htmlFor="admin-full-name">Full name *</Label>
              <Input id="admin-full-name" autoComplete="name" maxLength={100} className={FIELD_CLASS} aria-invalid={Boolean(errors.fullName)} {...register("fullName")} />
              <FieldError id="admin-full-name-error" message={errors.fullName?.message} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="admin-email">Email address *</Label>
              <Input id="admin-email" type="email" autoComplete="email" maxLength={254} className={FIELD_CLASS} aria-invalid={Boolean(errors.email)} {...register("email")} />
              <FieldError id="admin-email-error" message={errors.email?.message} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="admin-phone">Phone number</Label>
              <Input id="admin-phone" type="tel" autoComplete="tel" maxLength={20} className={FIELD_CLASS} aria-invalid={Boolean(errors.phone)} {...register("phone")} />
              <FieldError id="admin-phone-error" message={errors.phone?.message} />
            </div>
          </div>
          <DialogFooter className="border-t border-[#e2e9ed] px-6 py-4">
            <Button type="button" variant="outline" disabled={isSubmitting} onClick={onClose} className="rounded-[8px]"><X className="size-4" /> Cancel</Button>
            <Button type="submit" disabled={isSubmitting} className="rounded-[8px] bg-[#086b98] hover:bg-[#075985]">
              {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <UserPlus className="size-4" />}
              {isSubmitting ? "Assigning..." : "Assign administrator"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function SchoolAdministratorsSection({ schoolId, schoolName, administrators }: {
  schoolId: string;
  schoolName: string;
  administrators: SchoolAdministratorDisplay[];
}) {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [accessChange, setAccessChange] = React.useState<{
    admin: SchoolAdministratorDisplay;
    status: "ACTIVE" | "SUSPENDED";
  } | null>(null);

  async function changeStatus(admin: SchoolAdministratorDisplay, status: "ACTIVE" | "SUSPENDED") {
    try {
      await updateSchoolAdministratorStatusRequest(schoolId, admin.membershipId, status);
      router.refresh();
      return {
        toast: {
          title: status === "ACTIVE" ? `${admin.fullName} reactivated` : `${admin.fullName} suspended`,
        },
      };
    } catch (error) {
      throw error instanceof SchoolsApiError ? error : new Error("Please try again.");
    }
  }

  return (
    <>
      <section aria-labelledby="school-administrators-heading" className="rounded-[14px] border border-[#e2e9ed] bg-white shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]">
        <div className="flex flex-col gap-3 border-b border-[#e2e9ed] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-[10px] bg-[#e3f2fa] text-[#086b98]"><ShieldCheck className="size-[18px]" /></div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="school-administrators-heading" className="text-[16px] font-semibold text-[#102c40]">School administrators</h2>
                <span className="rounded-full bg-[#edf3f7] px-2.5 py-1 text-[11px] font-semibold text-[#526a7a]">{administrators.length} assigned</span>
              </div>
              <p className="text-[13px] text-[#526a7a]">School-level accounts with administrative access.</p>
            </div>
          </div>
          {administrators.length > 0 ? (
            <Button type="button" variant="outline" onClick={() => setDialogOpen(true)} className="rounded-[8px]"><UserPlus className="size-3.5 text-[#086b98]" /> Add administrator</Button>
          ) : null}
        </div>
        <div className="p-5 sm:p-6">
          {administrators.length === 0 ? (
            <EmptyState icon={UserPlus} title="No administrators assigned" description="Add a school administrator to manage this school." className="border-[#dce6ed] bg-[#f9fbfc] py-8" action={<Button type="button" onClick={() => setDialogOpen(true)} className="rounded-[8px] bg-[#086b98] hover:bg-[#075985]"><UserPlus className="size-4" /> Add administrator</Button>} />
          ) : (
            <div className="space-y-3.5">
              {administrators.map((admin) => {
                const badge = BADGES[admin.membershipStatus];
                return (
                  <article key={admin.membershipId} className="rounded-[12px] border border-[#e2e9ed] bg-[#f9fbfc] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3.5">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e3f2fa] text-[13px] font-semibold text-[#086b98]">{initials(admin.fullName)}</div>
                        <div className="min-w-0"><p className="truncate text-[15px] font-semibold text-[#102c40]">{admin.fullName}</p><p className="text-[12px] text-[#526a7a]">School Admin</p></div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={cn("rounded-full px-3 py-1 text-[12px] font-semibold", badge.className)}>{badge.label}</span>
                        <DropdownMenu>
                          <DropdownMenuTrigger render={<Button type="button" variant="ghost" size="icon" aria-label={`Actions for ${admin.fullName}`} className="size-8" />}>
                            <MoreHorizontal className="size-4" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {admin.membershipStatus === "SUSPENDED" ? (
                              <DropdownMenuItem onClick={() => setAccessChange({ admin, status: "ACTIVE" })}><CheckCircle2 className="size-4 text-[#187653]" /> Reactivate access</DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem onClick={() => setAccessChange({ admin, status: "SUSPENDED" })}><PauseCircle className="size-4 text-amber-600" /> Suspend access</DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                    <dl className="mt-3.5 grid gap-3 border-t border-[#e2e9ed] pt-3.5 sm:grid-cols-3">
                      <div><dt className="flex items-center gap-1.5 text-[11px] font-semibold text-[#526a7a]"><Mail className="size-3" /> Email</dt><dd className="break-all text-[13px] font-medium text-[#102c40]">{admin.email}</dd></div>
                      <div><dt className="flex items-center gap-1.5 text-[11px] font-semibold text-[#526a7a]"><Phone className="size-3" /> Phone</dt><dd className="text-[13px] font-medium text-[#102c40]">{admin.phone ?? "Not provided"}</dd></div>
                      <div><dt className="text-[11px] font-semibold text-[#526a7a]">Assigned on</dt><dd className="text-[13px] font-medium text-[#102c40]">{admin.assignedAt ? formatSchoolDateLabel(admin.assignedAt) : admin.assignedAtLabel ?? "—"}</dd></div>
                    </dl>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
      {dialogOpen ? <AdministratorFormDialog schoolId={schoolId} schoolName={schoolName} onClose={() => setDialogOpen(false)} /> : null}
      <ConfirmationDialog
        open={accessChange !== null}
        onOpenChange={(open) => !open && setAccessChange(null)}
        title={
          accessChange?.status === "ACTIVE"
            ? `Reactivate ${accessChange?.admin.fullName ?? "administrator"}?`
            : `Suspend ${accessChange?.admin.fullName ?? "administrator"}?`
        }
        description={
          accessChange?.status === "ACTIVE"
            ? `This restores ${accessChange?.admin.fullName ?? "this administrator"}'s access to ${schoolName}.`
            : `This immediately revokes ${accessChange?.admin.fullName ?? "this administrator"}'s access to ${schoolName} until reactivated.`
        }
        confirmLabel={accessChange?.status === "ACTIVE" ? "Reactivate access" : "Suspend access"}
        loadingLabel={accessChange?.status === "ACTIVE" ? "Reactivating..." : "Suspending..."}
        variant={accessChange?.status === "ACTIVE" ? "positive" : "warning"}
        onConfirm={() =>
          accessChange
            ? changeStatus(accessChange.admin, accessChange.status)
            : undefined
        }
        errorToastTitle="Unable to update access"
      />
    </>
  );
}
