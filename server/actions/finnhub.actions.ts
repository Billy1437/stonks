"use server"

import { FINNHUB_CACHE_TTL, MARKET_INDICES, POPULAR_STOCKS } from "@/lib/constants"
import type { StockQuote, MarketIndex, NewsArticle, StockSearchResult, Recommendation, StockProfile } from "@/lib/types"

const FINNHUB_BASE = "https://finnhub.io/api/v1"

function finnhubUrl(path: string): string {
  return `${FINNHUB_BASE}${path}&token=${process.env.FINNHUB_API_KEY}`
}

async function fetchJson<T>(url: string, revalidate: number): Promise<T | null> {
  try {
    const res = await fetch(url, { next: { revalidate } })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null
  }
}

export async function getQuote(symbol: string): Promise<StockQuote | null> {
  const data = await fetchJson<{
    c: number; d: number; dp: number; o: number;
    pc: number; h: number; l: number
  }>(finnhubUrl(`/quote?symbol=${encodeURIComponent(symbol)}`), FINNHUB_CACHE_TTL.QUOTE)

  if (!data || data.c === 0) return null

  return {
    symbol: symbol.toUpperCase(),
    currentPrice: data.c,
    change: data.d,
    changePercent: data.dp,
    open: data.o,
    previousClose: data.pc,
    high: data.h,
    low: data.l,
  }
}

export async function getMarketIndices(): Promise<MarketIndex[]> {
  const results = await Promise.allSettled(
    MARKET_INDICES.map(async (idx) => {
      const quote = await getQuote(idx.symbol)
      if (!quote) return null
      return {
        symbol: idx.symbol,
        name: idx.name,
        currentPrice: quote.currentPrice,
        changePercent: quote.changePercent,
      }
    })
  )

  const valid: MarketIndex[] = []
  for (const r of results) {
    if (r.status === "fulfilled" && r.value) valid.push(r.value)
  }
  return valid
}

export async function getMarketNews(symbols?: string[]): Promise<NewsArticle[]> {
  if (symbols && symbols.length > 0) {
    const results = await Promise.allSettled(
      symbols.map(async (sym) => {
        const data = await fetchJson<
          Array<{ category: string; datetime: number; headline: string; id: number; image: string; related: string; source: string; summary: string; url: string }>
        >(
          finnhubUrl(`/company-news?symbol=${encodeURIComponent(sym)}&from=${daysAgo(7)}&to=${today()}`),
          FINNHUB_CACHE_TTL.NEWS
        )
        if (!data || !Array.isArray(data)) return []
        return data.slice(0, 3).map((item) => ({
          headline: item.headline,
          url: item.url,
          source: item.source,
          datetime: item.datetime,
          summary: item.summary,
          symbol: sym,
        }))
      })
    )

    const allArticles = results
      .flatMap((r) => (r.status === "fulfilled" ? r.value : []))
      .sort((a, b) => b.datetime - a.datetime)

    const interleaved = interleaveBySymbol(allArticles, symbols)
    return interleaved.slice(0, 6)
  }

  const general = await fetchJson<
    Array<{ category: string; datetime: number; headline: string; id: number; image: string; related: string; source: string; summary: string; url: string }>
  >(finnhubUrl("/general-news?category=general"), FINNHUB_CACHE_TTL.NEWS)

  if (!general || !Array.isArray(general)) return []

  return general.slice(0, 6).map((item) => ({
    headline: item.headline,
    url: item.url,
    source: item.source,
    datetime: item.datetime,
    summary: item.summary,
  }))
}

export async function searchStocks(query: string): Promise<StockSearchResult[]> {
  if (!query.trim()) {
    return getPopularStockProfiles()
  }

  const data = await fetchJson<{
    count: number; result: Array<{
      description: string; displaySymbol: string; symbol: string;
      type: string; primaryExchange: string
    }>
  }>(
    finnhubUrl(`/search?q=${encodeURIComponent(query)}`),
    FINNHUB_CACHE_TTL.SEARCH
  )

  if (!data?.result) return []

  return data.result
    .filter((r) => r.type === "Common Stock" || r.type === "ETF")
    .map((r) => ({
      symbol: r.symbol,
      name: r.description,
      exchange: r.primaryExchange,
      type: r.type,
    }))
    .slice(0, 10)
}

async function getPopularStockProfiles(): Promise<StockSearchResult[]> {
  const results = await Promise.allSettled(
    POPULAR_STOCKS.map(async (stock) => {
      const data = await fetchJson<{
        name: string; exchange: string; finnhubIndustry: string
      }>(
        finnhubUrl(`/stock/profile2?symbol=${encodeURIComponent(stock.symbol)}`),
        FINNHUB_CACHE_TTL.PROFILE
      )
      if (!data) return null
      return {
        symbol: stock.symbol,
        name: data.name || stock.name,
        exchange: data.exchange || "",
        type: "Common Stock",
      }
    })
  )

  const valid: StockSearchResult[] = []
  for (const r of results) {
    if (r.status === "fulfilled" && r.value) valid.push(r.value)
  }
  return valid
}

export async function getCompanyNews(symbol: string): Promise<NewsArticle[]> {
  const data = await fetchJson<
    Array<{ category: string; datetime: number; headline: string; id: number; image: string; related: string; source: string; summary: string; url: string }>
  >(
    finnhubUrl(`/company-news?symbol=${encodeURIComponent(symbol)}&from=${daysAgo(14)}&to=${today()}`),
    FINNHUB_CACHE_TTL.NEWS
  )

  if (!data || !Array.isArray(data)) return []

  return data
    .filter((item) => item.headline && item.url)
    .slice(0, 8)
    .map((item) => ({
      headline: item.headline,
      url: item.url,
      source: item.source,
      datetime: item.datetime,
      summary: item.summary,
      symbol: symbol.toUpperCase(),
    }))
}

export async function getRecommendations(symbol: string): Promise<Recommendation | null> {
  const data = await fetchJson<
    Array<{ buy: number; hold: number; period: string; sell: number; strongBuy: number; strongSell: number; symbol: string }>
  >(
    finnhubUrl(`/stock/recommendation?symbol=${encodeURIComponent(symbol)}`),
    FINNHUB_CACHE_TTL.QUOTE
  )

  if (!data || !Array.isArray(data) || data.length === 0) return null

  const latest = data[0]
  return {
    symbol: latest.symbol,
    period: latest.period,
    buy: latest.buy,
    hold: latest.hold,
    sell: latest.sell,
    strongBuy: latest.strongBuy,
    strongSell: latest.strongSell,
  }
}

export async function getStockProfile(symbol: string): Promise<StockProfile | null> {
  let res: Response
  try {
    res = await fetch(
      finnhubUrl(`/stock/profile2?symbol=${encodeURIComponent(symbol)}`),
      { next: { revalidate: FINNHUB_CACHE_TTL.PROFILE } }
    )
  } catch {
    throw new Error("Failed to load stock data. Please try again.")
  }

  if (res.status === 403) {
    throw new Error("This stock is not available on your current plan.")
  }

  if (!res.ok) {
    throw new Error("Failed to load stock data. Please try again.")
  }

  let data: {
    name: string; exchange: string; logo: string; finnhubIndustry: string;
    ipo: string; country: string; weburl: string; currency: string;
    marketCapitalization: number
  } | null = null

  try {
    data = await res.json()
  } catch {
    throw new Error("Failed to load stock data. Please try again.")
  }

  if (!data || !data.name) {
    throw new Error("Stock not found.")
  }

  return {
    symbol: symbol.toUpperCase(),
    name: data.name,
    exchange: data.exchange || "",
    logo: data.logo || "",
    industry: data.finnhubIndustry || "",
    ipo: data.ipo || "",
    country: data.country || "",
    website: data.weburl || "",
    currency: data.currency || "",
    marketCap: data.marketCapitalization || 0,
  }
}

function daysAgo(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().split("T")[0]
}

function today(): string {
  return new Date().toISOString().split("T")[0]
}

function interleaveBySymbol(articles: NewsArticle[], symbols: string[]): NewsArticle[] {
  const grouped: Record<string, NewsArticle[]> = {}
  for (const article of articles) {
    const key = article.symbol || "general"
    if (!grouped[key]) grouped[key] = []
    grouped[key].push(article)
  }

  const result: NewsArticle[] = []
  let remaining = symbols.filter((s) => grouped[s]?.length)

  while (remaining.length > 0) {
    const nextBatch: string[] = []
    for (const sym of remaining) {
      const article = grouped[sym].shift()
      if (article) result.push(article)
      if (grouped[sym].length > 0) nextBatch.push(sym)
    }
    remaining = nextBatch
  }

  return result
}
