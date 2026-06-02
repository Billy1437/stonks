"use client"

import { memo, useRef } from "react"
import { useTradingViewWidget } from "@/hooks/use-tradingview-widget"

function normalizeExchange(exchange: string): string {
  return exchange.split(" ")[0].toUpperCase()
}

export const FavouritesTickerTape = memo(function FavouritesTickerTape({
  tickers,
}: {
  tickers: Array<{ symbol: string; exchange: string }>
}) {
  const containerRef = useRef<HTMLDivElement>(null)

  const symbols = tickers.map((t) => ({
    proName: `${normalizeExchange(t.exchange)}:${t.symbol}`,
    title: t.symbol,
  }))

  useTradingViewWidget({
    container: containerRef,
    scriptSrc: "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js",
    config: {
      symbols,
      showSymbolLogo: true,
      isTransparent: true,
      displayMode: "adaptive",
      colorTheme: "light",
      locale: "en",
    },
  })

  return <div ref={containerRef} className="w-full" />
})
