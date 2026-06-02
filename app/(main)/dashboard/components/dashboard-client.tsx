"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Star, TrendingUp, TrendingDown, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { addFavourite, removeFavourite } from "@/server/actions/favourites.actions"
import type { StockQuote } from "@/lib/types"

interface FavouriteItem {
  id: string
  symbol: string
  companyName: string
}

export function DashboardClient({
  initialFavourites,
  quotes,
  discoverStocks,
}: {
  initialFavourites: FavouriteItem[]
  quotes: Map<string, StockQuote>
  discoverStocks: Array<{ symbol: string; name: string; quote: StockQuote | null }>
}) {
  const router = useRouter()
  const [favourites, setFavourites] = useState(initialFavourites)
  const [adding, setAdding] = useState<Set<string>>(new Set())
  const [removing, setRemoving] = useState<Set<string>>(new Set())

  const favSymbols = new Set(favourites.map((f) => f.symbol))

  const handleAdd = async (symbol: string, name: string) => {
    if (adding.has(symbol) || favSymbols.has(symbol)) return
    setAdding((prev) => new Set(prev).add(symbol))

    try {
      await addFavourite(symbol, name)
      setFavourites((prev) => [
        { id: crypto.randomUUID(), symbol: symbol.toUpperCase(), companyName: name },
        ...prev,
      ])
    } catch {
      // silent
    }
    setAdding((prev) => {
      const next = new Set(prev)
      next.delete(symbol)
      return next
    })
  }

  const handleRemove = async (symbol: string) => {
    if (removing.has(symbol)) return
    setRemoving((prev) => new Set(prev).add(symbol))

    setFavourites((prev) => prev.filter((f) => f.symbol !== symbol))

    try {
      await removeFavourite(symbol)
    } catch {
      setFavourites(initialFavourites)
    }
    setRemoving((prev) => {
      const next = new Set(prev)
      next.delete(symbol)
      return next
    })
  }

  return (
    <>
      {/* Favourites section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium">Favourites</h2>
          <Button variant="ghost" size="sm" asChild className="cursor-pointer">
            <a href="/favourites">Manage &rarr;</a>
          </Button>
        </div>

        {favourites.length === 0 ? (
          <Card className="flex flex-col items-center justify-center py-12 gap-3 border-dashed">
            <Star className="size-8 text-muted-foreground/40" />
            <p className="text-sm text-muted-foreground">No favourites yet.</p>
            <Button variant="outline" size="sm" asChild className="cursor-pointer">
              <a href="/favourites">Browse stocks</a>
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {favourites.map((fav) => {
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
                      disabled={removing.has(fav.symbol)}
                      className="text-amber-500 hover:text-amber-600 cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleRemove(fav.symbol)
                      }}
                    >
                      {removing.has(fav.symbol) ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Star className="size-4 fill-amber-500" />
                      )}
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>
        )}
      </div>

      {/* Discover section */}
      {discoverStocks.length > 0 && (
        <div className="mt-8">
          <h2 className="text-sm font-medium mb-4">Discover</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {discoverStocks.map((stock) => {
              const q = stock.quote
              const isPositive = q ? q.changePercent >= 0 : true
              const isAlreadyFav = favSymbols.has(stock.symbol)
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
                        isAlreadyFav
                          ? "text-amber-500"
                          : "text-zinc-400 hover:text-zinc-600"
                      }`}
                      disabled={isAlreadyFav || adding.has(stock.symbol)}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleAdd(stock.symbol, stock.name)
                      }}
                    >
                      {adding.has(stock.symbol) ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Star
                          className={`size-4 ${isAlreadyFav ? "fill-amber-500" : ""}`}
                        />
                      )}
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}
