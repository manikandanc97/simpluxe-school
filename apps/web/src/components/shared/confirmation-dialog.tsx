"use client";

import * as React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  CircleHelp,
  Loader2,
  LogOut,
  ShieldAlert,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export type ConfirmationDialogVariant =
  | "destructive"
  | "warning"
  | "positive"
  | "neutral"
  | "brand";

export interface ConfirmationToast {
  title: string;
  description?: string;
}

export interface ConfirmationResult {
  toast?: ConfirmationToast;
}

export interface TypedConfirmation {
  value: string;
  label?: React.ReactNode;
  placeholder?: string;
  caseSensitive?: boolean;
}

interface ConfirmationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: React.ReactNode;
  description: React.ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  loadingLabel?: string;
  variant?: ConfirmationDialogVariant;
  icon?: LucideIcon;
  typedConfirmation?: TypedConfirmation;
  onConfirm: () => Promise<void | ConfirmationResult> | void | ConfirmationResult;
  successToast?: ConfirmationToast;
  errorToastTitle?: string;
  getErrorMessage?: (error: unknown) => string;
  className?: string;
}

const VARIANT_STYLES: Record<
  ConfirmationDialogVariant,
  { icon: LucideIcon; media: string; action: string; input: string }
> = {
  destructive: {
    icon: Trash2,
    media: "bg-destructive/10 text-destructive",
    action:
      "bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:border-destructive focus-visible:ring-destructive/25",
    input: "focus-visible:border-destructive focus-visible:ring-destructive/20",
  },
  warning: {
    icon: AlertTriangle,
    media: "bg-warning/10 text-warning",
    action:
      "bg-warning text-warning-foreground hover:bg-warning/90 focus-visible:border-warning focus-visible:ring-warning/25",
    input: "focus-visible:border-warning focus-visible:ring-warning/20",
  },
  positive: {
    icon: CheckCircle2,
    media: "bg-success/10 text-success",
    action:
      "bg-success text-success-foreground hover:bg-success/90 focus-visible:border-success focus-visible:ring-success/25",
    input: "focus-visible:border-success focus-visible:ring-success/20",
  },
  neutral: {
    icon: CircleHelp,
    media: "bg-muted text-muted-foreground",
    action: "bg-foreground text-background hover:bg-foreground/90",
    input: "",
  },
  brand: {
    icon: ShieldAlert,
    media: "bg-brand-accent-soft text-primary",
    action:
      "bg-primary text-primary-foreground hover:bg-brand-primary-hover focus-visible:border-primary focus-visible:ring-primary/25",
    input: "focus-visible:border-primary focus-visible:ring-primary/20",
  },
};

function defaultErrorMessage(error: unknown): string {
  return error instanceof Error && error.message.trim()
    ? error.message
    : "The action could not be completed. Please try again.";
}

export function ConfirmationDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  loadingLabel = "Working...",
  variant = "neutral",
  icon,
  typedConfirmation,
  onConfirm,
  successToast,
  errorToastTitle = "Action failed",
  getErrorMessage = defaultErrorMessage,
  className,
}: ConfirmationDialogProps) {
  const [confirmationText, setConfirmationText] = React.useState("");
  const [isPending, setIsPending] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const styles = VARIANT_STYLES[variant];
  const Icon = icon ?? (variant === "neutral" ? CircleHelp : styles.icon);

  const normalizedActual = typedConfirmation?.caseSensitive
    ? confirmationText.trim()
    : confirmationText.trim().toLocaleLowerCase();
  const normalizedExpected = typedConfirmation?.caseSensitive
    ? typedConfirmation.value.trim()
    : typedConfirmation?.value.trim().toLocaleLowerCase();
  const confirmationMatches = typedConfirmation
    ? normalizedActual === normalizedExpected
    : true;

  function handleOpenChange(nextOpen: boolean) {
    if (!isPending) {
      if (!nextOpen) {
        setConfirmationText("");
        setErrorMessage(null);
      }
      onOpenChange(nextOpen);
    }
  }

  async function handleConfirm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending || !confirmationMatches) {
      return;
    }

    setIsPending(true);
    setErrorMessage(null);
    try {
      const result = await onConfirm();
      const toastContent = result?.toast ?? successToast;
      if (toastContent) {
        toast.success(toastContent.title, {
          description: toastContent.description,
        });
      }
      setConfirmationText("");
      setErrorMessage(null);
      onOpenChange(false);
    } catch (error) {
      const message = getErrorMessage(error);
      setErrorMessage(message);
      toast.error(errorToastTitle, { description: message });
    } finally {
      setIsPending(false);
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogContent
        className={cn(
          "max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto p-0 sm:max-w-[440px]",
          className,
        )}
      >
        <form onSubmit={handleConfirm} noValidate>
          <div className="space-y-4 p-5 sm:p-6">
            <AlertDialogHeader className="place-items-center text-center sm:place-items-center sm:text-center">
              <AlertDialogMedia className={cn("mb-1 rounded-full", styles.media)}>
                <Icon className="size-5" aria-hidden="true" />
              </AlertDialogMedia>
              <AlertDialogTitle className="text-lg font-semibold text-foreground">
                {title}
              </AlertDialogTitle>
              <AlertDialogDescription className="max-w-sm text-sm leading-relaxed">
                {description}
              </AlertDialogDescription>
            </AlertDialogHeader>

            {typedConfirmation ? (
              <div className="space-y-2 text-left">
                <Label htmlFor="confirmation-dialog-input" className="text-sm">
                  {typedConfirmation.label ?? (
                    <>
                      Type <strong className="font-mono">{typedConfirmation.value}</strong>{" "}
                      to confirm
                    </>
                  )}
                </Label>
                <Input
                  id="confirmation-dialog-input"
                  value={confirmationText}
                  onChange={(event) => setConfirmationText(event.target.value)}
                  placeholder={typedConfirmation.placeholder ?? typedConfirmation.value}
                  disabled={isPending}
                  autoComplete="off"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  className={cn("h-10 font-mono", styles.input)}
                />
              </div>
            ) : null}

            {errorMessage ? (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-left text-sm text-destructive"
              >
                <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            ) : null}
          </div>

          <AlertDialogFooter className="m-0 rounded-b-xl px-5 py-4 sm:px-6">
            <AlertDialogCancel
              type="button"
              autoFocus
              disabled={isPending}
              className="min-h-9"
            >
              {cancelLabel}
            </AlertDialogCancel>
            <AlertDialogAction
              type="submit"
              disabled={isPending || !confirmationMatches}
              aria-busy={isPending}
              className={cn("min-h-9", styles.action)}
            >
              {isPending ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : variant === "brand" ? (
                <LogOut className="size-4" aria-hidden="true" />
              ) : (
                <Icon className="size-4" aria-hidden="true" />
              )}
              {isPending ? loadingLabel : confirmLabel}
            </AlertDialogAction>
          </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
}
