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
          className="size-4.5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15.5 7.5C15.5 6.11929 14.1569 5 12.5 5H9.5C7.84315 5 6.5 6.11929 6.5 7.5C6.5 8.88071 7.84315 10 9.5 10H14.5C16.1569 10 17.5 11.1193 17.5 12.5C17.5 13.8807 16.1569 15 14.5 15H11.5C9.84315 15 8.5 13.8807 8.5 12.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="15.5" cy="17.5" r="1.5" fill="currentColor" />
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
