"use client"

import { TriangleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function FavouritesError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="animate-fade-in flex flex-col items-center justify-center py-24 gap-4 px-6">
      <TriangleAlert className="size-10 text-muted-foreground/50" />
      <div className="text-center">
        <p className="text-[15px] font-medium text-foreground">
          Something went wrong
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          Failed to load your favourites. Please try again.
        </p>
      </div>
      <Button variant="outline" onClick={reset} className="cursor-pointer">
        Try again
      </Button>
    </div>
  )
}
