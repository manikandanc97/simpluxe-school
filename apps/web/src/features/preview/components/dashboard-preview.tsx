"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Download,
  GraduationCap,
  Plus,
  Search,
  Users,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { FormField } from "@/components/shared/form-field";
import {
  StatGridSkeleton,
  TableSkeleton,
} from "@/components/shared/loading-states";
import { portalList } from "@/config/navigation";

const kpiMetrics = [
  {
    label: "Total Enrollment",
    value: "1,240",
    change: "+4.2% vs last term",
    icon: GraduationCap,
  },
  {
    label: "Daily Attendance",
    value: "95.4%",
    change: "1,183 present today",
    icon: CheckCircle2,
  },
  {
    label: "Active Classes",
    value: "42",
    change: "Grades 1 through 12",
    icon: BookOpen,
  },
];

type RecordStatus = "Active" | "Pending" | "Review" | "Overdue";

const recentRecords: {
  id: string;
  title: string;
  category: string;
  owner: string;
  initials: string;
  date: string;
  status: RecordStatus;
}[] = [
  {
    id: "REC-101",
    title: "Grade 8 Science Lab Schedule",
    category: "Timetable",
    owner: "Rohan Verma",
    initials: "RV",
    date: "Today, 09:15 AM",
    status: "Active",
  },
  {
    id: "REC-102",
    title: "Term 2 Admission Batch",
    category: "Admissions",
    owner: "Priya Nair",
    initials: "PN",
    date: "Today, 08:30 AM",
    status: "Pending",
  },
  {
    id: "REC-103",
    title: "Parent-Teacher Meet Circular",
    category: "Notices",
    owner: "Ananya Kapoor",
    initials: "AK",
    date: "Yesterday",
    status: "Review",
  },
  {
    id: "REC-104",
    title: "Transport Route B Renewal",
    category: "Operations",
    owner: "Aarav Mehta",
    initials: "AM",
    date: "Dec 12",
    status: "Overdue",
  },
];

const statusBadgeStyles: Record<RecordStatus, string> = {
  Active: "bg-success/10 text-success border-success/20",
  Pending: "bg-warning/10 text-warning border-warning/20",
  Review: "bg-info/10 text-info border-info/20",
  Overdue: "bg-destructive/10 text-destructive border-destructive/20",
};

export function DashboardPreview() {
  const [schoolName, setSchoolName] = React.useState("Simpluxe Academy");
  const [academicCode, setAcademicCode] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const codeError =
    submitted && academicCode.trim().length < 4
      ? "Enter an academic year code (e.g. AY-2026)."
      : undefined;

  function handleValidateForm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <DashboardShell
      portalId="school-admin"
      title="Dashboard Preview"
      description="Phase 1 design system, branding tokens, and responsive portal shell validation using sample data."
      badge={<Badge variant="secondary">Dummy Data</Badge>}
      actions={
        <>
          <Button variant="outline" size="sm">
            <Download className="size-3.5" />
            Export
          </Button>
          <Button size="sm">
            <Plus className="size-3.5" />
            New Record
          </Button>
        </>
      }
      breadcrumbs={[
        { label: "Simpluxe School", href: "/" },
        { label: "Phase 1 Preview" },
      ]}
    >
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="forms">Forms &amp; Focus</TabsTrigger>
          <TabsTrigger value="states">Skeletons &amp; Empty</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {kpiMetrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <Card key={metric.label} size="sm">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1">
                    <CardDescription className="text-xs font-medium">
                      {metric.label}
                    </CardDescription>
                    <div className="flex size-7 items-center justify-center rounded-md bg-secondary text-primary">
                      <Icon className="size-3.5" aria-hidden="true" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="font-heading text-2xl font-bold tracking-tight text-foreground">
                      {metric.value}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {metric.change}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
                <div>
                  <CardTitle>Recent Campus Activity</CardTitle>
                  <CardDescription>
                    Sample records validating table density and semantic status
                    tokens.
                  </CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="text-xs">
                  View all
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-4">Item</TableHead>
                      <TableHead className="hidden sm:table-cell">
                        Category
                      </TableHead>
                      <TableHead className="hidden 2xl:table-cell">
                        Owner
                      </TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="pr-4 text-right">Updated</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentRecords.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell className="pl-4 font-medium text-foreground">
                          <div>{record.title}</div>
                          <div className="text-xs text-muted-foreground sm:hidden">
                            {record.category}
                          </div>
                        </TableCell>
                        <TableCell className="hidden text-muted-foreground sm:table-cell">
                          {record.category}
                        </TableCell>
                        <TableCell className="hidden 2xl:table-cell">
                          <div className="flex items-center gap-2">
                            <Avatar className="size-6 border border-border">
                              <AvatarFallback className="bg-secondary text-[10px] font-semibold text-primary">
                                {record.initials}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-foreground">
                              {record.owner}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={statusBadgeStyles[record.status]}
                          >
                            {record.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="pr-4 text-right text-xs text-muted-foreground">
                          {record.date}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Portal Shells</CardTitle>
                  <CardDescription>
                    Prepared role layouts ready for Phase 2 modules.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {portalList.map((portal) => {
                    const Icon = portal.icon;
                    return (
                      <Link
                        key={portal.id}
                        href={portal.basePath}
                        className="group flex items-center justify-between rounded-lg border border-border bg-background/60 px-3 py-2.5 transition-colors hover:border-primary/40 hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-card text-primary ring-1 ring-border">
                            <Icon className="size-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-foreground">
                              {portal.label}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                              {portal.shortLabel}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                      </Link>
                    );
                  })}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm">
                      Term Attendance Goal
                    </CardTitle>
                    <span className="text-xs font-semibold text-primary">
                      95.4%
                    </span>
                  </div>
                  <CardDescription>Target: 92% minimum</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Progress value={95.4} className="h-2" />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="size-3" /> Term 2
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="size-3" /> 1,183 / 1,240
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="forms" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Form Validation &amp; Focus States</CardTitle>
                <CardDescription>
                  Submit with an empty Academic Year Code to verify accessible
                  error styling.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form
                  onSubmit={handleValidateForm}
                  className="space-y-4"
                  noValidate
                >
                  <FormField
                    id="school-name"
                    label="Institution Name"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    hint="Displayed in the header and printable reports."
                    required
                  />
                  <FormField
                    id="academic-code"
                    label="Academic Year Code"
                    placeholder="AY-2026"
                    value={academicCode}
                    onChange={(e) => setAcademicCode(e.target.value)}
                    error={codeError}
                    hint="Must be at least 4 characters."
                    required
                  />
                  <div className="flex items-center gap-2 pt-1">
                    <Button type="submit" size="sm">
                      Validate Form
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setAcademicCode("");
                        setSubmitted(false);
                      }}
                    >
                      Reset
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Alert>
                <CheckCircle2 className="text-primary" />
                <AlertTitle>Accessible Focus Rings</AlertTitle>
                <AlertDescription>
                  All interactive controls use the centralized{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
                    --ring
                  </code>{" "}
                  token (<code className="font-mono text-xs">#0ea5e9</code>) for
                  keyboard focus visibility.
                </AlertDescription>
              </Alert>

              {submitted && !codeError ? (
                <Alert>
                  <CheckCircle2 className="text-success" />
                  <AlertTitle>Validation Passed</AlertTitle>
                  <AlertDescription>
                    Sample configuration for {schoolName} ({academicCode}) is
                    valid.
                  </AlertDescription>
                </Alert>
              ) : null}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="states" className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-heading text-sm font-semibold text-foreground">
              Loading Skeletons
            </h2>
            <StatGridSkeleton count={4} />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <TableSkeleton rows={4} />
            <EmptyState
              icon={Search}
              title="No matching records found"
              description="Try adjusting your search query or clearing active filters to view all school records."
              action={
                <Button variant="outline" size="sm">
                  Clear Filters
                </Button>
              }
            />
          </div>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  );
}
