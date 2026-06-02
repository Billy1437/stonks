export interface StockQuote {
  symbol: string
  currentPrice: number
  change: number
  changePercent: number
  open: number
  previousClose: number
  high: number
  low: number
}

export interface MarketIndex {
  symbol: string
  name: string
  currentPrice: number
  changePercent: number
}

export interface NewsArticle {
  headline: string
  url: string
  source: string
  datetime: number
  summary: string
  symbol?: string
}

export interface StockSearchResult {
  symbol: string
  name: string
  exchange: string
  type: string
}

export interface Recommendation {
  symbol: string
  period: string
  buy: number
  hold: number
  sell: number
  strongBuy: number
  strongSell: number
}

export interface StockProfile {
  symbol: string
  name: string
  exchange: string
  logo: string
  industry: string
  ipo: string
  country: string
  website: string
  currency: string
  marketCap: number
}
