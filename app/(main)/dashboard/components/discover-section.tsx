"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Star, TrendingUp, TrendingDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { addFavourite } from "@/server/actions/favourites.actions"
import type { StockQuote } from "@/lib/types"

export function DiscoverSection({
  stocks,
  favSymbols,
}: {
  stocks: Array<{ symbol: string; name: string; quote: StockQuote | null }>
  favSymbols: Set<string>
}) {
  const router = useRouter()
  const [added, setAdded] = useState<Set<string>>(new Set())
  const [adding, setAdding] = useState<Set<string>>(new Set())

  const handleAdd = async (symbol: string, name: string) => {
    if (adding.has(symbol) || added.has(symbol) || favSymbols.has(symbol)) return
    setAdding((prev) => new Set(prev).add(symbol))

    try {
      await addFavourite(symbol, name)
      setAdded((prev) => new Set(prev).add(symbol))
    } catch {
      // ignore — revert is handled by not adding to set
    }
    setAdding((prev) => {
      const next = new Set(prev)
      next.delete(symbol)
      return next
    })
  }

  const isFavOrAdded = (symbol: string) => favSymbols.has(symbol) || added.has(symbol)

  if (stocks.length === 0) return null

  return (
    <div className="mt-8">
      <h2 className="text-sm font-medium mb-4">Discover</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {stocks.map((stock) => {
          const q = stock.quote
          const isPositive = q ? q.changePercent >= 0 : true
          return (
            <Card
              key={stock.symbol}
              className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-muted/30 transition-colors"
              onClick={() => router.push(`/stock/${stock.symbol}`)}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">{stock.symbol}</span>
                  <span className="text-xs text-muted-foreground truncate">
                    {stock.name}
                  </span>
                </div>
                {q && (
                  <p className="text-lg font-bold mt-0.5">
                    ${q.currentPrice.toFixed(2)}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {q && (
                  <div
                    className={`flex items-center gap-1 text-sm font-medium ${
                      isPositive ? "text-emerald-600" : "text-red-500"
                    }`}
                  >
                    {isPositive ? (
                      <TrendingUp className="size-3.5" />
                    ) : (
                      <TrendingDown className="size-3.5" />
                    )}
                    {isPositive ? "+" : ""}
                    {q.changePercent.toFixed(2)}%
                  </div>
                )}
                <Button
                  variant="ghost"
                  size="icon-xs"
                  className={`cursor-pointer ${
                    isFavOrAdded(stock.symbol)
                      ? "text-amber-500"
                      : "text-zinc-400 hover:text-zinc-600"
                  }`}
                  disabled={isFavOrAdded(stock.symbol)}
                  onClick={(e) => {
                    e.stopPropagation()
                    handleAdd(stock.symbol, stock.name)
                  }}
                >
                  <Star
                    className={`size-4 ${
                      isFavOrAdded(stock.symbol) ? "fill-amber-500" : ""
                    }`}
                  />
                </Button>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
