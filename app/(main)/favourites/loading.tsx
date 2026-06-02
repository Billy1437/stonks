import { Skeleton } from "@/components/ui/skeleton"

export default function FavouritesLoading() {
  return (
    <div className="animate-fade-in px-6 py-6 max-w-7xl mx-auto space-y-6">
      <Skeleton className="h-8 w-40" />
      <Skeleton className="h-4 w-72" />

      <Skeleton className="h-9 max-w-lg rounded-lg" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-xl border bg-white px-4 py-3 flex items-center gap-3">
            <div className="flex-1">
              <Skeleton className="h-4 w-16 mb-1" />
              <Skeleton className="h-3 w-24" />
            </div>
            <Skeleton className="size-4" />
          </div>
        ))}
      </div>

      <Skeleton className="h-px w-full" />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-3">
          <Skeleton className="h-5 w-40 mb-4" />
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-xl border bg-white px-4 py-3">
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-3 w-32" />
            </div>
          ))}
        </div>
        <div className="xl:col-span-1 space-y-4">
          <Skeleton className="h-5 w-44 mb-4" />
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="rounded-xl border bg-white px-4 py-3">
              <div className="flex items-center gap-3 mb-3">
                <Skeleton className="size-8 rounded" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-20 mb-1" />
                  <Skeleton className="h-3 w-12" />
                </div>
              </div>
              <Skeleton className="h-2 w-full rounded-full mb-3" />
              <div className="grid grid-cols-5 gap-1">
                {Array.from({ length: 3 }).map((_, j) => (
                  <div key={j} className="text-center">
                    <Skeleton className="h-1.5 w-1.5 rounded-full mx-auto mb-1" />
                    <Skeleton className="h-4 w-6 mx-auto mb-1" />
                    <Skeleton className="h-3 w-10 mx-auto" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
