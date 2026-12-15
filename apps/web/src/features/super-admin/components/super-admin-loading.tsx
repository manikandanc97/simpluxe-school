import { Skeleton } from "@/components/ui/skeleton";

export function AddSchoolSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading Add school"
      className="space-y-6"
    >
      <div className="space-y-2.5">
        <Skeleton className="h-4 w-28 bg-[#e6eef3]" />
        <Skeleton className="h-8 w-44 bg-[#e6eef3] sm:h-9" />
        <Skeleton className="h-4 w-64 bg-[#edf3f7]" />
      </div>

      <div className="rounded-[14px] border border-[#e2e9ed] bg-white shadow-[0px_3px_10px_0px_rgba(15,43,64,0.04)]">
        <div className="divide-y divide-[#e2e9ed]">
          <div className="grid grid-cols-1 gap-6 px-5 py-6 sm:px-7 lg:grid-cols-12 lg:gap-10 lg:py-7">
            <div className="space-y-1.5 lg:col-span-4">
              <Skeleton className="h-4 w-28 bg-[#e6eef3]" />
              <Skeleton className="h-3.5 w-56 bg-[#edf3f7]" />
            </div>

            <div className="space-y-5 lg:col-span-8">
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-24 bg-[#e6eef3]" />
                <Skeleton className="h-10 w-full rounded-[8px] bg-[#f1f6f9]" />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Skeleton className="h-3.5 w-20 bg-[#e6eef3]" />
                  <Skeleton className="h-10 w-full rounded-[8px] bg-[#f1f6f9]" />
                  <Skeleton className="h-3 w-48 bg-[#edf3f7]" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-3.5 w-20 bg-[#e6eef3]" />
                  <Skeleton className="h-10 w-full rounded-[8px] bg-[#f1f6f9]" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 px-5 py-6 sm:px-7 lg:grid-cols-12 lg:gap-10 lg:py-7">
            <div className="space-y-1.5 lg:col-span-4">
              <Skeleton className="h-4 w-32 bg-[#e6eef3]" />
              <Skeleton className="h-3.5 w-52 bg-[#edf3f7]" />
            </div>

            <div className="space-y-5 lg:col-span-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Skeleton className="h-3.5 w-24 bg-[#e6eef3]" />
                  <Skeleton className="h-10 w-full rounded-[8px] bg-[#f1f6f9]" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-3.5 w-24 bg-[#e6eef3]" />
                  <Skeleton className="h-10 w-full rounded-[8px] bg-[#f1f6f9]" />
                </div>
              </div>

              <div className="space-y-2">
                <Skeleton className="h-3.5 w-16 bg-[#e6eef3]" />
                <Skeleton className="h-[92px] w-full rounded-[8px] bg-[#f1f6f9]" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-[#e2e9ed] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <Skeleton className="h-3.5 w-24 bg-[#edf3f7]" />
          <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center">
            <Skeleton className="h-10 w-full rounded-[8px] bg-[#f1f6f9] sm:w-24" />
            <Skeleton className="h-10 w-full rounded-[8px] bg-[#dceef7] sm:w-32" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function SchoolDetailsSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading School details"
      className="space-y-6"
    >
      <div className="space-y-3">
        <Skeleton className="h-4 w-28 bg-[#e6eef3]" />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <Skeleton className="h-8 w-64 bg-[#e6eef3] sm:h-9" />
              <Skeleton className="h-[26px] w-16 rounded-[13px] bg-[#e8f5ef]" />
            </div>
            <Skeleton className="h-4 w-56 bg-[#edf3f7]" />
          </div>
          <Skeleton className="h-10 w-28 rounded-[8px] bg-[#f1f6f9]" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3.5 sm:gap-4 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="flex h-[122px] flex-col justify-between rounded-[14px] border border-[#dce9f1] bg-[#f2f8fc] px-[18px] py-[16px]"
          >
            <div className="flex items-start justify-between">
              <Skeleton className="h-3.5 w-16 bg-[#dceef7]" />
              <Skeleton className="size-[30px] rounded-[8px] bg-[#dceef7]" />
            </div>
            <Skeleton className="h-7 w-14 bg-[#dceef7]" />
            <Skeleton className="h-3 w-24 bg-[#e6eef3]" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7 xl:col-span-8">
          <div className="rounded-[14px] border border-[#e2e9ed] bg-white p-6">
            <Skeleton className="h-5 w-40 bg-[#e6eef3]" />
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="space-y-2">
                  <Skeleton className="h-3 w-20 bg-[#edf3f7]" />
                  <Skeleton className="h-4 w-40 bg-[#e6eef3]" />
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[14px] border border-[#e2e9ed] bg-white p-6">
            <Skeleton className="h-5 w-44 bg-[#e6eef3]" />
            <Skeleton className="mt-5 h-24 w-full rounded-[10px] bg-[#f1f6f9]" />
          </div>
        </div>
        <div className="lg:col-span-5 xl:col-span-4">
          <div className="rounded-[14px] border border-[#e2e9ed] bg-white p-6">
            <Skeleton className="h-5 w-40 bg-[#e6eef3]" />
            <Skeleton className="mt-5 h-24 w-full rounded-[12px] bg-[#f2f8fc]" />
            <div className="mt-5 space-y-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-4 w-full bg-[#edf3f7]" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
