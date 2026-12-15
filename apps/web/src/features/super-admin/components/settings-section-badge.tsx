import { cn } from "cn";

export function FeatureStatusBadge({
  status,
  className,
}: {
  status: "implemented" | "planned" | "managed";
  className?: string;
}) {
  const styles =
    status === "implemented"
      ? "bg-[#e8f5ef] text-[#187653]"
      : status === "managed"
        ? "bg-[#e3f2fa] text-[#086b98]"
        : "border border-[#dce9f1] bg-[#f2f8fc] text-[#526a7a]";

  const label =
    status === "implemented"
      ? "Implemented"
      : status === "managed"
        ? "Managed by Supabase"
        : "Planned · UI preview";

  return (
    <span
      className={cn(
        "inline-flex h-[24px] shrink-0 items-center rounded-[12px] px-2.5 text-[11px] font-semibold",
        styles,
        className
      )}
    >
      {label}
    </span>
  );
}
