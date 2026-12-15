"use client";

import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Eye,
  RotateCcw,
  Search,
} from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { SchoolStatus } from "../lib/schools-api";
import type { SubscriptionSchoolItem } from "../lib/super-admin-api";

const PAGE_SIZE = 5;

export type SchoolStatusFilterValue = "all" | SchoolStatus;
export type AcademicYearFilterValue = string;

const STATUS_FILTER_LABELS: Record<SchoolStatusFilterValue, string> = {
  all: "All statuses",
  ACTIVE: "Active",
  SUSPENDED: "Suspended",
  ARCHIVED: "Archived",
};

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

interface SubscriptionsTableProps {
  subscriptions: SubscriptionSchoolItem[];
  academicYears: string[];
  academicYearFilter: AcademicYearFilterValue;
  onAcademicYearChange: (value: AcademicYearFilterValue) => void;
  onViewSubscription: (subscription: SubscriptionSchoolItem) => void;
}

export function SubscriptionsTable({
  subscriptions,
  academicYears,
  academicYearFilter,
  onAcademicYearChange,
  onViewSubscription,
}: SubscriptionsTableProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [statusFilter, setStatusFilter] =
    React.useState<SchoolStatusFilterValue>("all");
  const [currentPage, setCurrentPage] = React.useState(1);

  const filteredSubscriptions = React.useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return subscriptions.filter((item) => {
      if (statusFilter !== "all" && item.schoolStatus !== statusFilter) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return (
        item.schoolName.toLowerCase().includes(normalizedQuery) ||
        item.schoolCode.toLowerCase().includes(normalizedQuery) ||
        item.city.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [subscriptions, searchQuery, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredSubscriptions.length / PAGE_SIZE),
  );
  const safePage = Math.min(currentPage, totalPages);

  const paginatedSubscriptions = React.useMemo(() => {
    const startIndex = (safePage - 1) * PAGE_SIZE;
    return filteredSubscriptions.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredSubscriptions, safePage]);

  const showingStart =
    filteredSubscriptions.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const showingEnd = Math.min(
    safePage * PAGE_SIZE,
    filteredSubscriptions.length,
  );

  const pageNumbers = React.useMemo(
    () => Array.from({ length: totalPages }, (_, index) => index + 1),
    [totalPages],
  );

  const hasActiveFilters =
    searchQuery.trim().length > 0 || statusFilter !== "all";

  function handleClearFilters() {
    setSearchQuery("");
    setStatusFilter("all");
    setCurrentPage(1);
  }

  return (
    <section
      aria-label="School subscription estimates"
      className="overflow-hidden rounded-[12px] border border-[#e2e9ed] bg-white shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]"
    >
      <div className="px-[21px] pt-[19px] pb-5">
        <div className="space-y-1">
          <h2 className="text-[18px] leading-tight font-semibold text-[#102c40]">
            School subscription estimates
          </h2>
          <p className="text-[13px] leading-tight text-[#526a7a]">
            {subscriptions.length}{" "}
            {subscriptions.length === 1 ? "school" : "schools"} on the platform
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
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by school name, code, or city"
              aria-label="Search by school name, code, or city"
              className="h-[40px] rounded-[8px] border-[#e2e9ed] bg-white pl-9 text-[13px] text-[#102c40] shadow-none placeholder:text-[#526a7a] focus-visible:border-[#086b98] focus-visible:ring-[#086b98]/20"
            />
          </div>

          <Select
            value={academicYearFilter}
            onValueChange={(value) => {
              if (value) {
                onAcademicYearChange(value);
                setCurrentPage(1);
              }
            }}
          >
            <SelectTrigger
              aria-label="Filter by academic year"
              className="h-[40px] w-full rounded-[8px] border-[#e2e9ed] bg-white px-3 text-[13px] font-normal text-[#102c40] shadow-none focus-visible:border-[#086b98] focus-visible:ring-[#086b98]/20 sm:w-[172px] data-[size=default]:h-[40px]"
            >
              <SelectValue>
                {academicYearFilter === "all"
                  ? "All academic years"
                  : `AY ${academicYearFilter}`}
              </SelectValue>
            </SelectTrigger>
            <SelectContent align="start">
              <SelectItem value="all">All academic years</SelectItem>
              {academicYears.map((year) => (
                <SelectItem key={year} value={year}>
                  AY {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={statusFilter}
            onValueChange={(value) => {
              if (
                value === "all" ||
                value === "ACTIVE" ||
                value === "SUSPENDED" ||
                value === "ARCHIVED"
              ) {
                setStatusFilter(value);
                setCurrentPage(1);
              }
            }}
          >
            <SelectTrigger
              aria-label="Filter by school status"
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

      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-[#f6f9fb] [&_tr]:border-b-[#e2e9ed]">
            <TableRow className="h-[42px] hover:bg-transparent">
              <TableHead className="w-[26%] min-w-[200px] pl-[22px] text-[12px] font-semibold text-[#526a7a]">
                School
              </TableHead>
              <TableHead className="w-[16%] min-w-[125px] text-[12px] font-semibold text-[#526a7a]">
                Academic year
              </TableHead>
              <TableHead className="w-[11%] min-w-[90px] text-[12px] font-semibold text-[#526a7a]">
                Eligible students
              </TableHead>
              <TableHead className="w-[15%] min-w-[125px] text-[12px] font-semibold text-[#526a7a]">
                Estimated subscription
              </TableHead>
              <TableHead className="w-[12%] min-w-[100px] text-[12px] font-semibold text-[#526a7a]">
                Collected
              </TableHead>
              <TableHead className="w-[11%] min-w-[100px] text-[12px] font-semibold text-[#526a7a]">
                Status
              </TableHead>
              <TableHead className="w-[9%] min-w-[80px] pr-[22px] text-center text-[12px] font-semibold text-[#526a7a]">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="[&_tr]:border-b-[#e2e9ed]">
            {paginatedSubscriptions.length > 0 ? (
              paginatedSubscriptions.map((item) => {
                const statusStyle = SCHOOL_STATUS_BADGE_MAP[item.schoolStatus];

                return (
                  <TableRow
                    key={item.schoolId}
                    onClick={() => onViewSubscription(item)}
                    className="h-[64px] cursor-pointer hover:bg-[#f6f9fb]/60"
                  >
                    <TableCell className="pl-[22px]">
                      <div className="space-y-0.5">
                        <p className="text-[14px] font-semibold text-[#102c40]">
                          {item.schoolName}
                        </p>
                        <p className="text-[12px] text-[#526a7a]">
                          {item.schoolCode} · {item.city || "—"}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-[13px] text-[#526a7a] tabular-nums">
                      {item.academicYear ?? "Not configured"}
                    </TableCell>
                    <TableCell className="text-[14px] text-[#102c40] tabular-nums">
                      {item.studentCount.toLocaleString("en-IN")}
                    </TableCell>
                    <TableCell className="text-[14px] font-semibold text-[#102c40] tabular-nums">
                      ₹{item.estimatedAnnualPlanInr.toLocaleString("en-IN")}
                    </TableCell>
                    <TableCell className="text-[14px] text-[#8ea0ad]">
                      <Tooltip>
                        <TooltipTrigger
                          render={
                            <span
                              tabIndex={0}
                              aria-label="Billing ledger not enabled"
                              className="cursor-default outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            />
                          }
                        >
                          —
                        </TooltipTrigger>
                        <TooltipContent>
                          Billing ledger not enabled
                        </TooltipContent>
                      </Tooltip>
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
                    <TableCell
                      className="pr-[22px] text-center"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => onViewSubscription(item)}
                        aria-label={`View subscription estimate for ${item.schoolName}`}
                        className="size-8 rounded-[8px] text-[#526a7a] hover:bg-[#f4f7fb] hover:text-[#086b98]"
                      >
                        <Eye className="size-4" strokeWidth={2} />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={7} className="py-12 text-center">
                  <div className="mx-auto flex max-w-xs flex-col items-center gap-2.5">
                    <div className="flex size-10 items-center justify-center rounded-full bg-[#f4f7fb] text-[#526a7a]">
                      <CreditCard className="size-5" strokeWidth={1.75} />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[14px] font-semibold text-[#102c40]">
                        No schools found
                      </p>
                      <p className="text-[13px] text-[#526a7a]">
                        {hasActiveFilters
                          ? "Try adjusting your search or filters."
                          : "Register a school to view subscription estimates."}
                      </p>
                    </div>
                    {hasActiveFilters && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleClearFilters}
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

      <div className="flex flex-col gap-3 border-t border-[#e2e9ed] px-[21px] py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-[#526a7a] tabular-nums">
          Showing {showingStart}–{showingEnd} of {filteredSubscriptions.length}{" "}
          {filteredSubscriptions.length === 1 ? "school" : "schools"}
        </p>

        <nav
          aria-label="Subscriptions pagination"
          className="flex items-center gap-1.5"
        >
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Previous page"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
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
                aria-label={`Page ${pageNumber}`}
                aria-current={isCurrent ? "page" : undefined}
                onClick={() => setCurrentPage(pageNumber)}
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
            disabled={safePage >= totalPages}
            onClick={() =>
              setCurrentPage((page) => Math.min(totalPages, page + 1))
            }
            className="size-[32px] rounded-[7px] border-[#e2e9ed] bg-white text-[#526a7a] shadow-none hover:bg-[#f4f7fb] hover:text-[#102c40] disabled:opacity-45"
          >
            <ChevronRight className="size-4" strokeWidth={2} />
          </Button>
        </nav>
      </div>
    </section>
  );
}
