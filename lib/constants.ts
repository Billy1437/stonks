export const MARKET_INDICES = [
  { symbol: "SPY", name: "S&P 500" },
  { symbol: "QQQ", name: "Nasdaq 100" },
  { symbol: "DIA", name: "Dow Jones" },
] as const

export const POPULAR_STOCKS = [
  { symbol: "AAPL", name: "Apple Inc." },
  { symbol: "NVDA", name: "NVIDIA Corporation" },
  { symbol: "TSLA", name: "Tesla Inc." },
  { symbol: "MSFT", name: "Microsoft Corporation" },
  { symbol: "AMZN", name: "Amazon.com Inc." },
  { symbol: "META", name: "Meta Platforms Inc." },
  { symbol: "GOOGL", name: "Alphabet Inc." },
  { symbol: "BRK.B", name: "Berkshire Hathaway Inc." },
  { symbol: "JPM", name: "JPMorgan Chase & Co." },
  { symbol: "V", name: "Visa Inc." },
  { symbol: "AMD", name: "Advanced Micro Devices Inc." },
  { symbol: "COST", name: "Costco Wholesale Corp." },
] as const

export const TICKER_TAPE_SYMBOLS = [
  "SPY", "QQQ", "DIA", "AAPL", "NVDA",
  "TSLA", "MSFT", "AMZN", "META", "BTCUSD",
] as const

export const FINNHUB_CACHE_TTL = {
  QUOTE: 60,
  NEWS: 300,
  PROFILE: 86400,
  SEARCH: 3600,
} as const
