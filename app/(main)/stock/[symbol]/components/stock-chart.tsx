"use client"

import { memo, useRef } from "react"
import { useTradingViewWidget } from "@/hooks/use-tradingview-widget"

export const StockChart = memo(function StockChart({
  symbol,
}: {
  symbol: string
}) {
  const containerRef = useRef<HTMLDivElement>(null)

  useTradingViewWidget({
    container: containerRef,
    scriptSrc: "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js",
    config: {
      autosize: true,
      symbol: symbol.toUpperCase(),
      interval: "D",
      timezone: "Etc/UTC",
      theme: "light",
      style: "1",
      locale: "en",
      backgroundColor: "transparent",
      gridColor: "rgba(0,0,0,0.04)",
      allow_symbol_change: false,
      save_image: false,
      hide_legend: false,
      calendar: false,
      hide_volume: true,
      support_host: "https://www.tradingview.com",
    },
  })

  return (
    <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
      <div ref={containerRef} style={{ height: 520 }} />
    </div>
  )
})
