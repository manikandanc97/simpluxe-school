"use client";

import * as React from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

/**
 * Parses a strict YYYY-MM-DD string into a local-time Date without UTC shifts.
 */
export function parseIsoDateOnly(value: string | undefined): Date | undefined {
  if (!value) return undefined;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return undefined;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return undefined;
  }
  return date;
}

/**
 * Serializes a Date into a strict YYYY-MM-DD string using local calendar fields.
 */
export function formatIsoDateOnly(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export interface DatePickerProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  minDate?: string;
  maxDate?: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  containerClassName?: string;
  className?: string;
}

export function DatePicker({
  id,
  label,
  value,
  onChange,
  minDate,
  maxDate,
  placeholder = "DD-MM-YYYY",
  hint,
  error,
  required,
  disabled,
  containerClassName,
  className,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);

  const selectedDate = React.useMemo(() => parseIsoDateOnly(value), [value]);
  const parsedMinDate = React.useMemo(
    () => parseIsoDateOnly(minDate),
    [minDate],
  );
  const parsedMaxDate = React.useMemo(
    () => parseIsoDateOnly(maxDate),
    [maxDate],
  );

  const currentYear = new Date().getFullYear();
  const startMonth = React.useMemo(() => {
    const fallbackStart = new Date(currentYear - 10, 0, 1);
    if (parsedMinDate && parsedMinDate > fallbackStart) {
      return new Date(parsedMinDate.getFullYear(), parsedMinDate.getMonth(), 1);
    }
    return fallbackStart;
  }, [currentYear, parsedMinDate]);

  const endMonth = React.useMemo(() => {
    const fallbackEnd = new Date(currentYear + 15, 11, 31);
    let candidate = fallbackEnd;
    if (parsedMaxDate && parsedMaxDate < candidate) {
      candidate = new Date(
        parsedMaxDate.getFullYear(),
        parsedMaxDate.getMonth(),
        1,
      );
    }
    if (candidate < startMonth) {
      return new Date(startMonth.getFullYear() + 5, 11, 31);
    }
    return candidate;
  }, [currentYear, parsedMaxDate, startMonth]);

  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy =
    [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("space-y-1.5", containerClassName)}>
      <Label htmlFor={id} className="text-xs font-medium text-foreground">
        {label}
        {required ? (
          <span className="text-destructive" aria-hidden="true">
            *
          </span>
        ) : null}
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              id={id}
              type="button"
              variant="outline"
              disabled={disabled}
              aria-invalid={error ? true : undefined}
              aria-describedby={describedBy}
              className={cn(
                "w-full justify-between bg-card px-2.5 text-left font-normal shadow-none",
                !selectedDate && "text-muted-foreground",
                className,
              )}
            />
          }
        >
          <span>
            {selectedDate ? format(selectedDate, "dd-MM-yyyy") : placeholder}
          </span>
          <CalendarIcon
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
        </PopoverTrigger>
        <PopoverContent
          className="w-auto p-0"
          align="start"
          side="bottom"
          sideOffset={6}
        >
          <Calendar
            mode="single"
            selected={selectedDate}
            defaultMonth={selectedDate ?? parsedMinDate ?? new Date()}
            captionLayout="dropdown"
            startMonth={startMonth}
            endMonth={endMonth}
            disabled={(date) => {
              if (parsedMinDate && date < parsedMinDate) return true;
              if (parsedMaxDate && date > parsedMaxDate) return true;
              return false;
            }}
            onSelect={(date) => {
              if (!date) return;
              onChange(formatIsoDateOnly(date));
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      {error ? (
        <p id={errorId} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
