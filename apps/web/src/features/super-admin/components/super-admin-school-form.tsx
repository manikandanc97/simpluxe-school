"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ChevronLeft,
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { useForm } from "react-hook-form";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  schoolProfileSchema,
  type SchoolProfileFormValues,
} from "../lib/add-school-schema";
import { useSuperAdminNavGuard } from "./super-admin-shell";

const FIELD_CLASSNAME =
  "h-10 rounded-[8px] border-[#e2e9ed] bg-white px-3.5 text-base text-[#102c40] shadow-none transition-colors placeholder:text-[#8ea0ad] hover:border-[#cbd7df] focus-visible:border-[#086b98] focus-visible:ring-3 focus-visible:ring-[#086b98]/15 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/15 sm:text-[14px]";

const TEXTAREA_CLASSNAME =
  "min-h-[92px] resize-y rounded-[8px] border-[#e2e9ed] bg-white px-3.5 py-2.5 text-base text-[#102c40] shadow-none transition-colors placeholder:text-[#8ea0ad] hover:border-[#cbd7df] focus-visible:border-[#086b98] focus-visible:ring-3 focus-visible:ring-[#086b98]/15 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/15 sm:text-[14px]";

const LABEL_CLASSNAME = "text-[13px] font-medium text-[#102c40]";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) {
    return null;
  }

  return (
    <p
      id={id}
      role="alert"
      className="flex items-start gap-1.5 text-[12px] leading-snug font-medium text-destructive"
    >
      <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

function RequiredAsterisk() {
  return (
    <>
      <span className="text-destructive" aria-hidden="true">
        *
      </span>
      <span className="sr-only"> (required)</span>
    </>
  );
}

export interface SchoolFormSubmitHelpers {
  setCodeError: (message: string) => void;
  setFormError: (message: string) => void;
}

interface SchoolFormCardProps {
  defaultValues: SchoolProfileFormValues;
  submitLabel: string;
  submittingLabel: string;
  submitIcon: "create" | "save";
  requireDirtyToSubmit: boolean;
  onValidSubmit: (
    values: SchoolProfileFormValues,
    helpers: SchoolFormSubmitHelpers
  ) => Promise<void> | void;
  onDirtyChange: (dirty: boolean) => void;
  onCancel: () => void;
}

const SchoolFormCard = React.memo(function SchoolFormCard({
  defaultValues,
  submitLabel,
  submittingLabel,
  submitIcon,
  requireDirtyToSubmit,
  onValidSubmit,
  onDirtyChange,
  onCancel,
}: SchoolFormCardProps) {
  const [formError, setFormError] = React.useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<SchoolProfileFormValues>({
    resolver: zodResolver(schoolProfileSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues,
  });

  const handleFormSubmit = React.useCallback(
    async (values: SchoolProfileFormValues) => {
      setFormError(null);
      await onValidSubmit(values, {
        setCodeError: (message) =>
          setError("code", { type: "server", message }),
        setFormError: (message) => setFormError(message),
      });
    },
    [onValidSubmit, setError]
  );

  React.useEffect(() => {
    onDirtyChange(isDirty);
  }, [isDirty, onDirtyChange]);

  React.useEffect(() => {
    if (!isDirty) {
      return;
    }

    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [isDirty]);

  const SubmitIcon = submitIcon === "save" ? Save : Plus;

  return (
    <section
      aria-labelledby="school-identity-heading"
      className="rounded-[14px] border border-[#e2e9ed] bg-white shadow-[0px_3px_10px_0px_rgba(15,43,64,0.04)]"
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} noValidate>
        {formError ? (
          <div
            role="alert"
            className="mx-5 mt-5 flex items-start gap-2 rounded-[8px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-700 sm:mx-7"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{formError}</span>
          </div>
        ) : null}
        <div className="divide-y divide-[#e2e9ed]">
          <div className="grid grid-cols-1 gap-6 px-5 py-6 sm:px-7 lg:grid-cols-12 lg:gap-10 lg:py-7">
            <div className="space-y-1 lg:col-span-4">
              <h2
                id="school-identity-heading"
                className="text-[15px] leading-tight font-semibold text-[#102c40]"
              >
                School identity
              </h2>
              <p className="text-[13px] leading-relaxed text-[#526a7a]">
                Core details used to identify the school across the platform.
              </p>
            </div>

            <div className="space-y-5 lg:col-span-8">
              <div className="space-y-1.5">
                <Label htmlFor="school-name" className={LABEL_CLASSNAME}>
                  <span>School name</span>
                  <RequiredAsterisk />
                </Label>
                <Input
                  id="school-name"
                  type="text"
                  maxLength={120}
                  placeholder="e.g. Green Valley Public School"
                  autoComplete="organization"
                  enterKeyHint="next"
                  aria-required="true"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? "school-name-error" : undefined
                  }
                  className={FIELD_CLASSNAME}
                  {...register("name")}
                />
                <FieldError
                  id="school-name-error"
                  message={errors.name?.message}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="school-code" className={LABEL_CLASSNAME}>
                    <span>School code</span>
                    <RequiredAsterisk />
                  </Label>
                  <Input
                    id="school-code"
                    type="text"
                    maxLength={20}
                    placeholder="e.g. GVS-CBE-01"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    aria-required="true"
                    aria-invalid={Boolean(errors.code)}
                    aria-describedby={
                      errors.code
                        ? "school-code-hint school-code-error"
                        : "school-code-hint"
                    }
                    className={FIELD_CLASSNAME}
                    {...register("code")}
                  />
                  <p
                    id="school-code-hint"
                    className="text-[12px] leading-snug text-[#526a7a]"
                  >
                    2–20 letters, numbers, hyphens, or underscores.
                  </p>
                  <FieldError
                    id="school-code-error"
                    message={errors.code?.message}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="school-city" className={LABEL_CLASSNAME}>
                    <span>City / Town</span>
                    <RequiredAsterisk />
                  </Label>
                  <Input
                    id="school-city"
                    type="text"
                    maxLength={80}
                    placeholder="e.g. Coimbatore"
                    autoComplete="address-level2"
                    enterKeyHint="next"
                    aria-required="true"
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={
                      errors.city ? "school-city-error" : undefined
                    }
                    className={FIELD_CLASSNAME}
                    {...register("city")}
                  />
                  <FieldError
                    id="school-city-error"
                    message={errors.city?.message}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 px-5 py-6 sm:px-7 lg:grid-cols-12 lg:gap-10 lg:py-7">
            <div className="space-y-1 lg:col-span-4">
              <h2 className="text-[15px] leading-tight font-semibold text-[#102c40]">
                Contact &amp; location
              </h2>
              <p className="text-[13px] leading-relaxed text-[#526a7a]">
                Primary communication details and campus address.
              </p>
            </div>

            <div className="space-y-5 lg:col-span-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="school-email" className={LABEL_CLASSNAME}>
                    Email address
                  </Label>
                  <Input
                    id="school-email"
                    type="email"
                    inputMode="email"
                    maxLength={254}
                    placeholder="office@school.edu.in"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "school-email-error" : undefined
                    }
                    className={FIELD_CLASSNAME}
                    {...register("email")}
                  />
                  <FieldError
                    id="school-email-error"
                    message={errors.email?.message}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="school-phone" className={LABEL_CLASSNAME}>
                    Phone number
                  </Label>
                  <Input
                    id="school-phone"
                    type="tel"
                    inputMode="tel"
                    maxLength={20}
                    placeholder="e.g. +91 98765 43210"
                    autoComplete="tel"
                    enterKeyHint="next"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? "school-phone-error" : undefined
                    }
                    className={FIELD_CLASSNAME}
                    {...register("phone")}
                  />
                  <FieldError
                    id="school-phone-error"
                    message={errors.phone?.message}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="school-address" className={LABEL_CLASSNAME}>
                  Address
                </Label>
                <Textarea
                  id="school-address"
                  rows={3}
                  maxLength={300}
                  placeholder="Street address, area, and postal code"
                  autoComplete="street-address"
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={
                    errors.address ? "school-address-error" : undefined
                  }
                  className={TEXTAREA_CLASSNAME}
                  {...register("address")}
                />
                <FieldError
                  id="school-address-error"
                  message={errors.address?.message}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 rounded-b-[14px] border-t border-[#e2e9ed] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p className="text-[12px] text-[#526a7a]">
            <span className="text-destructive" aria-hidden="true">
              *
            </span>{" "}
            Required field
          </p>

          <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center">
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={onCancel}
              className="h-10 w-full gap-2 rounded-[8px] border-[#e2e9ed] bg-white px-5 text-[14px] font-medium text-[#102c40] shadow-none transition-colors hover:bg-[#f4f7fb] hover:text-[#102c40] sm:w-auto"
            >
              <X className="size-4 text-[#526a7a]" aria-hidden="true" />
              <span>Cancel</span>
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || (requireDirtyToSubmit && !isDirty)}
              className="h-10 w-full gap-2 rounded-[8px] bg-[#086b98] px-5 text-[14px] font-semibold text-white shadow-none transition-colors hover:bg-[#075985] focus-visible:ring-[#086b98]/30 sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2
                    className="size-4 animate-spin"
                    aria-hidden="true"
                  />
                  <span>{submittingLabel}</span>
                </>
              ) : (
                <>
                  <SubmitIcon className="size-4" aria-hidden="true" />
                  <span>{submitLabel}</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
    </section>
  );
});

export interface SuperAdminSchoolFormProps {
  backHref: string;
  backLabel: string;
  title: string;
  description: string;
  defaultValues: SchoolProfileFormValues;
  submitLabel: string;
  submittingLabel: string;
  submitIcon?: "create" | "save";
  requireDirtyToSubmit?: boolean;
  onValidSubmit: (
    values: SchoolProfileFormValues,
    helpers: SchoolFormSubmitHelpers
  ) => Promise<void> | void;
}

export function SuperAdminSchoolForm({
  backHref,
  backLabel,
  title,
  description,
  defaultValues,
  submitLabel,
  submittingLabel,
  submitIcon = "create",
  requireDirtyToSubmit = false,
  onValidSubmit,
}: SuperAdminSchoolFormProps) {
  const router = useRouter();
  const isDirtyRef = React.useRef(false);
  const [pendingNavHref, setPendingNavHref] = React.useState<string | null>(
    null
  );

  const handleDirtyChange = React.useCallback((dirty: boolean) => {
    isDirtyRef.current = dirty;
  }, []);

  const requestNavigation = React.useCallback(
    (href: string) => {
      if (isDirtyRef.current) {
        setPendingNavHref(href);
        return;
      }
      router.push(href);
    },
    [router]
  );

  useSuperAdminNavGuard(requestNavigation);

  const handleCancel = React.useCallback(() => {
    requestNavigation(backHref);
  }, [backHref, requestNavigation]);

  const handleBackLinkClick = React.useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }
      if (isDirtyRef.current) {
        event.preventDefault();
        setPendingNavHref(backHref);
      }
    },
    [backHref]
  );

  const handleConfirmDiscard = React.useCallback(() => {
    if (!pendingNavHref) {
      return;
    }
    const target = pendingNavHref;
    setPendingNavHref(null);
    router.push(target);
  }, [pendingNavHref, router]);

  return (
    <>
      <div className="space-y-6">
        <div className="space-y-2">
          <Link
            href={backHref}
            onClick={handleBackLinkClick}
            className="inline-flex items-center gap-1 rounded-md py-0.5 text-[13px] font-medium text-[#086b98] transition-colors hover:text-[#075985] focus-visible:ring-2 focus-visible:ring-[#086b98]/40 focus-visible:outline-none"
          >
            <ChevronLeft
              className="size-3.5"
              strokeWidth={2.25}
              aria-hidden="true"
            />
            <span>{backLabel}</span>
          </Link>

          <div className="space-y-1">
            <h1 className="text-[28px] leading-tight font-semibold tracking-tight text-[#102c40] sm:text-[32px]">
              {title}
            </h1>
            <p className="text-[15px] leading-snug text-[#526a7a]">
              {description}
            </p>
          </div>
        </div>

        <SchoolFormCard
          defaultValues={defaultValues}
          submitLabel={submitLabel}
          submittingLabel={submittingLabel}
          submitIcon={submitIcon}
          requireDirtyToSubmit={requireDirtyToSubmit}
          onValidSubmit={onValidSubmit}
          onDirtyChange={handleDirtyChange}
          onCancel={handleCancel}
        />
      </div>

      {pendingNavHref !== null ? (
        <AlertDialog
          open
          onOpenChange={(open) => {
            if (!open) {
              setPendingNavHref(null);
            }
          }}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Discard unsaved changes?</AlertDialogTitle>
              <AlertDialogDescription>
                You have unsaved school details. If you leave this page now,
                your entered information will be lost.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="gap-1.5">
                <Pencil className="size-3.5" aria-hidden="true" />
                <span>Keep editing</span>
              </AlertDialogCancel>
              <AlertDialogAction
                variant="destructive"
                onClick={handleConfirmDiscard}
                className="gap-1.5"
              >
                <Trash2 className="size-3.5" aria-hidden="true" />
                <span>Discard changes</span>
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      ) : null}
    </>
  );
}
