"use client"

import { memo, useRef } from "react"
import { useTradingViewWidget } from "@/hooks/use-tradingview-widget"
import { TICKER_TAPE_SYMBOLS } from "@/lib/constants"

export const TickerTape = memo(function TickerTape() {
  const containerRef = useRef<HTMLDivElement>(null)

  useTradingViewWidget({
    container: containerRef,
    scriptSrc: "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js",
    config: {
      symbols: TICKER_TAPE_SYMBOLS.map((s) => ({
        proName: s === "BTCUSD" ? "BITSTAMP:BTCUSD" : s === "SPY" ? "AMEX:SPY" : `NASDAQ:${s}`,
        title: s,
      })),
      showSymbolLogo: true,
      isTransparent: true,
      displayMode: "adaptive",
      colorTheme: "light",
      locale: "en",
    },
  })

  return <div ref={containerRef} className="w-full" />
})
