import { getMarketIndices, getQuote, getMarketNews } from "@/server/actions/finnhub.actions"
import { getFavourites } from "@/server/actions/favourites.actions"
import { POPULAR_STOCKS } from "@/lib/constants"
import { TickerTape } from "./components/ticker-tape"
import { MarketIndices } from "./components/market-indices"
import { DashboardClient } from "./components/dashboard-client"
import { NewsSection } from "./components/news-section"
import type { StockQuote } from "@/lib/types"

export default async function DashboardPage() {
  const [indices, favourites] = await Promise.all([
    getMarketIndices(),
    getFavourites(),
  ])

  const favSymbols = favourites.map((f) => f.symbol)
  const favQuoteData = await Promise.allSettled(
    favourites.map((f) => getQuote(f.symbol))
  )
  const quotesMap = new Map<string, StockQuote>()
  favourites.forEach((f, i) => {
    const q = favQuoteData[i]
    if (q.status === "fulfilled" && q.value) {
      quotesMap.set(f.symbol, q.value)
    }
  })

  const popularToDiscover = POPULAR_STOCKS.filter(
    (s) => !favSymbols.includes(s.symbol)
  ).slice(0, 8)

  const discoverQuotes = await Promise.allSettled(
    popularToDiscover.map((s) => getQuote(s.symbol))
  )

  const discoverStocks = popularToDiscover.map((s, i) => {
    const q = discoverQuotes[i]
    return {
      symbol: s.symbol,
      name: s.name,
      quote: q.status === "fulfilled" && q.value ? q.value : null,
    }
  })

  const news = await getMarketNews(favSymbols.length > 0 ? favSymbols.slice(0, 3) : undefined)

  return (
    <div className="animate-fade-in">
      <TickerTape />

      <div className="px-6 py-6 max-w-7xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        <MarketIndices indices={indices} />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2">
            <DashboardClient
              initialFavourites={favourites}
              quotes={quotesMap}
              discoverStocks={discoverStocks}
            />
          </div>
          <div className="xl:col-span-1">
            <NewsSection articles={news} />
          </div>
        </div>
      </div>
    </div>
  )
}
