"use client"

import { TriangleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function StockError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="animate-fade-in flex flex-col items-center justify-center min-h-[50vh] gap-4 px-6">
      <TriangleAlert className="size-10 text-muted-foreground/50" />
      <div className="text-center">
        <p className="text-[15px] font-medium text-foreground">
          {error.message || "Stock not found"}
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          {error.message === "Stock not found."
            ? "Could not load data for this symbol. It may be invalid or unavailable."
            : "Could not load data for this symbol. It may be invalid or unavailable."}
        </p>
      </div>
      <Button variant="outline" onClick={reset} className="cursor-pointer">
        Try again
      </Button>
    </div>
  )
}
