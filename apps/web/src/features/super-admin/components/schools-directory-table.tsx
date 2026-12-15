"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  MoreHorizontal,
  PauseCircle,
  Pencil,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react";
import { cn } from "cn";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  archiveOrDeleteSchoolRequest,
  formatSchoolDateLabel,
  SchoolsApiError,
  updateSchoolStatusRequest,
  type SchoolStatus,
  type SchoolSummaryItem,
} from "../lib/schools-api";

type StatusFilterValue = "all" | SchoolStatus;

const STATUS_FILTER_LABELS: Record<StatusFilterValue, string> = {
  all: "All statuses",
  ACTIVE: "Active",
  SUSPENDED: "Suspended",
  ARCHIVED: "Archived",
};

const STATUS_BADGE_MAP: Record<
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

interface SchoolsDirectoryTableProps {
  schools: SchoolSummaryItem[];
  totalRegistered: number;
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
  searchQuery: string;
  statusFilter: StatusFilterValue;
  isLoading: boolean;
  error: string | null;
  onSearchChange: (value: string) => void;
  onStatusFilterChange: (value: StatusFilterValue) => void;
  onPageChange: (page: number) => void;
  onClearFilters: () => void;
  onRetry: () => void;
  onMutated: () => void;
}

export function SchoolsDirectoryTable({
  schools,
  totalRegistered,
  pagination,
  searchQuery,
  statusFilter,
  isLoading,
  error,
  onSearchChange,
  onStatusFilterChange,
  onPageChange,
  onClearFilters,
  onRetry,
  onMutated,
}: SchoolsDirectoryTableProps) {
  const router = useRouter();
  const [schoolToDelete, setSchoolToDelete] =
    React.useState<SchoolSummaryItem | null>(null);
  const [statusChange, setStatusChange] = React.useState<{
    school: SchoolSummaryItem;
    nextStatus: SchoolStatus;
  } | null>(null);

  function handleOpenDeleteDialog(school: SchoolSummaryItem) {
    setSchoolToDelete(school);
  }

  async function handleStatusChange(
    school: SchoolSummaryItem,
    nextStatus: SchoolStatus,
  ) {
    try {
      await updateSchoolStatusRequest(school.id, nextStatus);
      onMutated();
      router.refresh();
      return {
        toast: {
          title:
            nextStatus === "ACTIVE"
              ? `${school.name} activated`
              : `${school.name} set to ${STATUS_BADGE_MAP[nextStatus].label.toLowerCase()}`,
        },
      };
    } catch (err) {
      throw err instanceof SchoolsApiError
        ? err
        : new Error("Unable to update school status.");
    }
  }

  async function handleConfirmArchiveOrDelete() {
    if (!schoolToDelete) {
      return;
    }

    const target = schoolToDelete;
    try {
      const result = await archiveOrDeleteSchoolRequest(target.id);
      onMutated();
      router.refresh();
      return {
        toast:
          result.action === "ARCHIVED"
            ? {
                title: `${target.name} archived`,
                description:
                  "Dependent records exist, so the school was safely archived instead of deleted.",
              }
            : {
                title: `${target.name} deleted`,
                description: "The school record has been permanently removed.",
              },
      };
    } catch (err) {
      throw err instanceof SchoolsApiError
        ? err
        : new Error("Unable to archive or delete school.");
    }
  }

  const safePage = pagination.page;
  const totalPages = pagination.totalPages;
  const showingStart =
    pagination.totalItems === 0
      ? 0
      : (safePage - 1) * pagination.pageSize + 1;
  const showingEnd = Math.min(
    safePage * pagination.pageSize,
    pagination.totalItems,
  );

  const pageNumbers = React.useMemo(
    () => Array.from({ length: totalPages }, (_, index) => index + 1),
    [totalPages],
  );

  const hasActiveFilters =
    searchQuery.trim().length > 0 || statusFilter !== "all";

  return (
    <section
      aria-label="School directory"
      className="overflow-hidden rounded-[12px] border border-[#e2e9ed] bg-white shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]"
    >
      <div className="px-[21px] pt-[19px] pb-5">
        <div className="space-y-1">
          <h2 className="text-[18px] leading-tight font-semibold text-[#102c40]">
            All schools
          </h2>
          <p className="text-[13px] leading-tight text-[#526a7a]">
            {totalRegistered} {totalRegistered === 1 ? "school" : "schools"}{" "}
            registered
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-[330px]">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#526a7a]"
              strokeWidth={1.85}
            />
            <Input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by school name, code, or city"
              aria-label="Search by school name, code, or city"
              className="h-[40px] rounded-[8px] border-[#e2e9ed] bg-white pl-9 text-[13px] text-[#102c40] shadow-none placeholder:text-[#526a7a] focus-visible:border-[#086b98] focus-visible:ring-[#086b98]/20"
            />
          </div>

          <Select
            value={statusFilter}
            onValueChange={(value) => {
              if (
                value === "all" ||
                value === "ACTIVE" ||
                value === "SUSPENDED" ||
                value === "ARCHIVED"
              ) {
                onStatusFilterChange(value);
              }
            }}
          >
            <SelectTrigger
              aria-label="Filter schools by status"
              className="h-[40px] w-full rounded-[8px] border-[#e2e9ed] bg-white px-3 text-[13px] font-normal text-[#102c40] shadow-none focus-visible:border-[#086b98] focus-visible:ring-[#086b98]/20 sm:w-[148px] data-[size=default]:h-[40px]"
            >
              <SelectValue>{STATUS_FILTER_LABELS[statusFilter]}</SelectValue>
            </SelectTrigger>
            <SelectContent align="start">
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="ACTIVE">Active</SelectItem>
              <SelectItem value="SUSPENDED">Suspended</SelectItem>
              <SelectItem value="ARCHIVED">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {error ? (
        <div className="border-t border-[#e2e9ed] px-[21px] py-10 text-center">
          <div className="mx-auto flex max-w-sm flex-col items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-red-50 text-red-600">
              <AlertCircle className="size-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="text-[14px] font-semibold text-[#102c40]">
                Failed to load schools
              </p>
              <p className="text-[13px] text-[#526a7a]">{error}</p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onRetry}
              className="mt-1 gap-1.5 rounded-[8px] border-[#e2e9ed] text-[13px] font-semibold text-[#086b98] hover:bg-[#f4f7fb]"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              <span>Retry</span>
            </Button>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-[#f6f9fb] [&_tr]:border-b-[#e2e9ed]">
              <TableRow className="h-[42px] hover:bg-transparent">
                <TableHead className="w-[28%] min-w-[200px] pl-[22px] text-[12px] font-semibold text-[#526a7a]">
                  School name
                </TableHead>
                <TableHead className="w-[19%] min-w-[130px] text-[12px] font-semibold text-[#526a7a]">
                  Location
                </TableHead>
                <TableHead className="w-[12%] min-w-[90px] text-[12px] font-semibold text-[#526a7a]">
                  Students
                </TableHead>
                <TableHead className="w-[14%] min-w-[110px] text-[12px] font-semibold text-[#526a7a]">
                  Status
                </TableHead>
                <TableHead className="w-[17%] min-w-[130px] text-[12px] font-semibold text-[#526a7a]">
                  Added
                </TableHead>
                <TableHead className="w-[10%] min-w-[84px] pr-[22px] text-center text-[12px] font-semibold text-[#526a7a]">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="[&_tr]:border-b-[#e2e9ed]">
              {isLoading ? (
                Array.from({ length: 5 }, (_, idx) => (
                  <TableRow key={idx} className="h-[64px] hover:bg-transparent">
                    <TableCell className="pl-[22px]">
                      <Skeleton className="h-4 w-44 bg-[#e6eef3]" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-24 bg-[#edf3f7]" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-10 bg-[#edf3f7]" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-[26px] w-16 rounded-[13px] bg-[#edf3f7]" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-24 bg-[#edf3f7]" />
                    </TableCell>
                    <TableCell className="pr-[22px] text-center">
                      <Skeleton className="mx-auto size-8 rounded-[8px] bg-[#edf3f7]" />
                    </TableCell>
                  </TableRow>
                ))
              ) : schools.length > 0 ? (
                schools.map((school) => {
                  const statusStyle = STATUS_BADGE_MAP[school.status];
                  return (
                    <TableRow
                      key={school.id}
                      onClick={() =>
                        router.push(`/super-admin/schools/${school.id}`)
                      }
                      className="h-[64px] cursor-pointer hover:bg-[#f6f9fb]/60"
                    >
                      <TableCell className="pl-[22px] text-[14px] font-semibold text-[#102c40]">
                        <Link
                          href={`/super-admin/schools/${school.id}`}
                          onClick={(event) => event.stopPropagation()}
                          className="transition-colors hover:text-[#086b98] focus-visible:text-[#086b98] focus-visible:underline focus-visible:outline-none"
                        >
                          {school.name}
                        </Link>
                      </TableCell>
                      <TableCell className="text-[14px] text-[#526a7a]">
                        {school.city || "—"}
                      </TableCell>
                      <TableCell className="text-[14px] text-[#526a7a] tabular-nums">
                        {school.studentCount.toLocaleString("en-IN")}
                      </TableCell>
                      <TableCell>
                        <span
                          className={cn(
                            "inline-flex h-[26px] items-center rounded-[13px] px-3 text-[12px] font-semibold",
                            statusStyle.className,
                          )}
                        >
                          {statusStyle.label}
                        </span>
                      </TableCell>
                      <TableCell className="text-[14px] text-[#526a7a]">
                        {formatSchoolDateLabel(school.createdAt)}
                      </TableCell>
                      <TableCell
                        className="pr-[22px] text-center"
                        onClick={(event) => event.stopPropagation()}
                      >
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                aria-label={`Actions for ${school.name}`}
                                className="size-8 rounded-[8px] text-[#526a7a] hover:bg-[#f4f7fb] hover:text-[#102c40]"
                              />
                            }
                          >
                            <MoreHorizontal
                              className="size-4"
                              strokeWidth={2.2}
                            />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="end"
                            className="w-48 p-1.5"
                          >
                            <DropdownMenuGroup className="space-y-0.5">
                              <DropdownMenuItem
                                onClick={() =>
                                  router.push(
                                    `/super-admin/schools/${school.id}`,
                                  )
                                }
                                className="gap-2.5 rounded-[6px] px-2.5 py-2 text-[13px] font-medium text-[#086b98] focus:bg-[#e3f2fa]/70 focus:text-[#086b98]"
                              >
                                <Eye className="size-4 text-[#086b98]" />
                                <span>View details</span>
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() =>
                                  router.push(
                                    `/super-admin/schools/${school.id}/edit`,
                                  )
                                }
                                className="gap-2.5 rounded-[6px] px-2.5 py-2 text-[13px] font-medium text-[#102c40] focus:bg-[#f4f7fb] focus:text-[#102c40]"
                              >
                                <Pencil className="size-4 text-[#526a7a]" />
                                <span>Edit school</span>
                              </DropdownMenuItem>
                              {school.status === "ACTIVE" ? (
                                <DropdownMenuItem
                                  onClick={() =>
                                    setStatusChange({
                                      school,
                                      nextStatus: "SUSPENDED",
                                    })
                                  }
                                  className="gap-2.5 rounded-[6px] px-2.5 py-2 text-[13px] font-medium text-amber-700 focus:bg-amber-50 focus:text-amber-800"
                                >
                                  <PauseCircle className="size-4 text-amber-600" />
                                  <span>Set inactive</span>
                                </DropdownMenuItem>
                              ) : (
                                <DropdownMenuItem
                                  onClick={() =>
                                    setStatusChange({
                                      school,
                                      nextStatus: "ACTIVE",
                                    })
                                  }
                                  className="gap-2.5 rounded-[6px] px-2.5 py-2 text-[13px] font-medium text-[#187653] focus:bg-[#e8f5ef]/70 focus:text-[#187653]"
                                >
                                  <CheckCircle2 className="size-4 text-[#187653]" />
                                  <span>Set active</span>
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuGroup>
                            {school.status !== "ARCHIVED" ? (
                              <>
                                <DropdownMenuSeparator className="my-1.5 bg-[#e2e9ed]" />
                                <DropdownMenuGroup>
                                  <DropdownMenuItem
                                    onClick={() =>
                                      handleOpenDeleteDialog(school)
                                    }
                                    className="gap-2.5 rounded-[6px] px-2.5 py-2 text-[13px] font-medium text-red-600 focus:bg-red-50 focus:text-red-700"
                                  >
                                    <Trash2 className="size-4 text-red-600" />
                                    <span>Archive / Delete</span>
                                  </DropdownMenuItem>
                                </DropdownMenuGroup>
                              </>
                            ) : null}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow className="hover:bg-transparent">
                  <TableCell colSpan={6} className="py-12 text-center">
                    <div className="mx-auto flex max-w-xs flex-col items-center gap-2.5">
                      <div className="flex size-10 items-center justify-center rounded-full bg-[#f4f7fb] text-[#526a7a]">
                        <Building2 className="size-5" strokeWidth={1.75} />
                      </div>
                      <div className="space-y-1">
                        <p className="text-[14px] font-semibold text-[#102c40]">
                          No schools found
                        </p>
                        <p className="text-[13px] text-[#526a7a]">
                          {hasActiveFilters
                            ? "Try adjusting your search or status filter."
                            : "Get started by adding your first school."}
                        </p>
                      </div>
                      {hasActiveFilters && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={onClearFilters}
                          className="mt-1 gap-1.5 rounded-[8px] border-[#e2e9ed] text-[13px] font-semibold text-[#086b98] hover:bg-[#f4f7fb]"
                        >
                          <RotateCcw className="size-3.5" aria-hidden="true" />
                          <span>Clear filters</span>
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      )}

      <div className="flex flex-col gap-3 border-t border-[#e2e9ed] px-[21px] py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-[#526a7a] tabular-nums">
          Showing {showingStart}–{showingEnd} of {pagination.totalItems}{" "}
          {pagination.totalItems === 1 ? "school" : "schools"}
        </p>

        <nav
          aria-label="Schools pagination"
          className="flex items-center gap-1.5"
        >
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Previous page"
            disabled={isLoading || safePage <= 1}
            onClick={() => onPageChange(Math.max(1, safePage - 1))}
            className="size-[32px] rounded-[7px] border-[#e2e9ed] bg-white text-[#526a7a] shadow-none hover:bg-[#f4f7fb] hover:text-[#102c40] disabled:opacity-45"
          >
            <ChevronLeft className="size-4" strokeWidth={2} />
          </Button>

          {pageNumbers.map((pageNumber) => {
            const isCurrent = pageNumber === safePage;

            return (
              <Button
                key={pageNumber}
                type="button"
                variant="outline"
                size="icon"
                disabled={isLoading}
                aria-label={`Page ${pageNumber}`}
                aria-current={isCurrent ? "page" : undefined}
                onClick={() => onPageChange(pageNumber)}
                className={cn(
                  "size-[32px] rounded-[7px] border-[#e2e9ed] text-[13px] font-semibold shadow-none tabular-nums",
                  isCurrent
                    ? "bg-[#e3f2fa] text-[#086b98] hover:bg-[#e3f2fa] hover:text-[#086b98]"
                    : "bg-white text-[#526a7a] hover:bg-[#f4f7fb] hover:text-[#102c40]",
                )}
              >
                {pageNumber}
              </Button>
            );
          })}

          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Next page"
            disabled={isLoading || safePage >= totalPages}
            onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
            className="size-[32px] rounded-[7px] border-[#e2e9ed] bg-white text-[#526a7a] shadow-none hover:bg-[#f4f7fb] hover:text-[#102c40] disabled:opacity-45"
          >
            <ChevronRight className="size-4" strokeWidth={2} />
          </Button>
        </nav>
      </div>

      <ConfirmationDialog
        open={statusChange !== null}
        onOpenChange={(open) => !open && setStatusChange(null)}
        title={
          statusChange?.nextStatus === "ACTIVE"
            ? `Reactivate ${statusChange?.school.name ?? "school"}?`
            : `Suspend ${statusChange?.school.name ?? "school"}?`
        }
        description={
          statusChange?.nextStatus === "ACTIVE"
            ? "This restores access to the school workspace for authorized users."
            : "Authorized school users will be unable to access this workspace until it is reactivated."
        }
        confirmLabel={statusChange?.nextStatus === "ACTIVE" ? "Reactivate school" : "Suspend school"}
        loadingLabel={statusChange?.nextStatus === "ACTIVE" ? "Reactivating..." : "Suspending..."}
        variant={statusChange?.nextStatus === "ACTIVE" ? "positive" : "warning"}
        onConfirm={() =>
          statusChange
            ? handleStatusChange(statusChange.school, statusChange.nextStatus)
            : undefined
        }
        errorToastTitle="Status update failed"
      />

      <ConfirmationDialog
        open={schoolToDelete !== null}
        onOpenChange={(open) => !open && setSchoolToDelete(null)}
        title={`Archive or delete ${schoolToDelete?.name ?? "school"}?`}
        description={
          <>
            Schools with dependent memberships, academic data, or audit logs are safely archived instead of deleted.
            {schoolToDelete && schoolToDelete.studentCount > 0
              ? ` ${schoolToDelete.studentCount.toLocaleString("en-IN")} student record(s) are currently linked.`
              : " A school without dependent records may be permanently deleted."}
          </>
        }
        confirmLabel="Archive or delete school"
        loadingLabel="Processing..."
        variant="destructive"
        typedConfirmation={
          schoolToDelete
            ? { value: schoolToDelete.code, caseSensitive: true }
            : undefined
        }
        onConfirm={handleConfirmArchiveOrDelete}
        errorToastTitle="Archive or delete failed"
      />
    </section>
  );
}
