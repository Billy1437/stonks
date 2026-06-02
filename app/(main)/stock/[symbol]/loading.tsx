import { Skeleton } from "@/components/ui/skeleton"

export default function StockLoading() {
  return (
    <div className="animate-fade-in px-6 py-6 max-w-7xl mx-auto space-y-6">
      <Skeleton className="h-4 w-24" />

      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Skeleton className="size-12 rounded-lg" />
          <div>
            <Skeleton className="h-6 w-40 mb-1" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
        <Skeleton className="h-9 w-40 rounded-lg" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border bg-white px-5 py-4">
            <Skeleton className="h-3 w-10 mb-2" />
            <Skeleton className="h-7 w-20 mb-1" />
            <Skeleton className="h-3 w-16" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-6">
          <Skeleton className="rounded-xl border" style={{ height: 520 }} />
          <Skeleton className="rounded-xl border" style={{ height: 425 }} />
          <Skeleton className="rounded-xl border px-5 py-4">
            <Skeleton className="h-3 w-24 mb-4" />
            <div className="grid grid-cols-2 gap-y-3 gap-x-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Skeleton className="size-3.5" />
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-3 w-20 ml-auto" />
                </div>
              ))}
            </div>
          </Skeleton>
        </div>
        <div className="xl:col-span-1 space-y-3">
          <Skeleton className="h-5 w-24 mb-4" />
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-xl border bg-white px-4 py-3">
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-3 w-32" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
