"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Search, Star, Loader2, X } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { searchStocks } from "@/server/actions/finnhub.actions"
import { addFavourite, removeFavourite } from "@/server/actions/favourites.actions"
import type { StockSearchResult } from "@/lib/types"

interface FavouriteItem {
  id: string
  symbol: string
  companyName: string
}

export function FavouritesManager({
  initialFavourites,
}: {
  initialFavourites: FavouriteItem[]
}) {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<StockSearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [favourites, setFavourites] = useState(initialFavourites)
  const [adding, setAdding] = useState<Set<string>>(new Set())
  const [removing, setRemoving] = useState<Set<string>>(new Set())

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      setLoading(false)
      return
    }

    const timer = setTimeout(async () => {
      setLoading(true)
      const data = await searchStocks(query)
      setResults(data)
      setLoading(false)
    }, 400)

    return () => clearTimeout(timer)
  }, [query])

  const favSymbols = new Set(favourites.map((f) => f.symbol))

  const isFav = (symbol: string) => favSymbols.has(symbol)

  const handleAdd = async (symbol: string, name: string) => {
    if (adding.has(symbol) || isFav(symbol)) return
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

  const showResults = results.length > 0
  const showSeparator = showResults && favourites.length > 0

  return (
    <div>
      {/* Search input */}
      <div className="relative max-w-lg">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
        <Input
          type="text"
          placeholder="Search stocks, e.g. AAPL, Tesla..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9 pr-9"
        />
        {loading && (
          <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground animate-spin" />
        )}
      </div>

      {/* Search results */}
      {showResults && (
        <div className="mt-6">
          <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-3">
            Results
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {results.map((stock) => (
              <Card
                key={stock.symbol}
                className="flex items-center gap-3 px-4 py-3"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{stock.symbol}</span>
                    {stock.exchange && (
                      <Badge variant="secondary" className="text-[10px] px-1 py-0 h-4">
                        {stock.exchange}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground truncate mt-0.5">
                    {stock.name}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  className={`shrink-0 cursor-pointer ${
                    isFav(stock.symbol)
                      ? "text-amber-500"
                      : "text-zinc-400 hover:text-zinc-600"
                  }`}
                  disabled={isFav(stock.symbol) || adding.has(stock.symbol)}
                  onClick={() => handleAdd(stock.symbol, stock.name)}
                >
                  {adding.has(stock.symbol) ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Star
                      className={`size-4 ${isFav(stock.symbol) ? "fill-amber-500" : ""}`}
                    />
                  )}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Separator */}
      {showSeparator && <Separator className="my-6" />}

      {/* Saved list */}
      <div className="mt-6">
        <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-3">
          Saved ({favourites.length})
        </p>

        {favourites.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No favourites yet. Search for a stock above to add one.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {favourites.map((fav) => (
              <Card key={fav.id} className="flex items-center gap-3 px-4 py-3">
                <Link
                  href={`/stock/${fav.symbol}`}
                  className="flex-1 min-w-0 opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <span className="text-sm font-semibold">{fav.symbol}</span>
                  <p className="text-xs text-muted-foreground truncate mt-0.5">
                    {fav.companyName}
                  </p>
                </Link>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  className="shrink-0 text-zinc-400 hover:text-red-500 cursor-pointer"
                  disabled={removing.has(fav.symbol)}
                  onClick={() => handleRemove(fav.symbol)}
                >
                  {removing.has(fav.symbol) ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <X className="size-4" />
                  )}
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
