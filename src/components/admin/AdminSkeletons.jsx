function Shimmer({ className = "" }) {
  return <div className={`animate-pulse rounded bg-[#E2E8F0]/85 ${className}`} aria-hidden="true" />;
}

export function AdminTableSkeleton({ rows = 6, cols = 6, withSummary = false }) {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading table data">
      {withSummary && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E2E8F0] rounded-lg px-4 py-3 shadow-xs space-y-2"
            >
              <Shimmer className="h-3 w-32" />
              <Shimmer className="h-6 w-24" />
            </div>
          ))}
        </div>
      )}

      <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden shadow-xs">
        <div className="bg-[#F7F9FC] border-b border-[#E2E8F0] px-4 py-3 grid grid-cols-4 sm:grid-cols-6 gap-4">
          {Array.from({ length: cols }).map((_, idx) => (
            <Shimmer key={idx} className="h-3 w-16 sm:w-20" />
          ))}
        </div>

        <div className="divide-y divide-[#E2E8F0]">
          {Array.from({ length: rows }).map((_, rowIdx) => (
            <div
              key={rowIdx}
              className="px-4 py-3.5 grid grid-cols-2 sm:grid-cols-6 gap-4 items-center"
            >
              <div className="space-y-1.5 col-span-1">
                <Shimmer className="h-3.5 w-28" />
                <Shimmer className="h-2.5 w-36 bg-[#F1F5F9]" />
              </div>
              <Shimmer className="h-3.5 w-24 hidden sm:block" />
              <Shimmer className="h-3.5 w-20 hidden sm:block" />
              <Shimmer className="h-5 w-16 rounded-md hidden sm:block" />
              <Shimmer className="h-3 w-20 hidden sm:block" />
              <div className="flex justify-end gap-1.5">
                <Shimmer className="h-7 w-16 rounded-md" />
                <Shimmer className="h-7 w-7 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AdminBlogsSkeleton({ cards = 6 }) {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      aria-busy="true"
      aria-label="Loading blog articles"
    >
      {Array.from({ length: cards }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden shadow-xs flex flex-col justify-between"
        >
          <div>
            <Shimmer className="w-full h-36 rounded-none bg-[#E2E8F0]/70" />
            <div className="p-4 space-y-2.5">
              <Shimmer className="h-4 w-5/6" />
              <Shimmer className="h-4 w-2/3" />
              <div className="space-y-1.5 pt-1">
                <Shimmer className="h-3 w-full bg-[#F1F5F9]" />
                <Shimmer className="h-3 w-4/5 bg-[#F1F5F9]" />
              </div>
              <Shimmer className="h-2.5 w-1/2 bg-[#F1F5F9]" />
            </div>
          </div>
          <div className="px-4 py-2.5 border-t border-[#E2E8F0] bg-[#F7F9FC] flex items-center justify-between">
            <Shimmer className="h-7 w-16 rounded-md bg-white" />
            <Shimmer className="h-7 w-7 rounded-md bg-white" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function AdminCatalogSkeleton({ mode = "plans" }) {
  if (mode === "services") {
    return (
      <div aria-busy="true" aria-label="Loading services catalog">
        <AdminTableSkeleton rows={5} cols={6} />
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-busy="true" aria-label="Loading pricing plans">
      <div className="flex flex-wrap gap-1.5">
        {Array.from({ length: 5 }).map((_, idx) => (
          <Shimmer key={idx} className="h-7 w-24 rounded-md" />
        ))}
      </div>
      <AdminTableSkeleton rows={6} cols={6} />
    </div>
  );
}

export function AdminSiteContentSkeleton({ mode = "faqs" }) {
  if (mode === "faqs") {
    return (
      <div
        className="bg-white border border-[#E2E8F0] rounded-lg divide-y divide-[#E2E8F0]"
        aria-busy="true"
        aria-label="Loading FAQs"
      >
        {Array.from({ length: 5 }).map((_, idx) => (
          <div key={idx} className="p-4 flex items-start justify-between gap-4">
            <div className="space-y-2 flex-1">
              <Shimmer className="h-4 w-3/4" />
              <Shimmer className="h-3 w-full bg-[#F1F5F9]" />
              <Shimmer className="h-3 w-2/3 bg-[#F1F5F9]" />
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <Shimmer className="h-7 w-14 rounded-md" />
              <Shimmer className="h-7 w-7 rounded-md" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
      aria-busy="true"
      aria-label="Loading site content"
    >
      {Array.from({ length: 4 }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white border border-[#E2E8F0] rounded-lg p-5 shadow-xs space-y-3"
        >
          <Shimmer className="h-3.5 w-full" />
          <Shimmer className="h-3.5 w-5/6" />
          <Shimmer className="h-3.5 w-2/3 bg-[#F1F5F9]" />
          <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
            <div className="space-y-1.5">
              <Shimmer className="h-3.5 w-28" />
              <Shimmer className="h-2.5 w-20 bg-[#F1F5F9]" />
            </div>
            <div className="flex gap-1.5">
              <Shimmer className="h-7 w-14 rounded-md" />
              <Shimmer className="h-7 w-7 rounded-md" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function AdminShellSkeleton() {
  return (
    <div
      className="w-full min-h-screen bg-grid-slate flex flex-col lg:flex-row"
      aria-busy="true"
      aria-label="Loading Admin Console"
    >
      {/* Mobile Header Bar Skeleton */}
      <div className="lg:hidden bg-[#061A2C] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Shimmer className="w-7 h-7 rounded bg-white/15" />
          <Shimmer className="h-4 w-28 bg-white/15" />
        </div>
        <Shimmer className="w-8 h-8 rounded bg-white/15" />
      </div>

      {/* Sidebar Skeleton */}
      <aside className="hidden lg:flex w-64 shrink-0 bg-white border-r border-[#E2E8F0] flex-col justify-between p-4 min-h-screen">
        <div>
          <div className="flex items-center gap-2.5 px-2 pb-4 border-b border-[#E2E8F0] mb-4">
            <Shimmer className="w-8 h-8 rounded-md" />
            <div className="space-y-1.5">
              <Shimmer className="h-3.5 w-28" />
              <Shimmer className="h-2.5 w-20 bg-[#F1F5F9]" />
            </div>
          </div>
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between px-3 py-2.5 rounded-md bg-[#F7F9FC]"
              >
                <div className="flex items-center gap-2.5">
                  <Shimmer className="w-3.5 h-3.5 rounded-sm" />
                  <Shimmer className="h-3.5 w-28" />
                </div>
                <Shimmer className="h-4 w-7 rounded-full" />
              </div>
            ))}
          </div>
        </div>
        <div className="pt-4 border-t border-[#E2E8F0]">
          <Shimmer className="h-9 w-full rounded-md" />
        </div>
      </aside>

      {/* Main Content Workspace Skeleton */}
      <main className="flex-1 p-4 sm:p-6 space-y-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E2E8F0] rounded-lg px-4 py-3 shadow-xs space-y-2"
            >
              <Shimmer className="h-3 w-28 bg-[#F1F5F9]" />
              <Shimmer className="h-6 w-20" />
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
          <div className="space-y-2">
            <Shimmer className="h-6 w-64" />
            <Shimmer className="h-3.5 w-80 bg-[#F1F5F9]" />
          </div>
          <Shimmer className="h-9 w-24 rounded-md" />
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 justify-between">
          <Shimmer className="h-9 w-full max-w-md rounded-md bg-white border border-[#E2E8F0]" />
          <div className="flex gap-1.5">
            {Array.from({ length: 4 }).map((_, idx) => (
              <Shimmer key={idx} className="h-8 w-20 rounded-md" />
            ))}
          </div>
        </div>

        <AdminTableSkeleton rows={6} cols={6} />
      </main>
    </div>
  );
}
