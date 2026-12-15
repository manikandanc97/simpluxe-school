"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { cn } from "cn";
import { AlertCircle } from "lucide-react";
import { SchoolIllustration } from "@/components/brand/school-illustration";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { brandConfig } from "@/config/brand";
import { GoogleOAuthButton } from "./google-oauth-button";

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
  const searchParams = useSearchParams();
  const oauthError = searchParams.get("oauthError");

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

        {/* Centered Google-First Login */}
        <div className="mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-center py-6 lg:py-0">
          <div className="space-y-2">
            <h2 className="text-[28px] font-bold leading-tight tracking-[-0.02em] text-[#102c40] sm:text-[32px]">
              Welcome back
            </h2>
            <p className="text-[15px] font-normal leading-normal text-[#526a7a] sm:text-[16px]">
              Sign in with your school-authorized Google account.
            </p>
          </div>

          <div className="mt-8 space-y-5">
            {oauthError ? (
              <Alert variant="destructive" role="alert">
                <AlertCircle className="size-4" />
                <AlertDescription>{oauthError}</AlertDescription>
              </Alert>
            ) : null}

            <GoogleOAuthButton
              portalId="common"
              className="h-[54px] rounded-[10px] border-[#cedce4] bg-white text-[15px] font-semibold text-[#102c40] shadow-xs transition-colors hover:border-[#086b98]/50 hover:bg-[#eaf4f9]/40 focus-visible:border-[#086b98] focus-visible:ring-3 focus-visible:ring-[#086b98]/20"
            />

            <p className="text-[13px] font-normal leading-relaxed text-[#526a7a]">
              Access is restricted to pre-authorized School Admin, Teacher, and
              Parent accounts. Need access? Contact your school administrator.
            </p>
          </div>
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
