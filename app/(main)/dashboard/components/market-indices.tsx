import { TrendingUp, TrendingDown } from "lucide-react"
import type { MarketIndex } from "@/lib/types"

export function MarketIndices({ indices }: { indices: MarketIndex[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {indices.map((index) => {
        const isPositive = index.changePercent >= 0
        return (
          <div
            key={index.symbol}
            className="rounded-xl border bg-white px-5 py-4 flex items-center justify-between"
          >
            <div>
              <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
                {index.name}
              </p>
              <p className="text-lg sm:text-2xl font-bold mt-0.5">
                ${index.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            <div
              className={`flex items-center gap-1 text-sm font-medium ${
                isPositive ? "text-emerald-600" : "text-red-500"
              }`}
            >
              {isPositive ? (
                <TrendingUp className="size-4" />
              ) : (
                <TrendingDown className="size-4" />
              )}
              <span>
                {isPositive ? "+" : ""}
                {index.changePercent.toFixed(2)}%
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
