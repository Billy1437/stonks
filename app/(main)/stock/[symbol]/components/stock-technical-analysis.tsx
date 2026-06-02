"use client"

import { memo, useRef } from "react"
import { useTradingViewWidget } from "@/hooks/use-tradingview-widget"

export const StockTechnicalAnalysis = memo(function StockTechnicalAnalysis({
  symbol,
}: {
  symbol: string
}) {
  const containerRef = useRef<HTMLDivElement>(null)

  useTradingViewWidget({
    container: containerRef,
    scriptSrc: "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js",
    config: {
      interval: "1D",
      width: "100%",
      height: 425,
      isTransparent: true,
      symbol: symbol.toUpperCase(),
      showIntervalTabs: true,
      locale: "en",
      colorTheme: "light",
    },
  })

  return (
    <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
      <div ref={containerRef} style={{ height: 425 }} />
    </div>
  )
})
