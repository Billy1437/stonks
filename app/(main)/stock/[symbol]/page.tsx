import Link from "next/link"
import { ArrowLeft, Building, Landmark, DollarSign, Globe } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { getQuote, getStockProfile, getCompanyNews, getRecommendations } from "@/server/actions/finnhub.actions"
import { getFavourites } from "@/server/actions/favourites.actions"
import { StockChart } from "./components/stock-chart"
import { StockTechnicalAnalysis } from "./components/stock-technical-analysis"
import { FavouriteToggle } from "./components/favourite-toggle"
import { NewsSection } from "../../dashboard/components/news-section"
import { RecommendationsSection } from "../../favourites/components/recommendations-section"
import type { StockQuote, Recommendation, StockProfile as StockProfileType } from "@/lib/types"

function formatMarketCap(value: number): string {
  if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}t`
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}b`
  if (value >= 1e6) return `$${(value / 1e6).toFixed(0)}M`
  return `$${value.toLocaleString()}`
}

export default async function StockPage({
  params,
}: {
  params: Promise<{ symbol: string }>
}) {
  const { symbol: raw } = await params
  const symbol = raw.toUpperCase()

  const profile = await getStockProfile(symbol)

  const [quote, news, favourites, recommendations] = await Promise.all([
    getQuote(symbol),
    getCompanyNews(symbol),
    getFavourites(),
    getRecommendations(symbol),
  ])

  const isFavourited = favourites.some((f) => f.symbol === symbol)

  const profileName = profile?.name || symbol

  const recMap = new Map<string, Recommendation>()
  if (recommendations) recMap.set(symbol, recommendations)

  const profileMap = new Map<string, StockProfileType>()
  if (profile) profileMap.set(symbol, profile)

  const isPositive = quote ? quote.changePercent >= 0 : true

  return (
    <div className="animate-fade-in px-6 py-6 max-w-7xl mx-auto space-y-6">
      {/* Back button */}
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-zinc-600 transition-colors"
      >
        <ArrowLeft className="size-4" />
        Dashboard
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          {profile?.logo ? (
            <div className="size-12 rounded-lg bg-white border overflow-hidden shrink-0 flex items-center justify-center p-1">
              <img src={profile.logo} alt={profile.name} className="max-w-full max-h-full object-contain" />
            </div>
          ) : (
            <div className="size-12 rounded-lg bg-muted shrink-0" />
          )}
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold">{profile?.name || symbol}</h1>
              <Badge variant="secondary">{symbol}</Badge>
              {profile?.exchange && (
                <Badge variant="outline">{profile.exchange}</Badge>
              )}
            </div>
            {profile?.industry && (
              <p className="text-sm text-muted-foreground mt-0.5">{profile.industry}</p>
            )}
          </div>
        </div>

        <FavouriteToggle
          symbol={symbol}
          companyName={profileName}
          initialFavourited={isFavourited}
        />
      </div>

      {/* Price cards */}
      {quote && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="col-span-2 lg:col-span-1 px-5 py-4">
            <p className="text-xs text-muted-foreground">Price</p>
            <p className="text-3xl font-bold mt-1">${quote.currentPrice.toFixed(2)}</p>
            <div className={`flex items-center gap-1 text-sm font-medium mt-1 ${
              isPositive ? "text-emerald-600" : "text-red-500"
            }`}>
              <span>{isPositive ? "+" : ""}{quote.change.toFixed(2)}</span>
              <span>({isPositive ? "+" : ""}{quote.changePercent.toFixed(2)}%)</span>
            </div>
          </Card>

          <Card className="px-5 py-4">
            <p className="text-xs text-muted-foreground">Open</p>
            <p className="text-xl font-bold mt-1">${quote.open.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground mt-1">
              Prev. close ${quote.previousClose.toFixed(2)}
            </p>
          </Card>

          <Card className="px-5 py-4">
            <p className="text-xs text-muted-foreground">Day Range</p>
            <p className="text-xl font-bold mt-1">${quote.low.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground mt-1">
              High ${quote.high.toFixed(2)}
            </p>
          </Card>

          <Card className="px-5 py-4">
            <p className="text-xs text-muted-foreground">Market Cap</p>
            <p className="text-xl font-bold mt-1">
              {profile?.marketCap ? formatMarketCap(profile.marketCap) : "—"}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {profile?.currency || "—"}
            </p>
          </Card>
        </div>
      )}

      {/* Main content grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-6">
          <StockChart symbol={symbol} />
          <StockTechnicalAnalysis symbol={symbol} />

          {/* Company Info */}
          {profile && (
            <Card className="px-5 py-4">
              <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-4">
                Company Info
              </p>
              <div className="grid grid-cols-2 gap-y-3 gap-x-6">
                <InfoRow icon={<Building className="size-3.5" />} label="Industry" value={profile.industry || "—"} />
                <InfoRow icon={<Landmark className="size-3.5" />} label="Exchange" value={profile.exchange || "—"} />
                <InfoRow icon={<DollarSign className="size-3.5" />} label="IPO Date" value={profile.ipo || "—"} />
                <InfoRow icon={<Globe className="size-3.5" />} label="Country" value={profile.country || "—"} />
              </div>
              {profile.website && (
                <>
                  <Separator className="my-3" />
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    {profile.website}
                  </a>
                </>
              )}
            </Card>
          )}

          {/* Recommendations */}
          {recommendations && (
            <RecommendationsSection
              recommendations={recMap}
              profiles={profileMap}
            />
          )}
        </div>

        {/* Right column — News */}
        <div className="xl:col-span-1">
          <NewsSection
            articles={news}
            title={`${symbol} News`}
          />
        </div>
      </div>
    </div>
  )
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-muted-foreground shrink-0">{icon}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-xs ml-auto text-right font-medium">{value}</span>
    </div>
  )
}
