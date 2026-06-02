import { Badge } from "@/components/ui/badge"
import type { Recommendation, StockProfile } from "@/lib/types"

const COLORS: Record<string, { bg: string; dot: string }> = {
  "Strong Buy": { bg: "bg-emerald-500", dot: "#10b981" },
  Buy: { bg: "bg-emerald-300", dot: "#6ee7b7" },
  Hold: { bg: "bg-amber-400", dot: "#fbbf24" },
  Sell: { bg: "bg-red-300", dot: "#fca5a5" },
  "Strong Sell": { bg: "bg-red-500", dot: "#ef4444" },
}

export function RecommendationsSection({
  recommendations,
  profiles,
}: {
  recommendations: Map<string, Recommendation>
  profiles: Map<string, StockProfile>
}) {
  if (recommendations.size === 0) return null

  const items = Array.from(recommendations.entries())

  return (
    <div>
      <h2 className="text-sm font-medium mb-4">Analyst Recommendations</h2>
      <div className="flex flex-col gap-4">
        {items.map(([symbol, rec]) => {
          const profile = profiles.get(symbol)
          const total = rec.strongBuy + rec.buy + rec.hold + rec.sell + rec.strongSell

          const segments: Array<{ label: string; count: number; color: string }> = []
          if (rec.strongBuy > 0) segments.push({ label: "Strong Buy", count: rec.strongBuy, color: COLORS["Strong Buy"].bg })
          if (rec.buy > 0) segments.push({ label: "Buy", count: rec.buy, color: COLORS.Buy.bg })
          if (rec.hold > 0) segments.push({ label: "Hold", count: rec.hold, color: COLORS.Hold.bg })
          if (rec.sell > 0) segments.push({ label: "Sell", count: rec.sell, color: COLORS.Sell.bg })
          if (rec.strongSell > 0) segments.push({ label: "Strong Sell", count: rec.strongSell, color: COLORS["Strong Sell"].bg })

          return (
            <div key={symbol} className="rounded-xl border bg-white px-4 py-3">
              {/* Header */}
              <div className="flex items-center gap-3 mb-3">
                {profile?.logo ? (
                  <img
                    src={profile.logo}
                    alt={profile.name}
                    className="size-8 rounded object-contain"
                  />
                ) : (
                  <div className="size-8 rounded bg-muted" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{profile?.name || symbol}</p>
                  <Badge variant="secondary" className="text-[10px] px-1 py-0 h-4">
                    {symbol}
                  </Badge>
                </div>
                <span className="text-[11px] text-muted-foreground shrink-0">
                  {rec.period}
                </span>
              </div>

              {/* Color bar */}
              <div className="flex h-2 rounded-full overflow-hidden mb-3">
                {segments.map((seg) => (
                  <div
                    key={seg.label}
                    className={seg.color}
                    style={{ width: `${(seg.count / total) * 100}%` }}
                  />
                ))}
              </div>

              {/* Legend */}
              <div className="grid grid-cols-5 gap-1 text-center">
                {segments.map((seg) => {
                  const colorKey = seg.label as keyof typeof COLORS
                  return (
                    <div key={seg.label} className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <div
                          className="size-1.5 rounded-full"
                          style={{ backgroundColor: COLORS[colorKey]?.dot }}
                        />
                      </div>
                      <p className="text-base font-bold mt-0.5">{seg.count}</p>
                      <p className="text-[10px] text-muted-foreground leading-tight">{seg.label}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
