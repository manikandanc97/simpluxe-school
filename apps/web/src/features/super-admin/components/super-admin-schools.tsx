"use client";

import * as React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  fetchSchoolsList,
  SchoolsApiError,
  type ListSchoolsResponse,
  type SchoolStatus,
} from "../lib/schools-api";
import { SchoolsDirectoryTable } from "./schools-directory-table";
import { SchoolsSummaryCards } from "./schools-summary-cards";

const PAGE_SIZE = 5;

interface SuperAdminSchoolsProps {
  initialData: ListSchoolsResponse | null;
  initialError?: string | null;
}

export function SuperAdminSchools({
  initialData,
  initialError = null,
}: SuperAdminSchoolsProps) {
  const [data, setData] = React.useState<ListSchoolsResponse | null>(
    initialData,
  );
  const [error, setError] = React.useState<string | null>(initialError);
  const [isLoading, setIsLoading] = React.useState<boolean>(!initialData && !initialError);

  const [searchQuery, setSearchQuery] = React.useState("");
  const [debouncedSearch, setDebouncedSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"all" | SchoolStatus>(
    "all",
  );
  const [currentPage, setCurrentPage] = React.useState(1);

  const hasMountedRef = React.useRef(false);

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
    }, 300);

    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  const loadSchools = React.useCallback(
    async (signal?: AbortSignal) => {
      setIsLoading(true);
      setError(null);
      try {
        const result = await fetchSchoolsList({
          search: debouncedSearch,
          status: statusFilter,
          page: currentPage,
          pageSize: PAGE_SIZE,
          signal,
        });
        setData(result);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        const message =
          err instanceof SchoolsApiError
            ? err.message
            : "Unable to load schools. Please try again.";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    },
    [debouncedSearch, statusFilter, currentPage],
  );

  React.useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      if (initialData || initialError) {
        return;
      }
    }

    const controller = new AbortController();
    void loadSchools(controller.signal);
    return () => controller.abort();
  }, [loadSchools, initialData, initialError]);

  const handleSearchChange = React.useCallback((value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  }, []);

  const handleStatusFilterChange = React.useCallback(
    (value: "all" | SchoolStatus) => {
      setStatusFilter(value);
      setCurrentPage(1);
    },
    [],
  );

  const handleClearFilters = React.useCallback(() => {
    setSearchQuery("");
    setDebouncedSearch("");
    setStatusFilter("all");
    setCurrentPage(1);
  }, []);

  const summary = data?.summary ?? { total: 0, active: 0, inactive: 0 };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-[28px] leading-tight font-semibold tracking-tight text-[#102c40] sm:text-[32px]">
            Schools
          </h1>
          <p className="text-[15px] leading-snug text-[#526a7a]">
            Manage and monitor schools registered on your platform.
          </p>
        </div>

        <Button
          nativeButton={false}
          render={<Link href="/super-admin/schools/new" />}
          className="h-[42px] shrink-0 gap-2 self-start rounded-[8px] bg-[#086b98] px-5 text-[14px] font-semibold text-white shadow-none hover:bg-[#075985] sm:self-auto"
        >
          <Plus className="size-4" strokeWidth={2.5} />
          <span>Add school</span>
        </Button>
      </div>

      <SchoolsSummaryCards
        totalSchools={summary.total}
        activeSchools={summary.active}
        inactiveSchools={summary.inactive}
      />

      <SchoolsDirectoryTable
        schools={data?.items ?? []}
        totalRegistered={summary.total}
        pagination={
          data?.pagination ?? {
            page: currentPage,
            pageSize: PAGE_SIZE,
            totalItems: 0,
            totalPages: 1,
          }
        }
        searchQuery={searchQuery}
        statusFilter={statusFilter}
        isLoading={isLoading}
        error={error}
        onSearchChange={handleSearchChange}
        onStatusFilterChange={handleStatusFilterChange}
        onPageChange={setCurrentPage}
        onClearFilters={handleClearFilters}
        onRetry={() => void loadSchools()}
        onMutated={() => void loadSchools()}
      />
    </div>
  );
}
