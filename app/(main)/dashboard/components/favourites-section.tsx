"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Star, TrendingUp, TrendingDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { removeFavourite, addFavourite } from "@/server/actions/favourites.actions"
import type { StockQuote } from "@/lib/types"

interface FavouriteItem {
  id: string
  symbol: string
  companyName: string
}

export function FavouritesSection({
  favourites,
  quotes,
}: {
  favourites: FavouriteItem[]
  quotes: Map<string, StockQuote>
}) {
  const router = useRouter()
  const [optimisticFavs, setOptimisticFavs] = useState(favourites)
  const [removing, setRemoving] = useState<Set<string>>(new Set())

  const handleRemove = async (symbol: string) => {
    if (removing.has(symbol)) return
    setRemoving((prev) => new Set(prev).add(symbol))

    setOptimisticFavs((prev) => prev.filter((f) => f.symbol !== symbol))

    try {
      await removeFavourite(symbol)
    } catch {
      setOptimisticFavs(favourites)
    }
    setRemoving((prev) => {
      const next = new Set(prev)
      next.delete(symbol)
      return next
    })
  }

  if (optimisticFavs.length === 0) {
    return (
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium">Favourites</h2>
          <Button variant="ghost" size="sm" asChild className="cursor-pointer">
            <a href="/favourites">Manage &rarr;</a>
          </Button>
        </div>
        <Card className="flex flex-col items-center justify-center py-12 gap-3 border-dashed">
          <Star className="size-8 text-muted-foreground/40" />
          <p className="text-sm text-muted-foreground">No favourites yet.</p>
          <Button variant="outline" size="sm" asChild className="cursor-pointer">
            <a href="/favourites">Browse stocks</a>
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-medium">Favourites</h2>
        <Button variant="ghost" size="sm" asChild className="cursor-pointer">
          <a href="/favourites">Manage &rarr;</a>
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {optimisticFavs.map((fav) => {
          const quote = quotes.get(fav.symbol)
          const isPositive = quote ? quote.changePercent >= 0 : true
          return (
            <Card
              key={fav.id}
              className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-muted/30 transition-colors"
              onClick={() => router.push(`/stock/${fav.symbol}`)}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">{fav.symbol}</span>
                  <span className="text-xs text-muted-foreground truncate">
                    {fav.companyName}
                  </span>
                </div>
                {quote && (
                  <p className="text-lg font-bold mt-0.5">
                    ${quote.currentPrice.toFixed(2)}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {quote && (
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
                    {quote.changePercent.toFixed(2)}%
                  </div>
                )}
                <Button
                  variant="ghost"
                  size="icon-xs"
                  className="text-amber-500 hover:text-amber-600 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleRemove(fav.symbol)
                  }}
                >
                  <Star className="size-4 fill-amber-500" />
                </Button>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
