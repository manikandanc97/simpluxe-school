import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { cn } from "cn";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatSchoolDateLabel, type SchoolStatus } from "../lib/schools-api";
import type { OverviewDataResponse } from "../lib/super-admin-api";

const STATUS_BADGE_MAP: Record<
  SchoolStatus,
  { label: string; className: string }
> = {
  ACTIVE: {
    label: "Active",
    className: "bg-[#e8f5ef] text-[#20744c]",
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

interface RecentSchoolsTableProps {
  schools: OverviewDataResponse["recentSchools"];
}

export function RecentSchoolsTable({ schools }: RecentSchoolsTableProps) {
  return (
    <section
      id="schools"
      aria-label="Recently added schools"
      className="overflow-hidden rounded-[12px] border border-[#e2e9ed] bg-white"
    >
      <div className="flex items-center justify-between gap-4 px-[21px] py-[17px]">
        <h2 className="text-[18px] leading-tight font-bold text-[#102c40]">
          Recently added schools
        </h2>
        <Link
          href="/super-admin/schools"
          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#086b98] transition-colors hover:text-[#075985]"
        >
          <span>View all schools</span>
          <ArrowRight className="size-3.5" strokeWidth={2.2} />
        </Link>
      </div>

      <Table>
        <TableHeader className="bg-[#f6f9fb] [&_tr]:border-b-[#e2e9ed]">
          <TableRow className="h-[38px] hover:bg-transparent">
            <TableHead className="w-[38%] pl-[22px] text-[12px] font-bold text-[#526a7a]">
              School name
            </TableHead>
            <TableHead className="w-[21%] text-[12px] font-bold text-[#526a7a]">
              Location
            </TableHead>
            <TableHead className="w-[14%] text-[12px] font-bold text-[#526a7a]">
              Students
            </TableHead>
            <TableHead className="w-[17%] text-[12px] font-bold text-[#526a7a]">
              Status
            </TableHead>
            <TableHead className="w-[10%] pr-[22px] text-[12px] font-bold text-[#526a7a]">
              Added
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="[&_tr]:border-b-[#e2e9ed]">
          {schools.length > 0 ? (
            schools.map((school) => {
              const statusStyle = STATUS_BADGE_MAP[school.status];

              return (
                <TableRow
                  key={school.id}
                  className="h-[58px] hover:bg-[#f6f9fb]/60"
                >
                  <TableCell className="pl-[22px] text-[13px] font-bold text-[#102c40]">
                    <Link
                      href={`/super-admin/schools/${school.id}`}
                      className="transition-colors hover:text-[#086b98]"
                    >
                      {school.name}
                    </Link>
                  </TableCell>
                  <TableCell className="text-[13px] text-[#526a7a]">
                    {school.city || "—"}
                  </TableCell>
                  <TableCell className="text-[13px] text-[#526a7a] tabular-nums">
                    {school.studentCount.toLocaleString("en-IN")}
                  </TableCell>
                  <TableCell>
                    <span
                      className={cn(
                        "inline-flex h-[26px] items-center rounded-[13px] px-3 text-[12px] font-bold",
                        statusStyle.className,
                      )}
                    >
                      {statusStyle.label}
                    </span>
                  </TableCell>
                  <TableCell className="pr-[22px] text-[13px] text-[#526a7a]">
                    {formatSchoolDateLabel(school.createdAt)}
                  </TableCell>
                </TableRow>
              );
            })
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={5} className="py-10 text-center">
                <div className="mx-auto flex max-w-xs flex-col items-center gap-2">
                  <div className="flex size-9 items-center justify-center rounded-full bg-[#f4f7fb] text-[#526a7a]">
                    <Building2 className="size-4" strokeWidth={1.75} />
                  </div>
                  <p className="text-[13px] font-semibold text-[#102c40]">
                    No schools registered yet
                  </p>
                  <p className="text-[12px] text-[#526a7a]">
                    Add a school to see onboarding activity here.
                  </p>
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </section>
  );
}
