"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowLeft, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  signInSuperAdmin,
  superAdminLoginSchema,
  type SuperAdminLoginValues,
} from "@/features/auth/lib/super-admin-login";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { portalConfigs } from "@/config/navigation";
import { GoogleOAuthButton } from "./google-oauth-button";

export function SuperAdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const portal = portalConfigs["super-admin"];
  const ShieldIcon = portal.icon;
  const [authError, setAuthError] = React.useState<string | null>(null);
  const [showPassword, setShowPassword] = React.useState(false);
  const displayedError = authError ?? searchParams.get("oauthError");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SuperAdminLoginValues>({
    resolver: zodResolver(superAdminLoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: SuperAdminLoginValues) {
    setAuthError(null);
    const result = await signInSuperAdmin(values);

    if (!result.ok) {
      setAuthError(result.error);
      toast.error("Sign in failed", { description: result.error });
      return;
    }

    toast.success("Signed in successfully", {
      description: "Redirecting to Super Admin portal...",
    });
    router.replace("/super-admin");
    router.refresh();
  }

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-secondary px-4 py-8 sm:py-12 dark:bg-background">
      <div className="w-full max-w-[432px] space-y-6">
        <div className="flex justify-center">
          <Link
            href="/"
            className="rounded-lg p-1 outline-none transition-opacity hover:opacity-90 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <BrandLogo />
          </Link>
        </div>

        <Card className="gap-0 rounded-2xl border border-border/80 bg-card p-0 shadow-[0_8px_30px_rgb(15,23,42,0.06)] ring-0">
          <CardHeader className="items-center justify-items-center gap-0 px-6 pt-8 pb-6 text-center sm:px-8 sm:pt-9">
            <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-secondary text-primary ring-1 ring-primary/10">
              <ShieldIcon className="size-5" aria-hidden="true" />
            </div>
            <CardTitle>
              <h1 className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-[22px]">
                {portal.label}
              </h1>
            </CardTitle>
            <CardDescription className="mt-1.5 text-sm text-muted-foreground">
              Sign in to manage your platform.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-6 pb-8 sm:px-8 sm:pb-9">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              {displayedError ? (
                <Alert
                  variant="destructive"
                  role="alert"
                  className="rounded-xl border-destructive/25 bg-destructive/5"
                >
                  <AlertCircle className="size-4" aria-hidden="true" />
                  <AlertDescription>{displayedError}</AlertDescription>
                </Alert>
              ) : null}

              <GoogleOAuthButton
                portalId="super-admin"
                disabled={isSubmitting}
                className="h-12 rounded-xl border-border bg-card text-sm font-medium text-foreground shadow-xs hover:bg-secondary/60"
              />

              <div className="relative flex items-center py-0.5">
                <div className="grow border-t border-border/80" />
                <span className="mx-3 shrink-0 text-xs font-medium text-muted-foreground">
                  or continue with email
                </span>
                <div className="grow border-t border-border/80" />
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="super-admin-email"
                    className="text-sm font-medium text-foreground"
                  >
                    Email
                  </Label>
                  <div className="relative">
                    <Mail
                      className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      id="super-admin-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      enterKeyHint="next"
                      spellCheck={false}
                      required
                      placeholder="admin@simpluxe.edu"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "super-admin-email-error" : undefined
                      }
                      className="h-12 rounded-xl border-border bg-background pr-3.5 pl-10 text-sm shadow-none transition-colors placeholder:text-muted-foreground/75 focus-visible:bg-card"
                      {...register("email")}
                    />
                  </div>
                  {errors.email ? (
                    <p
                      id="super-admin-email-error"
                      role="alert"
                      className="text-xs font-medium text-destructive"
                    >
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="super-admin-password"
                    className="text-sm font-medium text-foreground"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Lock
                      className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      id="super-admin-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      enterKeyHint="done"
                      required
                      placeholder="Enter your password"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.password)}
                      aria-describedby={
                        errors.password ? "super-admin-password-error" : undefined
                      }
                      className="h-12 rounded-xl border-border bg-background pr-11 pl-10 text-sm shadow-none transition-colors placeholder:text-muted-foreground/75 focus-visible:bg-card"
                      {...register("password")}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => setShowPassword((prev) => !prev)}
                      disabled={isSubmitting}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      aria-pressed={showPassword}
                      className="absolute top-1/2 right-2 -translate-y-1/2 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="size-4" aria-hidden="true" />
                      ) : (
                        <Eye className="size-4" aria-hidden="true" />
                      )}
                    </Button>
                  </div>
                  {errors.password ? (
                    <p
                      id="super-admin-password-error"
                      role="alert"
                      className="text-xs font-medium text-destructive"
                    >
                      {errors.password.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="pt-1">
                <Button
                  type="submit"
                  className="h-12 w-full rounded-xl bg-primary text-sm font-medium text-primary-foreground shadow-xs hover:bg-brand-primary-hover"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      Signing in...
                    </>
                  ) : (
                    "Sign in"
                  )}
                </Button>
              </div>

              <div className="flex justify-center pt-1">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <ArrowLeft className="size-3.5" aria-hidden="true" />
                  Back to school login
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
