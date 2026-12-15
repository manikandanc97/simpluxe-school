"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowLeft, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Alert, AlertDescription } from "@/components/ui/alert";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { portalConfigs } from "@/config/navigation";
import {
  fetchPendingPortalSchools,
  portalLoginSchema,
  selectPortalSchool,
  signInSchoolPortal,
  signOutPortalSession,
  type PortalLoginValues,
  type SchoolChoice,
  type SchoolPortalId,
} from "../lib/portal-login";
import { GoogleOAuthButton } from "./google-oauth-button";

interface PortalLoginFormProps {
  portalId: SchoolPortalId;
}

export function PortalLoginForm({ portalId }: PortalLoginFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const portal = portalConfigs[portalId];
  const Icon = portal.icon;

  const [authError, setAuthError] = React.useState<string | null>(null);
  const [schools, setSchools] = React.useState<SchoolChoice[]>([]);
  const [selectedSchoolId, setSelectedSchoolId] = React.useState("");
  const [oauthSchoolSelection, setOauthSchoolSelection] = React.useState(false);
  const [selectingSchool, setSelectingSchool] = React.useState(false);
  const displayedError = authError ?? searchParams.get("oauthError");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PortalLoginValues>({
    resolver: zodResolver(portalLoginSchema),
    defaultValues: { email: "", password: "" },
  });

  React.useEffect(() => {
    if (searchParams.get("selectSchool") === "1") {
      let active = true;
      void fetchPendingPortalSchools(portalId).then((loadedSchools) => {
        if (!active) return;
        if (loadedSchools.length > 0) {
          setSchools(loadedSchools);
          setSelectedSchoolId(loadedSchools[0].id);
          setOauthSchoolSelection(true);
        } else {
          setAuthError("Select a school to continue or sign in again.");
        }
      });
      return () => {
        active = false;
      };
    }
  }, [portalId, searchParams]);

  async function onSubmit(values: PortalLoginValues) {
    setAuthError(null);
    const result = await signInSchoolPortal(
      portalId,
      values,
      selectedSchoolId || undefined,
    );
    if (!result.ok) {
      if (result.schools?.length) {
        setSchools(result.schools);
        setSelectedSchoolId(result.schools[0].id);
      }
      setAuthError(result.error);
      toast.error("Sign in failed", { description: result.error });
      return;
    }
    router.replace(portal.basePath);
    router.refresh();
  }

  async function handleOAuthSchoolContinue(event: React.FormEvent) {
    event.preventDefault();
    if (!selectedSchoolId) {
      setAuthError("Please select a school to continue.");
      return;
    }
    setSelectingSchool(true);
    setAuthError(null);
    const result = await selectPortalSchool(portalId, selectedSchoolId);
    setSelectingSchool(false);
    if (!result.ok) {
      setAuthError(result.error);
      toast.error("Unable to select school", { description: result.error });
      return;
    }
    router.replace(portal.basePath);
    router.refresh();
  }

  async function handleResetAccount() {
    await signOutPortalSession();
    setOauthSchoolSelection(false);
    setSchools([]);
    setSelectedSchoolId("");
    setAuthError(null);
    router.replace(portal.loginPath);
  }

  const selectedSchool = schools.find((s) => s.id === selectedSchoolId);
  const selectedSchoolLabel = selectedSchool
    ? `${selectedSchool.name}${selectedSchool.code ? ` (${selectedSchool.code})` : ""}`
    : undefined;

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

          {oauthSchoolSelection ? (
            <form onSubmit={handleOAuthSchoolContinue} noValidate>
              <CardContent className="space-y-4">
                {displayedError ? (
                  <Alert variant="destructive" role="alert">
                    <AlertCircle className="size-4" />
                    <AlertDescription>{displayedError}</AlertDescription>
                  </Alert>
                ) : null}

                <div className="space-y-1.5">
                  <Label htmlFor={`${portalId}-oauth-school`}>
                    Select your school
                  </Label>
                  <Select
                    value={selectedSchoolId}
                    onValueChange={(value) => {
                      if (value) setSelectedSchoolId(value);
                    }}
                    disabled={selectingSchool}
                  >
                    <SelectTrigger
                      id={`${portalId}-oauth-school`}
                      className="h-10 w-full bg-background data-[size=default]:h-10"
                    >
                      <SelectValue placeholder="Select a school">
                        {selectedSchoolLabel}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {schools.map((school) => (
                        <SelectItem key={school.id} value={school.id}>
                          {school.name}
                          {school.code ? ` (${school.code})` : ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
              <CardFooter className="mt-4 flex-col gap-3">
                <Button
                  type="submit"
                  className="w-full"
                  disabled={selectingSchool}
                >
                  {selectingSchool ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Continuing...
                    </>
                  ) : (
                    "Continue to portal"
                  )}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="w-full"
                  disabled={selectingSchool}
                  onClick={handleResetAccount}
                >
                  Use another account
                </Button>
              </CardFooter>
            </form>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <CardContent className="space-y-4">
                {displayedError ? (
                  <Alert variant="destructive" role="alert">
                    <AlertCircle className="size-4" />
                    <AlertDescription>{displayedError}</AlertDescription>
                  </Alert>
                ) : null}

                <GoogleOAuthButton
                  portalId={portalId}
                  schoolId={selectedSchoolId || undefined}
                  disabled={isSubmitting}
                />

                <div className="relative flex items-center py-1">
                  <div className="grow border-t border-border" />
                  <span className="mx-3 shrink-0 text-xs uppercase tracking-wider text-muted-foreground">
                    or continue with email
                  </span>
                  <div className="grow border-t border-border" />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor={`${portalId}-email`}>Email</Label>
                  <Input
                    id={`${portalId}-email`}
                    type="email"
                    autoComplete="email"
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.email)}
                    {...register("email")}
                  />
                  {errors.email ? (
                    <p className="text-xs text-destructive">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor={`${portalId}-password`}>Password</Label>
                  <Input
                    id={`${portalId}-password`}
                    type="password"
                    autoComplete="current-password"
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.password)}
                    {...register("password")}
                  />
                  {errors.password ? (
                    <p className="text-xs text-destructive">
                      {errors.password.message}
                    </p>
                  ) : null}
                </div>

                {schools.length > 0 ? (
                  <div className="space-y-1.5">
                    <Label htmlFor={`${portalId}-school`}>School</Label>
                    <Select
                      value={selectedSchoolId}
                      onValueChange={(value) => {
                        if (value) setSelectedSchoolId(value);
                      }}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger
                        id={`${portalId}-school`}
                        className="h-10 w-full bg-background data-[size=default]:h-10"
                      >
                        <SelectValue placeholder="Select a school">
                          {selectedSchoolLabel}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {schools.map((school) => (
                          <SelectItem key={school.id} value={school.id}>
                            {school.name}
                            {school.code ? ` (${school.code})` : ""}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ) : null}
              </CardContent>
              <CardFooter className="mt-4 flex-col gap-3">
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    "Sign in"
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  nativeButton={false}
                  render={<Link href="/" />}
                  className="self-start"
                >
                  <ArrowLeft className="size-3.5" />
                  All Portals
                </Button>
              </CardFooter>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}
