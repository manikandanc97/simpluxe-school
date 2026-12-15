import { cn } from "cn";
import { brandConfig } from "@/config/brand";

interface BrandLogoProps {
  collapsed?: boolean;
  className?: string;
}

export function BrandLogo({ collapsed = false, className }: BrandLogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5 select-none", className)}>
      <div
        aria-hidden="true"
        className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16.2 7.2C15.4 5.5 13.8 4.75 11.8 4.75C9.1 4.75 7.5 6.2 7.5 8.1C7.5 10.1 9.1 11.1 12 11.9C14.9 12.7 16.5 13.7 16.5 15.9C16.5 17.8 14.9 19.25 12.2 19.25C10.1 19.25 8.5 18.45 7.7 16.8"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {!collapsed && (
        <div className="flex min-w-0 flex-col">
          <div className="flex items-baseline gap-1.5 leading-none">
            <span className="font-heading text-base font-bold tracking-tight text-foreground">
              {brandConfig.wordmark.prefix}
              <span className="text-primary">{brandConfig.wordmark.accent}</span>
            </span>
            <span className="rounded-sm bg-secondary px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-primary uppercase">
              {brandConfig.productTag}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
