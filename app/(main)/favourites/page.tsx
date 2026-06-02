import { getMarketNews, getRecommendations, getStockProfile } from "@/server/actions/finnhub.actions"
import { getFavourites } from "@/server/actions/favourites.actions"
import { FavouritesTickerTape } from "./components/favourites-ticker-tape"
import { FavouritesManager } from "./components/favourites-manager"
import { NewsSection } from "../dashboard/components/news-section"
import { RecommendationsSection } from "./components/recommendations-section"
import { Separator } from "@/components/ui/separator"
import type { Recommendation, StockProfile } from "@/lib/types"

export default async function FavouritesPage() {
  const favourites = await getFavourites()

  // Build ticker data from profiles (only render if at least one has a known exchange)
  const profileData = await Promise.allSettled(
    favourites.map((f) => getStockProfile(f.symbol))
  )
  const profiles = new Map<string, StockProfile>()
  const tickerData: Array<{ symbol: string; exchange: string }> = []

  favourites.forEach((f, i) => {
    const r = profileData[i]
    if (r.status === "fulfilled" && r.value) {
      profiles.set(f.symbol, r.value)
      if (r.value.exchange) {
        tickerData.push({ symbol: f.symbol, exchange: r.value.exchange })
      }
    }
  })

  // Fetch news and recommendations only if user has favourites
  let news: Awaited<ReturnType<typeof getMarketNews>> = []
  const recommendations = new Map<string, Recommendation>()

  if (favourites.length > 0) {
    const favSymbols = favourites.map((f) => f.symbol)

    const [newsData, recResults] = await Promise.all([
      getMarketNews(favSymbols.slice(0, 3)),
      Promise.allSettled(
        favSymbols.map((sym) => getRecommendations(sym))
      ),
    ])
    news = newsData

    favourites.forEach((f, i) => {
      const r = recResults[i]
      if (r.status === "fulfilled" && r.value) {
        recommendations.set(f.symbol, r.value)
      }
    })
  }

  return (
    <div className="animate-fade-in">
      {tickerData.length > 0 && <FavouritesTickerTape tickers={tickerData} />}

      <div className="px-6 py-6 max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Favourites</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Search for stocks and add them to your favourites.
          </p>
        </div>

        <FavouritesManager initialFavourites={favourites} />

        {favourites.length > 0 && (
          <>
            <Separator />

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2">
                <NewsSection articles={news} title="News for Your Favourites" />
              </div>
              <div className="xl:col-span-1">
                <RecommendationsSection
                  recommendations={recommendations}
                  profiles={profiles}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
