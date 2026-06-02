import { ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { NewsArticle } from "@/lib/types"

function timeAgo(datetime: number): string {
  const now = Date.now()
  const diff = now - datetime * 1000
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

export function NewsSection({ articles, title = "Market News" }: { articles: NewsArticle[]; title?: string }) {
  return (
    <div>
      <h2 className="text-sm font-medium mb-4">{title}</h2>
      <div className="flex flex-col gap-3">
        {articles.map((article, i) => (
          <a
            key={`${article.url}-${i}`}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-xl border bg-white px-4 py-3 hover:bg-muted/30 transition-colors"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-medium leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                {article.headline}
              </p>
              <ExternalLink className="size-3.5 text-muted-foreground shrink-0 mt-0.5" />
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
              {article.symbol && (
                <Badge variant="secondary" className="text-[10px] px-1 py-0 h-4">
                  {article.symbol}
                </Badge>
              )}
              <span>{article.source}</span>
              <span>&middot;</span>
              <span>{timeAgo(article.datetime)}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
