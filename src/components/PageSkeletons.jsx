function Bar({ className = "" }) {
  return <div className={`animate-pulse rounded bg-[#E2E8F0]/85 ${className}`} aria-hidden="true" />;
}

export function PayOnlineSkeleton() {
  return (
    <div
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-6"
      aria-busy="true"
      aria-label="Loading payment checkout"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 space-y-3 shadow-xs">
            <Bar className="h-7 w-3/4" />
            <Bar className="h-4 w-full bg-[#F1F5F9]" />
            <Bar className="h-4 w-5/6 bg-[#F1F5F9]" />
            <div className="pt-3 border-t border-[#E2E8F0] grid grid-cols-2 gap-2.5">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="border border-[#E2E8F0] rounded-md p-3 space-y-1.5 bg-[#F7F9FC]"
                >
                  <Bar className="h-3 w-24" />
                  <Bar className="h-4 w-16" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 space-y-4 shadow-xs">
          <Bar className="h-6 w-56" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Bar className="h-10 w-full bg-[#F1F5F9]" />
            <Bar className="h-10 w-full bg-[#F1F5F9]" />
          </div>
          <Bar className="h-10 w-full bg-[#F1F5F9]" />
          <Bar className="h-10 w-full bg-[#F1F5F9]" />
          <div className="bg-[#FDF8F2] border border-[#E2E8F0] rounded-md p-4 space-y-2">
            <Bar className="h-3.5 w-full" />
            <Bar className="h-3.5 w-3/4" />
            <Bar className="h-5 w-1/2" />
          </div>
          <Bar className="h-11 w-full rounded-md" />
        </div>
      </div>
    </div>
  );
}

export function ServicesHubSkeleton() {
  return (
    <div className="w-full bg-white" aria-busy="true" aria-label="Loading services">
      <div className="w-full bg-grid-light py-9 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto flex flex-col items-center space-y-2.5">
          <Bar className="h-8 w-80 max-w-full" />
          <Bar className="h-4 w-96 max-w-full bg-[#F1F5F9]" />
        </div>
      </div>
      <div className="w-full bg-grid-slate py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E2E8F0] rounded-lg p-6 shadow-xs space-y-3"
            >
              <Bar className="h-9 w-9 rounded-md" />
              <Bar className="h-5 w-44" />
              <Bar className="h-3.5 w-full bg-[#F1F5F9]" />
              <Bar className="h-3.5 w-5/6 bg-[#F1F5F9]" />
              <div className="pt-3 border-t border-[#E2E8F0] flex justify-between items-center">
                <Bar className="h-4 w-28" />
                <Bar className="h-4 w-16" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FaqListSkeleton() {
  return (
    <div className="w-full bg-white" aria-busy="true" aria-label="Loading FAQs">
      <div className="w-full bg-grid-light py-9 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-3xl mx-auto flex flex-col items-center space-y-2.5">
          <Bar className="h-8 w-72 max-w-full" />
          <Bar className="h-4 w-96 max-w-full bg-[#F1F5F9]" />
        </div>
      </div>
      <div className="w-full bg-grid-slate py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E2E8F0] rounded-lg px-5 py-4 flex items-center justify-between"
            >
              <Bar className="h-4 w-3/4" />
              <Bar className="h-4 w-4 rounded-sm" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BlogListSkeleton() {
  return (
    <div className="w-full bg-white" aria-busy="true" aria-label="Loading blog articles">
      <div className="w-full bg-grid-light py-9 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto flex flex-col items-center space-y-2.5">
          <Bar className="h-8 w-72 max-w-full" />
          <Bar className="h-4 w-96 max-w-full bg-[#F1F5F9]" />
        </div>
      </div>
      <div className="w-full bg-grid-slate py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden shadow-xs"
            >
              <Bar className="h-44 w-full rounded-none" />
              <div className="p-5 space-y-2.5">
                <Bar className="h-3 w-28 bg-[#F1F5F9]" />
                <Bar className="h-5 w-5/6" />
                <Bar className="h-3.5 w-full bg-[#F1F5F9]" />
                <Bar className="h-3.5 w-3/4 bg-[#F1F5F9]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
