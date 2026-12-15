import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BrandLogo } from "@/components/brand/brand-logo";
import { portalConfigs, type PortalId } from "@/config/navigation";

interface PortalLoginPlaceholderProps {
  portalId: PortalId;
}

export function PortalLoginPlaceholder({
  portalId,
}: PortalLoginPlaceholderProps) {
  const portal = portalConfigs[portalId];
  const Icon = portal.icon;

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-center">
          <Link
            href="/"
            className="rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <BrandLogo />
          </Link>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <Badge variant="secondary">{portal.shortLabel}</Badge>
            </div>
            <CardTitle className="pt-2 text-lg font-semibold">
              {portal.label} Login
            </CardTitle>
            <CardDescription>{portal.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="rounded-lg border border-dashed border-border bg-background/60 p-4 text-sm text-muted-foreground">
              Authentication for the {portal.label} portal is not implemented yet.
              This placeholder route confirms navigation from the landing page.
            </p>
          </CardContent>
          <CardFooter className="justify-between gap-2">
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href="/" />}
            >
              <ArrowLeft className="size-3.5" />
              All Portals
            </Button>
            <Button
              variant="ghost"
              size="sm"
              nativeButton={false}
              render={<Link href={portal.basePath} />}
            >
              Portal Layout
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
