---
name: skill-tradingview
description: How to mount TradingView embeddable widgets in Stonks using the custom hook
metadata: 
  node_type: memory
  type: reference
  originSessionId: fc580bbc-6059-481f-94c2-4c007e180de0
---

# Skill: TradingView Widgets

## Hook Location

`hooks/use-tradingview-widget.ts`

## What It Handles

- Script injection into the DOM
- A `dataset.loaded` guard to prevent duplicate mounts under React StrictMode
- Cleanup on unmount

## Usage Pattern

The hook is used in a Client Component that renders a container div the widget mounts into.

```tsx
"use client"

import { useEffect, useRef } from "react"
import { useTradingViewWidget } from "@/hooks/use-tradingview-widget"

interface StockChartProps {
  symbol: string
}

export function StockChart({ symbol }: StockChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useTradingViewWidget({
    container: containerRef,
    symbol: symbol.toUpperCase(),
    // widget-specific config options
  })

  return <div ref={containerRef} className="w-full h-[400px]" />
}
```

## Rules

- Always pass `symbol.toUpperCase()` to the widget.
- The container component must be a Client Component (`"use client"`).
- Never instantiate TradingView widgets directly — always go through the custom hook.
- The hook handles the `dataset.loaded` guard — do not add your own duplicate-mount checks.
