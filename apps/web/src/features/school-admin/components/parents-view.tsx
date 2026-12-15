"use client";

import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  GraduationCap,
  Link2,
  MoreHorizontal,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  UserCheck,
  UserRoundCheck,
  UserX,
  Users,
  X,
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
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import {
  createParent,
  fetchParents,
  fetchSelectableStudents,
  linkParentStudent,
  unlinkParentStudent,
  updateParent,
  updateParentStatus,
  type CreateParentInput,
  type LinkParentStudentInput,
  type ParentItem,
  type ParentLinkedStudentItem,
  type ParentMembershipStatus,
  type ParentRelationshipValue,
  type ParentStatusFilterValue,
  type ParentsResponse,
  type SelectableStudentItem,
  type UpdateParentInput,
} from "../lib/parents-api";
import { LinkStudentDialog } from "./link-student-dialog";
import { ParentDetailDialog } from "./parent-detail-dialog";
import { ParentDialog } from "./parent-dialog";

const PAGE_SIZE = 10;

function statusBadgeVariant(status: ParentMembershipStatus) {
  if (status === "ACTIVE") return "default" as const;
  if (status === "SUSPENDED") return "destructive" as const;
  return "secondary" as const;
}

function statusLabel(status: ParentMembershipStatus) {
  if (status === "ACTIVE") return "Active";
  if (status === "SUSPENDED") return "Inactive";
  return "Invited";
}

function relationshipShort(relationship: ParentRelationshipValue) {
  if (relationship === "MOTHER") return "Mother";
  if (relationship === "FATHER") return "Father";
  return "Guardian";
}

export function ParentsView() {
  const [data, setData] = React.useState<ParentsResponse | null>(null);
  const [students, setStudents] = React.useState<SelectableStudentItem[]>([]);
  const [searchInput, setSearchInput] = React.useState("");
  const [debouncedSearch, setDebouncedSearch] = React.useState("");
  const [statusFilter, setStatusFilter] =
    React.useState<ParentStatusFilterValue>("ALL");
  const [page, setPage] = React.useState(1);

  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [parentDialogOpen, setParentDialogOpen] = React.useState(false);
  const [editingParent, setEditingParent] = React.useState<ParentItem | null>(
    null,
  );
  const [viewingParentId, setViewingParentId] = React.useState<string | null>(
    null,
  );
  const [linkingParentId, setLinkingParentId] = React.useState<string | null>(
    null,
  );

  const [statusConfirmTarget, setStatusConfirmTarget] = React.useState<{
    parent: ParentItem;
    nextStatus: "ACTIVE" | "SUSPENDED";
  } | null>(null);

  const [unlinkConfirmTarget, setUnlinkConfirmTarget] = React.useState<{
    parent: ParentItem;
    link: ParentLinkedStudentItem;
  } | null>(null);

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const load = React.useCallback(
    async (signal?: AbortSignal) => {
      setIsLoading(true);
      setError(null);
      try {
        const [parentsRes, studentsRes] = await Promise.all([
          fetchParents(
            {
              search: debouncedSearch || undefined,
              status: statusFilter,
              page,
              pageSize: PAGE_SIZE,
            },
            signal,
          ),
          fetchSelectableStudents(signal),
        ]);
        setData(parentsRes);
        setStudents(studentsRes);
      } catch (loadError) {
        if (
          loadError instanceof DOMException &&
          loadError.name === "AbortError"
        ) {
          return;
        }
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Parents could not be loaded.",
        );
      } finally {
        if (!signal?.aborted) setIsLoading(false);
      }
    },
    [debouncedSearch, statusFilter, page],
  );

  React.useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      fetchParents(
        {
          search: debouncedSearch || undefined,
          status: statusFilter,
          page,
          pageSize: PAGE_SIZE,
        },
        controller.signal,
      ),
      fetchSelectableStudents(controller.signal),
    ])
      .then(([parentsRes, studentsRes]) => {
        setData(parentsRes);
        setStudents(studentsRes);
        setError(null);
      })
      .catch((loadError: unknown) => {
        if (
          loadError instanceof DOMException &&
          loadError.name === "AbortError"
        ) {
          return;
        }
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Parents could not be loaded.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });
    return () => controller.abort();
  }, [debouncedSearch, statusFilter, page]);

  const viewingParent = React.useMemo(
    () =>
      data?.items.find((item) => item.membershipId === viewingParentId) ?? null,
    [data, viewingParentId],
  );

  const linkingParent = React.useMemo(
    () =>
      data?.items.find((item) => item.membershipId === linkingParentId) ?? null,
    [data, linkingParentId],
  );

  async function handleCreate(values: CreateParentInput) {
    const created = await createParent(values);
    toast.success(
      created.provisioning === "EXISTING_USER"
        ? `Assigned Parent role to ${created.fullName}.`
        : `Provisioned Google account for ${created.fullName}.`,
    );
    await load();
  }

  async function handleUpdate(membershipId: string, values: UpdateParentInput) {
    const updated = await updateParent(membershipId, values);
    toast.success(`Updated ${updated.fullName}.`);
    await load();
  }

  async function handleConfirmStatusChange() {
    if (!statusConfirmTarget) return;
    const { parent, nextStatus } = statusConfirmTarget;
    try {
      await updateParentStatus(parent.membershipId, nextStatus);
      toast.success(
        nextStatus === "SUSPENDED"
          ? `Deactivated ${parent.fullName}.`
          : `Reactivated ${parent.fullName}.`,
      );
      setStatusConfirmTarget(null);
      await load();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not update parent status.",
      );
    }
  }

  async function handleLinkStudent(
    membershipId: string,
    values: LinkParentStudentInput,
  ) {
    const linked = await linkParentStudent(membershipId, values);
    toast.success(`Linked ${linked.fullName} to parent.`);
    await load();
  }

  async function handleConfirmUnlink() {
    if (!unlinkConfirmTarget) return;
    const { parent, link } = unlinkConfirmTarget;
    try {
      await unlinkParentStudent(parent.membershipId, link.linkId);
      toast.success(`Unlinked ${link.fullName} from ${parent.fullName}.`);
      setUnlinkConfirmTarget(null);
      await load();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not unlink student.",
      );
    }
  }

  const summary = data?.summary ?? {
    totalParents: 0,
    activeParents: 0,
    linkedStudents: 0,
  };
  const pagination = data?.pagination ?? {
    page: 1,
    pageSize: PAGE_SIZE,
    totalItems: 0,
    totalPages: 1,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Parents
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage parent Google accounts, status, and student guardian links.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditingParent(null);
            setParentDialogOpen(true);
          }}
        >
          <Plus className="mr-1.5 size-4" />
          Add Parent
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-border bg-card">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Total Parents
              </p>
              <p className="mt-1 text-2xl font-bold text-foreground">
                {error || (isLoading && !data) ? "—" : summary.totalParents}
              </p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Users className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Active Parents
              </p>
              <p className="mt-1 text-2xl font-bold text-foreground">
                {error || (isLoading && !data) ? "—" : summary.activeParents}
              </p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <UserRoundCheck className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Linked Students
              </p>
              <p className="mt-1 text-2xl font-bold text-foreground">
                {error || (isLoading && !data) ? "—" : summary.linkedStudents}
              </p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <GraduationCap className="size-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border bg-card">
        <CardContent className="p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search by parent name, email, phone, or student..."
                className="pl-9 pr-8"
              />
              {searchInput ? (
                <button
                  type="button"
                  onClick={() => setSearchInput("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              <Select
                value={statusFilter}
                onValueChange={(value) => {
                  setStatusFilter(value as ParentStatusFilterValue);
                  setPage(1);
                }}
              >
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All Statuses</SelectItem>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="SUSPENDED">Inactive</SelectItem>
                  <SelectItem value="INVITED">Invited</SelectItem>
                </SelectContent>
              </Select>

              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => void load()}
                disabled={isLoading}
                aria-label="Refresh parents"
              >
                <RefreshCw
                  className={`size-4 ${isLoading ? "animate-spin" : ""}`}
                />
              </Button>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30 hover:bg-muted/30">
                  <TableHead className="w-[260px]">Parent</TableHead>
                  <TableHead className="w-[140px]">Phone</TableHead>
                  <TableHead>Linked Students</TableHead>
                  <TableHead className="w-[110px]">Status</TableHead>
                  <TableHead className="w-[80px] text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading && !data ? (
                  Array.from({ length: 4 }).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <Skeleton className="h-4 w-40" />
                        <Skeleton className="mt-1.5 h-3 w-48" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-24" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-5 w-44" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-5 w-16" />
                      </TableCell>
                      <TableCell className="text-right">
                        <Skeleton className="ml-auto h-8 w-8" />
                      </TableCell>
                    </TableRow>
                  ))
                ) : error ? (
                  <TableRow>
                    <TableCell colSpan={5} className="py-10 text-center">
                      <p className="text-sm font-medium text-destructive">
                        {error}
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="mt-3"
                        onClick={() => void load()}
                      >
                        Retry
                      </Button>
                    </TableCell>
                  </TableRow>
                ) : !data || data.items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="py-8">
                      <EmptyState
                        icon={Users}
                        title="No parents found"
                        description={
                          debouncedSearch || statusFilter !== "ALL"
                            ? "Try adjusting your search or status filter."
                            : "Add your first parent account to enable parent portal access."
                        }
                        action={
                          !debouncedSearch && statusFilter === "ALL" ? (
                            <Button
                              size="sm"
                              onClick={() => {
                                setEditingParent(null);
                                setParentDialogOpen(true);
                              }}
                            >
                              <Plus className="mr-1.5 size-4" />
                              Add Parent
                            </Button>
                          ) : undefined
                        }
                      />
                    </TableCell>
                  </TableRow>
                ) : (
                  data.items.map((parent) => (
                    <TableRow key={parent.membershipId}>
                      <TableCell>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-foreground">
                            {parent.fullName}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {parent.email}
                          </p>
                        </div>
                      </TableCell>

                      <TableCell className="text-sm text-muted-foreground">
                        {parent.phone ?? "—"}
                      </TableCell>

                      <TableCell>
                        {parent.linkedStudents.length === 0 ? (
                          <span className="text-xs text-muted-foreground">
                            No students linked
                          </span>
                        ) : (
                          <div className="flex flex-wrap gap-1.5">
                            {parent.linkedStudents.map((link) => (
                              <Badge
                                key={link.linkId}
                                variant="secondary"
                                className="font-normal"
                              >
                                {link.fullName} ({relationshipShort(link.relationship)})
                              </Badge>
                            ))}
                          </div>
                        )}
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant={statusBadgeVariant(parent.membershipStatus)}
                        >
                          {statusLabel(parent.membershipStatus)}
                        </Badge>
                      </TableCell>

                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="size-8"
                                aria-label={`Actions for ${parent.fullName}`}
                              />
                            }
                          >
                            <MoreHorizontal className="size-4" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuItem
                              onClick={() =>
                                setViewingParentId(parent.membershipId)
                              }
                            >
                              <Eye className="mr-2 size-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => {
                                setEditingParent(parent);
                                setParentDialogOpen(true);
                              }}
                            >
                              <Pencil className="mr-2 size-4" />
                              Edit Parent
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() =>
                                setLinkingParentId(parent.membershipId)
                              }
                            >
                              <Link2 className="mr-2 size-4" />
                              Link Student
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {parent.membershipStatus === "ACTIVE" ? (
                              <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                onClick={() =>
                                  setStatusConfirmTarget({
                                    parent,
                                    nextStatus: "SUSPENDED",
                                  })
                                }
                              >
                                <UserX className="mr-2 size-4" />
                                Deactivate
                              </DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem
                                onClick={() =>
                                  setStatusConfirmTarget({
                                    parent,
                                    nextStatus: "ACTIVE",
                                  })
                                }
                              >
                                <UserCheck className="mr-2 size-4" />
                                Reactivate
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {pagination.totalPages > 1 ? (
            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <span>
                Page {pagination.page} of {pagination.totalPages} (
                {pagination.totalItems} total)
              </span>
              <div className="flex items-center gap-1.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={pagination.page <= 1 || isLoading}
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                >
                  <ChevronLeft className="mr-1 size-3.5" />
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={
                    pagination.page >= pagination.totalPages || isLoading
                  }
                  onClick={() =>
                    setPage((prev) =>
                      Math.min(pagination.totalPages, prev + 1),
                    )
                  }
                >
                  Next
                  <ChevronRight className="ml-1 size-3.5" />
                </Button>
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>

      <ParentDialog
        key={`${editingParent?.membershipId ?? "new"}-${parentDialogOpen ? "open" : "closed"}`}
        open={parentDialogOpen}
        onOpenChange={setParentDialogOpen}
        parent={editingParent}
        students={students}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
      />

      <ParentDetailDialog
        open={viewingParent !== null}
        onOpenChange={(open) => {
          if (!open) setViewingParentId(null);
        }}
        parent={viewingParent}
        onOpenLinkStudent={(parent) => setLinkingParentId(parent.membershipId)}
        onRequestUnlink={(parent, link) =>
          setUnlinkConfirmTarget({ parent, link })
        }
      />

      <LinkStudentDialog
        key={`${linkingParent?.membershipId ?? "none"}-${linkingParent !== null ? "open" : "closed"}`}
        open={linkingParent !== null}
        onOpenChange={(open) => {
          if (!open) setLinkingParentId(null);
        }}
        parent={linkingParent}
        students={students}
        onLink={handleLinkStudent}
      />

      <ConfirmationDialog
        open={statusConfirmTarget !== null}
        onOpenChange={(open) => {
          if (!open) setStatusConfirmTarget(null);
        }}
        title={
          statusConfirmTarget?.nextStatus === "SUSPENDED"
            ? "Deactivate parent account?"
            : "Reactivate parent account?"
        }
        description={
          statusConfirmTarget?.nextStatus === "SUSPENDED"
            ? `${statusConfirmTarget.parent.fullName} will immediately lose access to the Parent portal for this school.`
            : `${statusConfirmTarget?.parent.fullName ?? "This parent"} will regain access to the Parent portal for this school.`
        }
        confirmLabel={
          statusConfirmTarget?.nextStatus === "SUSPENDED"
            ? "Deactivate"
            : "Reactivate"
        }
        variant={
          statusConfirmTarget?.nextStatus === "SUSPENDED"
            ? "destructive"
            : "positive"
        }
        onConfirm={handleConfirmStatusChange}
      />

      <ConfirmationDialog
        open={unlinkConfirmTarget !== null}
        onOpenChange={(open) => {
          if (!open) setUnlinkConfirmTarget(null);
        }}
        title="Unlink student from parent?"
        description={
          unlinkConfirmTarget
            ? `${unlinkConfirmTarget.parent.fullName} will no longer see ${unlinkConfirmTarget.link.fullName} in the Parent portal.`
            : ""
        }
        confirmLabel="Unlink Student"
        variant="destructive"
        onConfirm={handleConfirmUnlink}
      />
    </div>
  );
}
