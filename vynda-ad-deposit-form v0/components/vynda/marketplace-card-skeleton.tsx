"use client";

export function MarketplaceCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="relative aspect-[4/5] w-full animate-pulse bg-[#F3F4F6]" />
      <div className="p-4">
        <div className="mb-2 h-4 w-3/4 animate-pulse rounded bg-[#F3F4F6]" />
        <div className="mb-1 h-3 w-1/2 animate-pulse rounded bg-[#F3F4F6]" />
        <div className="flex items-center gap-3 pt-2">
          <div className="h-3 w-16 animate-pulse rounded bg-[#F3F4F6]" />
          <div className="h-3 w-12 animate-pulse rounded bg-[#F3F4F6]" />
          <div className="h-3 w-14 animate-pulse rounded bg-[#F3F4F6]" />
        </div>
        <div className="mt-3 border-t border-[#E5E7EB] pt-3">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 animate-pulse rounded-full bg-[#F3F4F6]" />
            <div className="h-3 w-20 animate-pulse rounded bg-[#F3F4F6]" />
            <div className="ml-auto h-3 w-10 animate-pulse rounded bg-[#F3F4F6]" />
          </div>
        </div>
      </div>
    </div>
  );
}
