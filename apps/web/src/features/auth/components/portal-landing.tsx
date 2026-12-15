"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  School,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { SchoolIllustration } from "@/components/brand/school-illustration";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { brandConfig } from "@/config/brand";
import { portalConfigs, type PortalId } from "@/config/navigation";
import {
  signInSuperAdmin,
  superAdminLoginSchema,
  type SuperAdminLoginValues,
} from "@/features/auth/lib/super-admin-login";

const PORTAL_TABS: ReadonlyArray<{
  id: PortalId;
  label: string;
  icon: LucideIcon;
}> = [
  { id: "super-admin", label: "Super Admin", icon: ShieldCheck },
  { id: "school-admin", label: "School Admin", icon: School },
  { id: "teacher", label: "Teacher", icon: BookOpen },
  { id: "parent", label: "Parent", icon: Users },
];

function LandingBrandWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        aria-hidden="true"
        className="flex size-7 shrink-0 items-center justify-center"
      >
        <img
          src="/images/landing/shield-check.svg"
          alt=""
          className="h-[22.8px] w-[20.47px]"
        />
      </div>
      <div className="flex items-baseline gap-2.5">
        <span
          className={cn(
            "font-bold leading-none tracking-tight text-[#086b98]",
            compact ? "text-[22px]" : "text-[25px]",
          )}
        >
          {brandConfig.shortName}
        </span>
        <span className="text-[11px] font-bold leading-none tracking-[1.32px] text-[#086b98] uppercase">
          {brandConfig.productTag}
        </span>
      </div>
    </div>
  );
}

export function PortalLanding() {
  const router = useRouter();
  const [activePortal, setActivePortal] =
    React.useState<PortalId>("super-admin");
  const [showPassword, setShowPassword] = React.useState(false);
  const [authError, setAuthError] = React.useState<string | null>(null);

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

  const selectedPortal = portalConfigs[activePortal];

  return (
    <div className="min-h-dvh bg-white text-[#102c40] lg:flex">
      {/* Left Brand & Illustration Column */}
      <aside className="hidden lg:flex lg:p-4 lg:pr-0">
        <div className="flex h-[calc(100dvh-2rem)] min-h-[580px] w-[440px] flex-col justify-between rounded-[24px] bg-[#eaf4f9] p-7 xl:w-[664px] xl:p-[clamp(28px,5.3vh,48px)]">
          <div className="shrink-0">
            <Link
              href="/"
              className="inline-flex rounded-md outline-none focus-visible:ring-2 focus-visible:ring-[#086b98]"
            >
              <LandingBrandWordmark />
            </Link>

            <div className="mt-7 xl:mt-[clamp(24px,6vh,56px)]">
              <h1 className="text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-[#102c40] xl:text-[clamp(34px,4.7vh,42px)] xl:leading-[1.19]">
                One platform.
                <br />
                Every school.
              </h1>
              <p className="mt-2.5 text-[15px] font-normal leading-normal text-[#526a7a] xl:mt-3 xl:text-[clamp(15px,1.9vh,17px)]">
                Connecting schools, teachers and families.
              </p>
            </div>
          </div>

          <div className="my-4 flex min-h-0 flex-1 items-center justify-center">
            <SchoolIllustration className="h-full max-h-[400px] w-auto max-w-full" />
          </div>

          <p className="shrink-0 text-[13px] font-normal leading-normal text-[#526a7a]">
            A Simpluxe Technologies product
          </p>
        </div>
      </aside>

      {/* Right Authentication Column */}
      <main className="flex min-h-dvh flex-1 flex-col justify-between bg-white px-5 py-6 sm:px-8 sm:py-8 lg:h-dvh lg:min-h-[612px] lg:py-8 lg:pl-4 lg:pr-0">
        {/* Mobile & Tablet Brand Header */}
        <div className="mx-auto w-full max-w-[480px] lg:hidden">
          <div className="flex items-center justify-between rounded-2xl bg-[#eaf4f9] px-4 py-3.5">
            <Link
              href="/"
              className="inline-flex rounded-md outline-none focus-visible:ring-2 focus-visible:ring-[#086b98]"
            >
              <LandingBrandWordmark compact />
            </Link>
            <span className="hidden text-xs font-normal text-[#526a7a] sm:inline">
              One platform. Every school.
            </span>
          </div>
        </div>

        {/* Centered Login Form */}
        <div className="mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-center py-6 lg:py-0">
          <div className="space-y-2">
            <h2 className="text-[28px] font-bold leading-tight tracking-[-0.02em] text-[#102c40] sm:text-[32px]">
              Welcome back
            </h2>
            <p className="text-[15px] font-normal leading-normal text-[#526a7a] sm:text-[16px]">
              Choose your portal to sign in.
            </p>
          </div>

          {/* Role Portal Tabs */}
          <div
            role="tablist"
            aria-label="Portal selection"
            className="mt-6 grid grid-cols-4 gap-1 rounded-[12px] bg-[#edf3f6] p-1"
          >
            {PORTAL_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activePortal === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`portal-panel-${tab.id}`}
                  id={`portal-tab-${tab.id}`}
                  onClick={() => {
                    setActivePortal(tab.id);
                    setAuthError(null);
                  }}
                  className={cn(
                    "flex h-[68px] cursor-pointer flex-col items-center justify-center gap-[5px] rounded-[9px] px-1 text-center transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#086b98]",
                    isActive
                      ? "bg-[#086b98] text-white"
                      : "text-[#526a7a] hover:bg-white/60 hover:text-[#102c40]",
                  )}
                >
                  <Icon className="size-[19px] shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-bold leading-tight sm:text-[13px]">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Portal Panel */}
          {activePortal === "super-admin" ? (
            <form
              id="portal-panel-super-admin"
              role="tabpanel"
              aria-labelledby="portal-tab-super-admin"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="mt-6 space-y-6"
            >
              {authError ? (
                <Alert variant="destructive" role="alert">
                  <AlertCircle className="size-4" />
                  <AlertDescription>{authError}</AlertDescription>
                </Alert>
              ) : null}

              <div className="space-y-[9px]">
                <Label
                  htmlFor="landing-email"
                  className="text-[14px] font-bold leading-normal text-[#102c40]"
                >
                  Email address
                </Label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute top-1/2 left-[15px] size-[19px] -translate-y-1/2 text-[#526a7a]"
                    aria-hidden="true"
                  />
                  <Input
                    id="landing-email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email address"
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.email)}
                    className="h-[54px] rounded-[10px] border-[#cedce4] bg-white pr-4 pl-[45px] text-[15px] text-[#102c40] placeholder:text-[#526a7a] focus-visible:border-[#086b98] focus-visible:ring-3 focus-visible:ring-[#086b98]/20 md:text-[15px]"
                    {...register("email")}
                  />
                </div>
                {errors.email ? (
                  <p className="text-xs text-destructive">
                    {errors.email.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-[9px]">
                <Label
                  htmlFor="landing-password"
                  className="text-[14px] font-bold leading-normal text-[#102c40]"
                >
                  Password
                </Label>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute top-1/2 left-[15px] size-[19px] -translate-y-1/2 text-[#526a7a]"
                    aria-hidden="true"
                  />
                  <Input
                    id="landing-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.password)}
                    className="h-[54px] rounded-[10px] border-[#cedce4] bg-white pr-[48px] pl-[45px] text-[15px] text-[#102c40] placeholder:text-[#526a7a] focus-visible:border-[#086b98] focus-visible:ring-3 focus-visible:ring-[#086b98]/20 md:text-[15px]"
                    {...register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-[15px] -translate-y-1/2 cursor-pointer rounded p-0.5 text-[#526a7a] transition-colors outline-none hover:text-[#102c40] focus-visible:ring-2 focus-visible:ring-[#086b98]"
                  >
                    {showPassword ? (
                      <EyeOff className="size-[19px]" aria-hidden="true" />
                    ) : (
                      <Eye className="size-[19px]" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.password ? (
                  <p className="text-xs text-destructive">
                    {errors.password.message}
                  </p>
                ) : null}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-[54px] w-full cursor-pointer gap-[10px] rounded-[10px] bg-[#086b98] text-[16px] font-bold text-white hover:bg-[#075985] focus-visible:ring-3 focus-visible:ring-[#086b98]/30"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-[19px] animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight className="size-[19px]" aria-hidden="true" />
                  </>
                )}
              </Button>

              <p className="text-[13px] font-normal leading-normal text-[#526a7a]">
                Need access? Contact your school administrator.
              </p>
            </form>
          ) : (
            <div
              id={`portal-panel-${activePortal}`}
              role="tabpanel"
              aria-labelledby={`portal-tab-${activePortal}`}
              className="mt-6 space-y-5"
            >
              <div className="rounded-[12px] border border-[#cedce4] bg-[#eaf4f9]/50 p-5">
                <p className="text-[15px] font-bold text-[#102c40]">
                  {selectedPortal.label} Portal
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#526a7a]">
                  {selectedPortal.description} Sign-in for{" "}
                  {selectedPortal.label} is not enabled on the landing page yet.
                </p>
                <div className="mt-4">
                  <Button
                    type="button"
                    nativeButton={false}
                    render={<Link href={selectedPortal.loginPath} />}
                    className="h-[44px] gap-2 rounded-[10px] bg-[#086b98] px-4 text-[14px] font-bold text-white hover:bg-[#075985]"
                  >
                    Go to {selectedPortal.label} portal
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <p className="text-[13px] font-normal leading-normal text-[#526a7a]">
                Need access? Contact your school administrator.
              </p>
            </div>
          )}
        </div>

        {/* Right Footer */}
        <footer className="mx-auto flex w-full max-w-[480px] shrink-0 items-center justify-between pt-4 text-[12px] font-normal text-[#526a7a] lg:pt-2">
          <span>© Simpluxe School</span>
          <span className="lg:hidden">A Simpluxe Technologies product</span>
        </footer>
      </main>
    </div>
  );
}
