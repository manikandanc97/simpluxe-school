"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronLeft,
  GraduationCap,
  Layers,
  MapPin,
  PauseCircle,
  Pencil,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { Button } from "@/components/ui/button";
import {
  formatSchoolDateLabel,
  SchoolsApiError,
  updateSchoolStatusRequest,
  type SchoolDetailResponse,
  type SchoolStatus,
} from "../lib/schools-api";
import { SchoolAdministratorsSection } from "./school-administrators-section";

const SCHOOL_STATUS_BADGE_MAP: Record<
  SchoolStatus,
  { label: string; badgeClassName: string; dotClassName: string }
> = {
  ACTIVE: {
    label: "Active",
    badgeClassName: "bg-[#e8f5ef] text-[#187653]",
    dotClassName: "bg-[#187653]",
  },
  SUSPENDED: {
    label: "Suspended",
    badgeClassName: "bg-amber-50 text-amber-700",
    dotClassName: "bg-amber-600",
  },
  ARCHIVED: {
    label: "Archived",
    badgeClassName: "bg-[#edf1f4] text-[#526a7a]",
    dotClassName: "bg-[#526a7a]",
  },
};

interface OverviewStatCard {
  id: string;
  label: string;
  value: number;
  subtitle: string;
  icon: LucideIcon;
}

function OptionalValue({
  value,
  className,
}: {
  value: string | null | undefined;
  className?: string;
}) {
  if (!value || value.trim().length === 0) {
    return (
      <span className="text-[13px] font-normal text-[#8ea0ad]">
        Not provided
      </span>
    );
  }

  return <span className={className}>{value}</span>;
}

interface SuperAdminSchoolDetailsProps {
  school: SchoolDetailResponse;
}

export function SuperAdminSchoolDetails({
  school,
}: SuperAdminSchoolDetailsProps) {
  const router = useRouter();
  const [statusOverride, setStatusOverride] = React.useState<{
    id: string;
    status: SchoolStatus;
  } | null>(null);
  const [pendingStatus, setPendingStatus] = React.useState<SchoolStatus | null>(null);

  const currentStatus =
    statusOverride?.id === school.id ? statusOverride.status : school.status;
  const statusStyle = SCHOOL_STATUS_BADGE_MAP[currentStatus];

  async function handleStatusChange(nextStatus: SchoolStatus) {
    if (nextStatus === currentStatus) {
      return;
    }

    try {
      const updated = await updateSchoolStatusRequest(school.id, nextStatus);
      setStatusOverride({ id: school.id, status: updated.status });
      router.refresh();
      return {
        toast: {
          title:
            updated.status === "ACTIVE"
              ? `${school.name} activated`
              : `${school.name} set to ${SCHOOL_STATUS_BADGE_MAP[updated.status].label.toLowerCase()}`,
        },
      };
    } catch (err) {
      throw err instanceof SchoolsApiError
        ? err
        : new Error("Unable to update school status.");
    }
  }

  const overviewCards: OverviewStatCard[] = [
    {
      id: "students",
      label: "Students",
      value: school.metrics.students,
      subtitle: "Enrolled students",
      icon: GraduationCap,
    },
    {
      id: "teachers",
      label: "Teachers",
      value: school.metrics.teachers,
      subtitle: "Teaching staff",
      icon: Users,
    },
    {
      id: "classes",
      label: "Classes",
      value: school.metrics.classes,
      subtitle: "Grade levels",
      icon: BookOpen,
    },
    {
      id: "sections",
      label: "Sections",
      value: school.metrics.sections,
      subtitle: "Active divisions",
      icon: Layers,
    },
  ];

  return (
    <>
    <div className="space-y-6">
      <div className="space-y-3">
        <Link
          href="/super-admin/schools"
          className="inline-flex items-center gap-1 rounded-md py-0.5 text-[13px] font-medium text-[#086b98] transition-colors hover:text-[#075985] focus-visible:ring-2 focus-visible:ring-[#086b98]/40 focus-visible:outline-none"
        >
          <ChevronLeft
            className="size-3.5"
            strokeWidth={2.25}
            aria-hidden="true"
          />
          <span>Back to schools</span>
        </Link>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-[28px] leading-tight font-semibold tracking-tight text-[#102c40] sm:text-[32px]">
                {school.name}
              </h1>
              <span
                className={cn(
                  "inline-flex h-[26px] items-center gap-1.5 rounded-[13px] px-3 text-[12px] font-semibold",
                  statusStyle.badgeClassName,
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-1.5 rounded-full",
                    statusStyle.dotClassName,
                  )}
                />
                {statusStyle.label}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] text-[#526a7a]">
              <span className="inline-flex items-center rounded-[6px] border border-[#cde6f5] bg-[#e3f2fa] px-2 py-0.5 font-mono text-[12px] font-semibold tracking-wide text-[#086b98]">
                {school.code}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5 text-[#526a7a]" aria-hidden="true" />
                <span>{school.city || "—"}</span>
              </span>
              <span aria-hidden="true" className="text-[#cbd7df]">
                •
              </span>
              <span>Created {formatSchoolDateLabel(school.createdAt)}</span>
            </div>
          </div>

          <Button
            nativeButton={false}
            render={<Link href={`/super-admin/schools/${school.id}/edit`} />}
            variant="outline"
            className="h-[40px] shrink-0 gap-2 self-start rounded-[8px] border-[#e2e9ed] bg-white px-4 text-[13px] font-semibold text-[#102c40] shadow-none hover:bg-[#f4f7fb] hover:text-[#102c40] sm:self-auto"
          >
            <Pencil className="size-3.5 text-[#526a7a]" strokeWidth={2} />
            <span>Edit school</span>
          </Button>
        </div>
      </div>

      <section
        aria-label="School academic overview"
        className="grid grid-cols-2 gap-3.5 sm:gap-4 xl:grid-cols-4"
      >
        {overviewCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.id}
              className="flex h-[120px] flex-col justify-between rounded-[14px] border border-[#dce9f1] bg-[#f2f8fc] px-[18px] py-[16px] shadow-[0px_3px_10px_0px_rgba(15,43,64,0.04)]"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-[13px] leading-tight font-semibold text-[#526a7a]">
                  {card.label}
                </p>
                <div
                  aria-hidden="true"
                  className="flex size-[30px] shrink-0 items-center justify-center rounded-[8px] bg-[#dceef7] text-[#086b98]"
                >
                  <Icon className="size-[16px]" strokeWidth={1.85} />
                </div>
              </div>

              <p className="text-[26px] leading-none font-semibold tracking-tight text-[#102c40] tabular-nums sm:text-[28px]">
                {card.value.toLocaleString("en-IN")}
              </p>

              <p className="text-[12px] leading-tight text-[#526a7a]">
                {card.subtitle}
              </p>
            </div>
          );
        })}
      </section>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7 xl:col-span-8">
          <section
            aria-labelledby="school-information-heading"
            className="rounded-[14px] border border-[#e2e9ed] bg-white shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]"
          >
            <div className="flex items-center gap-3 border-b border-[#e2e9ed] px-5 py-4 sm:px-6">
              <div
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#e3f2fa] text-[#086b98]"
              >
                <Building2 className="size-[18px]" strokeWidth={1.85} />
              </div>
              <div className="space-y-0.5">
                <h2
                  id="school-information-heading"
                  className="text-[16px] leading-tight font-semibold text-[#102c40]"
                >
                  School information
                </h2>
                <p className="text-[13px] leading-snug text-[#526a7a]">
                  Core school profile, contact details, and academic cycle.
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-1 gap-x-8 gap-y-4 px-5 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
              <div className="space-y-1 sm:col-span-2 lg:col-span-1">
                <dt className="text-[12px] font-semibold text-[#526a7a]">
                  School name
                </dt>
                <dd className="text-[14px] font-medium text-[#102c40]">
                  {school.name}
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="text-[12px] font-semibold text-[#526a7a]">
                  School code
                </dt>
                <dd className="font-mono text-[13px] font-semibold text-[#102c40]">
                  {school.code}
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="text-[12px] font-semibold text-[#526a7a]">
                  City / Town
                </dt>
                <dd className="text-[14px] font-medium text-[#102c40]">
                  <OptionalValue value={school.city} />
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="text-[12px] font-semibold text-[#526a7a]">
                  Email address
                </dt>
                <dd className="text-[14px] font-medium text-[#102c40] break-all">
                  <OptionalValue value={school.email} />
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="text-[12px] font-semibold text-[#526a7a]">
                  Phone number
                </dt>
                <dd className="text-[14px] font-medium text-[#102c40] tabular-nums">
                  <OptionalValue value={school.phone} />
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="text-[12px] font-semibold text-[#526a7a]">
                  Status
                </dt>
                <dd className="text-[14px] font-medium text-[#102c40]">
                  {statusStyle.label}
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="text-[12px] font-semibold text-[#526a7a]">
                  Current academic year
                </dt>
                <dd className="text-[14px] font-medium text-[#102c40] tabular-nums">
                  {school.currentAcademicYear ? (
                    school.currentAcademicYear
                  ) : (
                    <span className="text-[13px] font-normal text-[#8ea0ad]">
                      Not configured
                    </span>
                  )}
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="text-[12px] font-semibold text-[#526a7a]">
                  Created on
                </dt>
                <dd className="text-[14px] font-medium text-[#102c40]">
                  {formatSchoolDateLabel(school.createdAt)}
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="text-[12px] font-semibold text-[#526a7a]">
                  Last updated
                </dt>
                <dd className="text-[14px] font-medium text-[#102c40]">
                  {formatSchoolDateLabel(school.updatedAt)}
                </dd>
              </div>

              <div className="space-y-1 sm:col-span-2 lg:col-span-3">
                <dt className="text-[12px] font-semibold text-[#526a7a]">
                  Address
                </dt>
                <dd className="text-[14px] leading-relaxed font-medium text-[#102c40]">
                  <OptionalValue value={school.address} />
                </dd>
              </div>
            </dl>
          </section>

          <SchoolAdministratorsSection
            schoolId={school.id}
            schoolName={school.name}
            administrators={school.administrators}
          />
        </div>

        <div className="lg:sticky lg:top-[100px] lg:col-span-5 xl:col-span-4">
          <section
            aria-labelledby="status-management-heading"
            className="rounded-[14px] border border-[#e2e9ed] bg-white shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]"
          >
            <div className="flex items-center gap-3 border-b border-[#e2e9ed] px-5 py-4 sm:px-6">
              <div
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#e3f2fa] text-[#086b98]"
              >
                <ShieldCheck className="size-[18px]" strokeWidth={1.85} />
              </div>
              <div className="space-y-0.5">
                <h2
                  id="status-management-heading"
                  className="text-[16px] leading-tight font-semibold text-[#102c40]"
                >
                  Operational status
                </h2>
                <p className="text-[13px] leading-snug text-[#526a7a]">
                  Platform access and record summary.
                </p>
              </div>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="rounded-[12px] border border-[#dce9f1] bg-[#f2f8fc] p-4">
                <p className="text-[12px] font-semibold text-[#526a7a]">
                  Current status
                </p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "inline-flex h-[28px] items-center gap-1.5 rounded-[14px] px-3 text-[13px] font-semibold",
                      statusStyle.badgeClassName,
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-1.5 rounded-full",
                        statusStyle.dotClassName,
                      )}
                    />
                    {statusStyle.label}
                  </span>

                  {currentStatus === "ACTIVE" ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setPendingStatus("SUSPENDED")}
                      className="h-8 gap-1.5 rounded-[8px] border-amber-200 bg-white px-3 text-[12px] font-semibold text-amber-700 shadow-none hover:bg-amber-50 hover:text-amber-800"
                    >
                      <PauseCircle className="size-3.5" />
                      <span>Set inactive</span>
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setPendingStatus("ACTIVE")}
                      className="h-8 gap-1.5 rounded-[8px] border-[#cde6d8] bg-white px-3 text-[12px] font-semibold text-[#187653] shadow-none hover:bg-[#e8f5ef] hover:text-[#187653]"
                    >
                      <CheckCircle2 className="size-3.5" />
                      <span>Set active</span>
                    </Button>
                  )}
                </div>
              </div>

              <dl className="divide-y divide-[#e2e9ed] text-[13px]">
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#526a7a]">Enrolled students</dt>
                  <dd className="font-semibold text-[#102c40] tabular-nums">
                    {school.metrics.students.toLocaleString("en-IN")}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#526a7a]">Assigned admins</dt>
                  <dd className="font-semibold text-[#102c40] tabular-nums">
                    {school.administrators.length}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#526a7a]">Academic year</dt>
                  <dd className="font-semibold text-[#102c40] tabular-nums">
                    {school.currentAcademicYear ?? "Not configured"}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#526a7a]">Last updated</dt>
                  <dd className="font-semibold text-[#102c40]">
                    {formatSchoolDateLabel(school.updatedAt)}
                  </dd>
                </div>
              </dl>
            </div>
          </section>
        </div>
      </div>
    </div>
    <ConfirmationDialog
      open={pendingStatus !== null}
      onOpenChange={(open) => !open && setPendingStatus(null)}
      title={pendingStatus === "ACTIVE" ? `Reactivate ${school.name}?` : `Suspend ${school.name}?`}
      description={
        pendingStatus === "ACTIVE"
          ? "This restores access to the school workspace for authorized users."
          : "Authorized school users will be unable to access this workspace until it is reactivated."
      }
      confirmLabel={pendingStatus === "ACTIVE" ? "Reactivate school" : "Suspend school"}
      loadingLabel={pendingStatus === "ACTIVE" ? "Reactivating..." : "Suspending..."}
      variant={pendingStatus === "ACTIVE" ? "positive" : "warning"}
      onConfirm={() => pendingStatus ? handleStatusChange(pendingStatus) : undefined}
      errorToastTitle="Status update failed"
    />
    </>
  );
}
