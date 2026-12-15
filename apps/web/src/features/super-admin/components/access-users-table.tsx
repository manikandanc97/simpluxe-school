"use client";

import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Globe,
  RotateCcw,
  Search,
  Users,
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
import { formatSchoolDateLabel } from "../lib/schools-api";
import type {
  AccessAccountStatus,
  AccessRoleType,
  AccessUserRecord,
} from "../lib/super-admin-api";
import {
  ACCOUNT_STATUS_BADGE_MAP,
  getUserInitials,
  ROLE_BADGE_MAP,
} from "./access-roles-badges";

const PAGE_SIZE = 6;

export type RoleFilterValue = "all" | AccessRoleType;
export type StatusFilterValue = "all" | AccessAccountStatus;
export type SchoolFilterValue = "all" | "platform" | string;

const ROLE_FILTER_LABELS: Record<RoleFilterValue, string> = {
  all: "All roles",
  SUPER_ADMIN: "Super Admin",
  SCHOOL_ADMIN: "School Admin",
  TEACHER: "Teacher",
  PARENT: "Parent",
};

const STATUS_FILTER_LABELS: Record<StatusFilterValue, string> = {
  all: "All statuses",
  ACTIVE: "Active",
  INVITED: "Invited",
  SUSPENDED: "Suspended",
};

interface AccessUsersTableProps {
  users: AccessUserRecord[];
  schools: Array<{ id: string; name: string; code: string }>;
  currentUserEmail?: string;
  onViewUser: (user: AccessUserRecord) => void;
}

export function AccessUsersTable({
  users,
  schools,
  currentUserEmail,
  onViewUser,
}: AccessUsersTableProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [roleFilter, setRoleFilter] = React.useState<RoleFilterValue>("all");
  const [statusFilter, setStatusFilter] =
    React.useState<StatusFilterValue>("all");
  const [schoolFilter, setSchoolFilter] =
    React.useState<SchoolFilterValue>("all");
  const [currentPage, setCurrentPage] = React.useState(1);

  const schoolFilterLabel = React.useMemo(() => {
    if (schoolFilter === "all") return "All schools";
    if (schoolFilter === "platform") return "Platform-wide";
    return schools.find((s) => s.id === schoolFilter)?.name ?? "All schools";
  }, [schoolFilter, schools]);

  const filteredUsers = React.useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return users.filter((user) => {
      if (roleFilter !== "all" && user.role !== roleFilter) {
        return false;
      }
      if (statusFilter !== "all" && user.status !== statusFilter) {
        return false;
      }
      if (schoolFilter === "platform" && user.schoolId !== null) {
        return false;
      }
      if (
        schoolFilter !== "all" &&
        schoolFilter !== "platform" &&
        user.schoolId !== schoolFilter
      ) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return (
        user.fullName.toLowerCase().includes(normalizedQuery) ||
        user.email.toLowerCase().includes(normalizedQuery) ||
        (user.schoolName?.toLowerCase().includes(normalizedQuery) ?? false) ||
        (user.schoolCode?.toLowerCase().includes(normalizedQuery) ?? false)
      );
    });
  }, [users, searchQuery, roleFilter, statusFilter, schoolFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedUsers = React.useMemo(() => {
    const startIndex = (safePage - 1) * PAGE_SIZE;
    return filteredUsers.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredUsers, safePage]);

  const showingStart =
    filteredUsers.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const showingEnd = Math.min(safePage * PAGE_SIZE, filteredUsers.length);

  const pageNumbers = React.useMemo(
    () => Array.from({ length: totalPages }, (_, index) => index + 1),
    [totalPages],
  );

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    roleFilter !== "all" ||
    statusFilter !== "all" ||
    schoolFilter !== "all";

  function handleClearFilters() {
    setSearchQuery("");
    setRoleFilter("all");
    setStatusFilter("all");
    setSchoolFilter("all");
    setCurrentPage(1);
  }

  return (
    <section
      aria-label="Users and memberships directory"
      className="overflow-hidden rounded-[12px] border border-[#e2e9ed] bg-white shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]"
    >
      <div className="px-[21px] pt-[19px] pb-5">
        <div className="space-y-1">
          <h2 className="text-[18px] leading-tight font-semibold text-[#102c40]">
            Users &amp; memberships
          </h2>
          <p className="text-[13px] leading-tight text-[#526a7a]">
            {users.length} {users.length === 1 ? "account" : "accounts"} in the
            database
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative w-full lg:w-[290px]">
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
              placeholder="Search by name, email, or school"
              aria-label="Search by name, email, or school"
              className="h-[40px] rounded-[8px] border-[#e2e9ed] bg-white pl-9 text-[13px] text-[#102c40] shadow-none placeholder:text-[#526a7a] focus-visible:border-[#086b98] focus-visible:ring-[#086b98]/20"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:flex lg:items-center">
            <Select
              value={roleFilter}
              onValueChange={(value) => {
                if (
                  value === "all" ||
                  value === "SUPER_ADMIN" ||
                  value === "SCHOOL_ADMIN" ||
                  value === "TEACHER" ||
                  value === "PARENT"
                ) {
                  setRoleFilter(value);
                  setCurrentPage(1);
                }
              }}
            >
              <SelectTrigger
                aria-label="Filter by role"
                className="h-[40px] w-full rounded-[8px] border-[#e2e9ed] bg-white px-3 text-[13px] font-normal text-[#102c40] shadow-none focus-visible:border-[#086b98] focus-visible:ring-[#086b98]/20 lg:w-[144px] data-[size=default]:h-[40px]"
              >
                <SelectValue>{ROLE_FILTER_LABELS[roleFilter]}</SelectValue>
              </SelectTrigger>
              <SelectContent align="start">
                <SelectItem value="all">All roles</SelectItem>
                <SelectItem value="SUPER_ADMIN">Super Admin</SelectItem>
                <SelectItem value="SCHOOL_ADMIN">School Admin</SelectItem>
                <SelectItem value="TEACHER">Teacher</SelectItem>
                <SelectItem value="PARENT">Parent</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={schoolFilter}
              onValueChange={(value) => {
                if (value) {
                  setSchoolFilter(value);
                  setCurrentPage(1);
                }
              }}
            >
              <SelectTrigger
                aria-label="Filter by school scope"
                className="h-[40px] w-full rounded-[8px] border-[#e2e9ed] bg-white px-3 text-[13px] font-normal text-[#102c40] shadow-none focus-visible:border-[#086b98] focus-visible:ring-[#086b98]/20 lg:w-[190px] data-[size=default]:h-[40px]"
              >
                <SelectValue>{schoolFilterLabel}</SelectValue>
              </SelectTrigger>
              <SelectContent align="start">
                <SelectItem value="all">All schools</SelectItem>
                <SelectItem value="platform">Platform-wide</SelectItem>
                {schools.map((school) => (
                  <SelectItem key={school.id} value={school.id}>
                    {school.name}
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
                  value === "INVITED" ||
                  value === "SUSPENDED"
                ) {
                  setStatusFilter(value);
                  setCurrentPage(1);
                }
              }}
            >
              <SelectTrigger
                aria-label="Filter by status"
                className="h-[40px] w-full rounded-[8px] border-[#e2e9ed] bg-white px-3 text-[13px] font-normal text-[#102c40] shadow-none focus-visible:border-[#086b98] focus-visible:ring-[#086b98]/20 lg:w-[140px] data-[size=default]:h-[40px]"
              >
                <SelectValue>{STATUS_FILTER_LABELS[statusFilter]}</SelectValue>
              </SelectTrigger>
              <SelectContent align="start">
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="INVITED">Invited</SelectItem>
                <SelectItem value="SUSPENDED">Suspended</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-[#f6f9fb] [&_tr]:border-b-[#e2e9ed]">
            <TableRow className="h-[42px] hover:bg-transparent">
              <TableHead className="w-[28%] min-w-[210px] pl-[22px] text-[12px] font-semibold text-[#526a7a]">
                User
              </TableHead>
              <TableHead className="w-[15%] min-w-[125px] text-[12px] font-semibold text-[#526a7a]">
                Role
              </TableHead>
              <TableHead className="w-[23%] min-w-[175px] text-[12px] font-semibold text-[#526a7a]">
                School scope
              </TableHead>
              <TableHead className="w-[12%] min-w-[100px] text-[12px] font-semibold text-[#526a7a]">
                Status
              </TableHead>
              <TableHead className="w-[13%] min-w-[115px] text-[12px] font-semibold text-[#526a7a]">
                Added
              </TableHead>
              <TableHead className="w-[9%] min-w-[78px] pr-[22px] text-center text-[12px] font-semibold text-[#526a7a]">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="[&_tr]:border-b-[#e2e9ed]">
            {paginatedUsers.length > 0 ? (
              paginatedUsers.map((user) => {
                const roleBadge = ROLE_BADGE_MAP[user.role];
                const statusBadge = ACCOUNT_STATUS_BADGE_MAP[user.status];
                const isSelf =
                  Boolean(currentUserEmail) &&
                  user.email.trim().toLowerCase() ===
                    currentUserEmail?.trim().toLowerCase();

                return (
                  <TableRow
                    key={user.id}
                    onClick={() => onViewUser(user)}
                    className="h-[66px] cursor-pointer hover:bg-[#f6f9fb]/60"
                  >
                    <TableCell className="pl-[22px]">
                      <div className="flex items-center gap-3">
                        <div
                          aria-hidden="true"
                          className={cn(
                            "flex size-9 shrink-0 items-center justify-center rounded-[9px] text-[12px] font-semibold",
                            user.role === "SUPER_ADMIN"
                              ? "bg-[#e3f2fa] text-[#086b98]"
                              : "bg-[#edf4f8] text-[#102c40]",
                          )}
                        >
                          {getUserInitials(user.fullName)}
                        </div>
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-1.5">
                            <p className="truncate text-[14px] font-semibold text-[#102c40]">
                              {user.fullName}
                            </p>
                            {isSelf ? (
                              <span className="inline-flex h-[18px] shrink-0 items-center rounded-full bg-[#e3f2fa] px-2 text-[10px] font-semibold text-[#086b98]">
                                You
                              </span>
                            ) : null}
                          </div>
                          <p className="truncate text-[12px] text-[#526a7a]">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          "inline-flex h-[26px] items-center rounded-[13px] px-3 text-[12px] font-semibold",
                          roleBadge.className,
                        )}
                      >
                        {roleBadge.label}
                      </span>
                    </TableCell>
                    <TableCell>
                      {user.schoolName ? (
                        <div className="space-y-0.5">
                          <p className="truncate text-[13px] font-medium text-[#102c40]">
                            {user.schoolName}
                          </p>
                          <p className="font-mono text-[11px] text-[#526a7a]">
                            {user.schoolCode}
                          </p>
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#086b98]">
                          <Globe className="size-3.5" aria-hidden="true" />
                          <span>Platform-wide</span>
                        </span>
                      )}
                    </TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          "inline-flex h-[26px] items-center rounded-[13px] px-3 text-[12px] font-semibold",
                          statusBadge.className,
                        )}
                      >
                        {statusBadge.label}
                      </span>
                    </TableCell>
                    <TableCell className="text-[13px] text-[#526a7a]">
                      {formatSchoolDateLabel(user.createdAt)}
                    </TableCell>
                    <TableCell
                      className="pr-[22px] text-center"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => onViewUser(user)}
                        aria-label={`View details for ${user.fullName}`}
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
                <TableCell colSpan={6} className="py-12 text-center">
                  <div className="mx-auto flex max-w-xs flex-col items-center gap-2.5">
                    <div className="flex size-10 items-center justify-center rounded-full bg-[#f4f7fb] text-[#526a7a]">
                      <Users className="size-5" strokeWidth={1.75} />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[14px] font-semibold text-[#102c40]">
                        No accounts found
                      </p>
                      <p className="text-[13px] text-[#526a7a]">
                        {hasActiveFilters
                          ? "Try adjusting your search or filters."
                          : "No user or membership records exist yet."}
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
          Showing {showingStart}–{showingEnd} of {filteredUsers.length}{" "}
          {filteredUsers.length === 1 ? "account" : "accounts"}
        </p>

        <nav
          aria-label="Users pagination"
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
