"use client"

import { useEffect } from "react"

interface TradingViewWidgetConfig {
  container: React.RefObject<HTMLDivElement | null>
  scriptSrc: string
  config: Record<string, unknown>
}

export function useTradingViewWidget({
  container,
  scriptSrc,
  config,
}: TradingViewWidgetConfig) {
  useEffect(() => {
    const el = container.current
    if (!el || el.dataset.loaded) return

    const script = document.createElement("script")
    script.src = scriptSrc
    script.type = "text/javascript"
    script.async = true
    script.innerHTML = JSON.stringify(config)
    el.appendChild(script)
    el.dataset.loaded = "true"

    return () => {
      const containerEl = container.current
      if (containerEl) {
        const existing = containerEl.querySelector("script")
        if (existing) containerEl.removeChild(existing)
        delete containerEl.dataset.loaded
      }
    }
  }, [container, scriptSrc, config])
}
