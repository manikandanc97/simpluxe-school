"use client";

import * as React from "react";
import {
  CalendarDays,
  CheckCircle2,
  MoreHorizontal,
  Pencil,
  Plus,
  RefreshCw,
  Star,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { AcademicYearDialog } from "./academic-year-dialog";
import {
  createAcademicYear,
  deleteAcademicYear,
  fetchAcademicYears,
  setCurrentAcademicYear,
  updateAcademicYear,
  type AcademicYearInput,
  type AcademicYearItem,
  type AcademicYearsResponse,
} from "../lib/academic-years-api";

const STATUS_STYLES = {
  CURRENT: "border-transparent bg-success/10 text-success",
  ACTIVE: "border-transparent bg-info/10 text-primary",
  UPCOMING: "border-transparent bg-warning/10 text-warning",
  COMPLETED: "border-transparent bg-muted text-muted-foreground",
} as const;

function formatDate(value: string): string {
  const date = new Date(`${value}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function AcademicYearsView() {
  const [data, setData] = React.useState<AcademicYearsResponse | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<AcademicYearItem | null>(null);
  const [settingCurrent, setSettingCurrent] =
    React.useState<AcademicYearItem | null>(null);
  const [deleting, setDeleting] = React.useState<AcademicYearItem | null>(null);

  const load = React.useCallback(async (signal?: AbortSignal) => {
    setIsLoading(true);
    setError(null);
    try {
      setData(await fetchAcademicYears(signal));
    } catch (loadError) {
      if (loadError instanceof DOMException && loadError.name === "AbortError")
        return;
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Academic years could not be loaded.",
      );
    } finally {
      if (!signal?.aborted) setIsLoading(false);
    }
  }, []);

  React.useEffect(() => {
    const controller = new AbortController();
    fetchAcademicYears(controller.signal)
      .then((response) => {
        setData(response);
        setError(null);
      })
      .catch((loadError: unknown) => {
        if (
          loadError instanceof DOMException &&
          loadError.name === "AbortError"
        )
          return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Academic years could not be loaded.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });
    return () => controller.abort();
  }, []);

  async function handleSave(input: AcademicYearInput) {
    if (editing) {
      await updateAcademicYear(editing.id, input);
      toast.success("Academic year updated");
    } else {
      await createAcademicYear(input);
      toast.success("Academic year created");
    }
    setEditing(null);
    await load();
  }

  async function handleSetCurrent() {
    if (!settingCurrent) return;
    await setCurrentAcademicYear(settingCurrent.id);
    toast.success(`${settingCurrent.name} is now current`);
    setSettingCurrent(null);
    await load();
  }

  async function handleDelete() {
    if (!deleting) return;
    await deleteAcademicYear(deleting.id);
    const name = deleting.name;
    setDeleting(null);
    await load();
    return { toast: { title: `${name} deleted` } };
  }

  const items = data?.items ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-[28px] font-bold tracking-tight text-[#102c40] sm:text-[32px]">
            Academic Years
          </h1>
          <p className="text-[15px] text-[#526a7a]">
            Manage the school calendar and choose the active academic period.
          </p>
        </div>
        <Button
          className="gap-2 self-start sm:self-auto"
          onClick={() => {
            setEditing(null);
            setDialogOpen(true);
          }}
        >
          <Plus className="size-4" aria-hidden="true" />
          Add academic year
        </Button>
      </div>

      <section
        aria-label="Academic year summary"
        className="grid gap-4 sm:grid-cols-2"
      >
        <Card className="border-[#dce9f1] bg-[#f2f8fc] shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-sm font-semibold text-[#526a7a]">
                Total academic years
              </p>
              {isLoading ? (
                <Skeleton className="mt-2 h-9 w-14" />
              ) : (
                <p className="mt-1 text-3xl font-bold text-[#102c40]">
                  {data?.summary.total ?? 0}
                </p>
              )}
            </div>
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#dceef7] text-[#086b98]">
              <CalendarDays className="size-5" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-[#d5e9de] bg-[#f2faf6] shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#526a7a]">
                Current academic year
              </p>
              {isLoading ? (
                <Skeleton className="mt-2 h-9 w-36" />
              ) : (
                <p className="mt-1 truncate text-2xl font-bold text-success">
                  {data?.summary.current ?? "Not set"}
                </p>
              )}
            </div>
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-success/10 text-success">
              <CheckCircle2 className="size-5" />
            </div>
          </CardContent>
        </Card>
      </section>

      <section
        className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
        aria-label="Academic years list"
      >
        <div className="border-b border-border px-5 py-4">
          <h2 className="text-lg font-bold text-[#102c40]">
            Academic year history
          </h2>
          <p className="text-sm text-[#526a7a]">
            Dates cannot overlap with another academic year.
          </p>
        </div>

        {error ? (
          <div
            role="alert"
            className="flex min-h-64 flex-col items-center justify-center gap-3 px-6 text-center"
          >
            <p className="font-semibold text-destructive">
              Unable to load academic years
            </p>
            <p className="max-w-md text-sm text-muted-foreground">{error}</p>
            <Button variant="outline" onClick={() => void load()}>
              <RefreshCw className="size-4" />
              Try again
            </Button>
          </div>
        ) : isLoading ? (
          <div className="space-y-3 p-5" aria-label="Loading academic years">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-14 w-full" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            icon={CalendarDays}
            title="No academic years yet"
            description="Create the first academic year for this school."
            className="min-h-64 rounded-none border-0"
            action={
              <Button variant="outline" onClick={() => setDialogOpen(true)}>
                <Plus className="size-4" />
                Create academic year
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/35 hover:bg-muted/35">
                  <TableHead className="pl-5">Academic year</TableHead>
                  <TableHead>Start date</TableHead>
                  <TableHead>End date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-5 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id} className="h-16">
                    <TableCell className="pl-5 font-semibold text-[#102c40]">
                      {item.name}
                    </TableCell>
                    <TableCell className="text-[#526a7a]">
                      {formatDate(item.startDate)}
                    </TableCell>
                    <TableCell className="text-[#526a7a]">
                      {formatDate(item.endDate)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={STATUS_STYLES[item.status]}
                      >
                        {item.status.charAt(0) +
                          item.status.slice(1).toLowerCase()}
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-5 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label={`Actions for ${item.name}`}
                            />
                          }
                        >
                          <MoreHorizontal className="size-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem
                            onClick={() => {
                              setEditing(item);
                              setDialogOpen(true);
                            }}
                          >
                            <Pencil className="size-4" />
                            Edit
                          </DropdownMenuItem>
                          {!item.isCurrent ? (
                            <DropdownMenuItem
                              onClick={() => setSettingCurrent(item)}
                            >
                              <Star className="size-4" />
                              Set as current
                            </DropdownMenuItem>
                          ) : null}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            variant="destructive"
                            onClick={() => setDeleting(item)}
                          >
                            <Trash2 className="size-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>

      <AcademicYearDialog
        key={`${editing?.id ?? "new"}-${dialogOpen ? "open" : "closed"}`}
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) setEditing(null);
        }}
        academicYear={editing}
        onSubmit={handleSave}
      />
      <ConfirmationDialog
        open={settingCurrent !== null}
        onOpenChange={(open) => !open && setSettingCurrent(null)}
        title={`Set ${settingCurrent?.name ?? "academic year"} as current?`}
        description="This replaces the school's current academic year. Existing academic records are not changed."
        confirmLabel="Set as current"
        loadingLabel="Updating..."
        variant="positive"
        onConfirm={handleSetCurrent}
        errorToastTitle="Current year update failed"
      />
      <ConfirmationDialog
        open={deleting !== null}
        onOpenChange={(open) => !open && setDeleting(null)}
        title={`Delete ${deleting?.name ?? "academic year"}?`}
        description="This is permanent. Academic years linked to classes or student enrollments cannot be deleted."
        confirmLabel="Delete academic year"
        loadingLabel="Deleting..."
        variant="destructive"
        typedConfirmation={deleting ? { value: deleting.name } : undefined}
        onConfirm={handleDelete}
        errorToastTitle="Academic year could not be deleted"
      />
    </div>
  );
}
