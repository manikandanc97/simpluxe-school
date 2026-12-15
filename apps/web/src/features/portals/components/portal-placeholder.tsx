import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DashboardShell,
  type DashboardUserDisplay,
} from "@/components/layout/dashboard-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { portalConfigs, type PortalId } from "@/config/navigation";

interface PortalPlaceholderProps {
  portalId: PortalId;
  userDisplay?: DashboardUserDisplay;
  logoutRedirectTo?: string;
}

export function PortalPlaceholder({
  portalId,
  userDisplay,
  logoutRedirectTo,
}: PortalPlaceholderProps) {
  const portal = portalConfigs[portalId];
  const PortalIcon = portal.icon;

  return (
    <DashboardShell
      portalId={portalId}
      title={`${portal.label} Portal`}
      description={portal.description}
      badge={<Badge variant="secondary">Layout Ready</Badge>}
      userDisplay={userDisplay}
      logoutRedirectTo={logoutRedirectTo}
      actions={
        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          render={<Link href="/preview" />}
        >
          Back to Preview
          <ArrowRight className="size-3.5" />
        </Button>
      }
      breadcrumbs={[
        { label: "Preview", href: "/preview" },
        { label: `${portal.label} Portal` },
      ]}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-secondary text-primary">
                <PortalIcon className="size-4" />
              </div>
              <div>
                <CardTitle>Navigation Architecture</CardTitle>
                <CardDescription>
                  Configured groups for {portal.label}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {portal.navGroups.map((group) => (
              <div key={group.label} className="space-y-1.5">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Badge key={item.title} variant="outline" className="font-normal">
                      {item.title}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <EmptyState
          icon={Layers}
          title={`${portal.label} modules pending`}
          description="This portal shell is wired to the shared design system and navigation config. Feature modules will be added in upcoming phases."
          action={
            <Button size="sm" nativeButton={false} render={<Link href="/preview" />}>
              View Design System Preview
            </Button>
          }
        />
      </div>
    </DashboardShell>
  );
}
