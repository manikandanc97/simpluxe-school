import Link from "next/link";
import { Building2, ChevronLeft } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

export default function SuperAdminSchoolNotFound() {
  return (
    <div className="space-y-6">
      <Link
        href="/super-admin/schools"
        className="inline-flex items-center gap-1 rounded-md py-0.5 text-[13px] font-medium text-[#086b98] transition-colors hover:text-[#075985] focus-visible:ring-2 focus-visible:ring-[#086b98]/40 focus-visible:outline-none"
      >
        <ChevronLeft
          className="size-3.5"
          strokeWidth={2.25}
          aria-hidden="true"
        />
        <span>Back to schools</span>
      </Link>

      <EmptyState
        icon={Building2}
        title="School not found"
        description="The requested school record could not be found or may have been removed."
        className="border-[#e2e9ed] bg-white py-14"
        action={
          <Button
            nativeButton={false}
            render={<Link href="/super-admin/schools" />}
            className="h-[38px] rounded-[8px] bg-[#086b98] px-4 text-[13px] font-semibold text-white shadow-none hover:bg-[#075985]"
          >
            Return to schools directory
          </Button>
        }
      />
    </div>
  );
}
