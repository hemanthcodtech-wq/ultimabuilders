export function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <div className="h-6 w-48 bg-[#E5E7EB] rounded" />
          <div className="h-3 w-72 bg-[#E5E7EB] rounded" />
        </div>
        <div className="h-9 w-32 bg-[#E5E7EB] rounded" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="p-5 bg-white border border-[#E5E7EB] space-y-3">
            <div className="h-3 w-28 bg-[#E5E7EB] rounded" />
            <div className="h-7 w-20 bg-[#E5E7EB] rounded" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-72 bg-white border border-[#E5E7EB] p-5">
          <div className="h-4 w-40 bg-[#E5E7EB] rounded mb-4" />
          <div className="h-52 bg-[#F0EEE8] rounded" />
        </div>
        <div className="h-72 bg-white border border-[#E5E7EB] p-5">
          <div className="h-4 w-40 bg-[#E5E7EB] rounded mb-4" />
          <div className="h-52 bg-[#F0EEE8] rounded" />
        </div>
      </div>
    </div>
  );
}

export function TableSkeleton() {
  return (
    <div className="bg-white border border-[#E5E7EB] p-4 space-y-4 animate-pulse">
      <div className="flex justify-between items-center">
        <div className="h-8 w-56 bg-[#F0EEE8] rounded" />
        <div className="flex gap-2">
          <div className="h-8 w-16 bg-[#F0EEE8] rounded" />
          <div className="h-8 w-16 bg-[#F0EEE8] rounded" />
        </div>
      </div>
      <div className="space-y-2.5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-10 w-full bg-[#F7F7F9] border border-[#E5E7EB]/60 rounded" />
        ))}
      </div>
    </div>
  );
}
