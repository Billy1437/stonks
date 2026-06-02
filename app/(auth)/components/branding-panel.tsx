"use client"

import { memo, useRef } from "react"
import { useTradingViewWidget } from "@/hooks/use-tradingview-widget"
import Image from "next/image"

const TICKER_TAPE_SRC = "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js"
const SYMBOL_OVERVIEW_SRC = "https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js"
const STOCK_HEATMAP_SRC = "https://s3.tradingview.com/external-embedding/embed-widget-stock-heatmap.js"

function BrandingPanelComponent() {
  const tickerRef = useRef<HTMLDivElement>(null)
  const overviewRef = useRef<HTMLDivElement>(null)
  const heatmapRef = useRef<HTMLDivElement>(null)

  useTradingViewWidget({
    container: tickerRef,
    scriptSrc: TICKER_TAPE_SRC,
    config: {
      symbols: [
        { proName: "FOREXCOM:SPXUSD", title: "S&P 500" },
        { proName: "FOREXCOM:NSXUSD", title: "Nasdaq 100" },
        { proName: "FOREXCOM:DJI", title: "Dow Jones" },
        { proName: "NASDAQ:AAPL", title: "Apple" },
        { proName: "NASDAQ:NVDA", title: "NVIDIA" },
        { proName: "NASDAQ:TSLA", title: "Tesla" },
        { proName: "BITSTAMP:BTCUSD", title: "Bitcoin" },
      ],
      showSymbolLogo: true,
      isTransparent: true,
      displayMode: "adaptive",
      colorTheme: "light",
      locale: "en",
    },
  })

  useTradingViewWidget({
    container: overviewRef,
    scriptSrc: SYMBOL_OVERVIEW_SRC,
    config: {
      symbols: [
        ["S&P 500", "FOREXCOM:SPXUSD|1D"],
        ["Nasdaq 100", "FOREXCOM:NSXUSD|1D"],
        ["Dow Jones", "FOREXCOM:DJI|1D"],
      ],
      chartOnly: false,
      width: "100%",
      height: "100%",
      locale: "en",
      colorTheme: "light",
      isTransparent: false,
      autosize: true,
      showVolume: false,
      showMA: false,
      hideDateSoldiers: false,
      fontWeight: "normal",
      dateFormat: "dd MMM 'yy",
      trendLineColor: "#18181B",
      underLineColor: "#18181B33",
      underLineBottomColor: "#18181B0D",
      borderColor: "#18181B",
      scalePosition: "no",
      scaleFontColor: "#71717A",
      showFloatingTooltip: false,
    },
  })

  useTradingViewWidget({
    container: heatmapRef,
    scriptSrc: STOCK_HEATMAP_SRC,
    config: {
      dataSource: "SPX500",
      blockSize: "market_cap_basic",
      blockColor: "change",
      grouping: "sector",
      locale: "en",
      colorTheme: "light",
      hasTopBar: false,
      isDataSetEnabled: false,
      isZoomEnabled: true,
      hasSymbolTooltip: true,
      isMonoSize: false,
      width: "100%",
      height: "100%",
    },
  })

  return (
    <div className="flex flex-col h-full">
      <div className="h-12 shrink-0" ref={tickerRef} />

      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-8">
        {/* Slogan Block */}
        <div className="space-y-4">
          <Image
            src="/assets/logo.svg"
            alt="Stonks"
            width={120}
            height={32}
            className="h-8 w-auto"
          />
          <h1 className="text-3xl font-bold leading-tight text-zinc-800">
            Your market,
            <br />
            all in one place.
          </h1>
          <p className="text-sm text-zinc-500 leading-relaxed max-w-md">
            Real-time quotes, professional charts, and daily market news —
            everything you need to stay ahead.
          </p>
        </div>

        {/* Market Overview */}
        <div className="space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Market Overview
          </span>
          <div className="rounded-xl border border-black/5 shadow-sm overflow-hidden bg-white">
            <div className="h-[400px]" ref={overviewRef} />
          </div>
        </div>

        {/* S&P 500 Heatmap */}
        <div className="space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            S&P 500 Heatmap
          </span>
          <div className="rounded-xl border border-black/5 shadow-sm overflow-hidden bg-white">
            <div className="h-[400px]" ref={heatmapRef} />
          </div>
        </div>
      </div>
    </div>
  )
}

export const BrandingPanel = memo(BrandingPanelComponent)
