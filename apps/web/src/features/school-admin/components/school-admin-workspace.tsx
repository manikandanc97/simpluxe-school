import { Building2, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export function SchoolAdminWorkspace({ user, school }: {
  user: { name: string; email: string; initials: string };
  school: { name: string; code: string };
}) {
  return (
    <DashboardShell
      portalId="school-admin"
      title={school.name}
      description="Secure School Admin workspace"
      badge={<Badge variant="secondary">{school.code}</Badge>}
      userDisplay={{ ...user, role: "School administrator" }}
      logoutRedirectTo="/school-admin/login"
      breadcrumbs={[{ label: "School Admin" }, { label: school.name }]}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2"><Building2 className="size-5 text-primary" /><CardTitle>School context</CardTitle></div>
            <CardDescription>Your session is scoped to this school.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="font-medium text-foreground">{school.name}</p>
            <p className="text-muted-foreground">School code: {school.code}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2"><ShieldCheck className="size-5 text-primary" /><CardTitle>Access active</CardTitle></div>
            <CardDescription>School Admin authorization is verified for every request.</CardDescription>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Additional operational modules will be added in later phases.</p></CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
