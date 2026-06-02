---
name: skill-server-actions
description: How to write Finnhub API server actions and favourites mutation server actions in Stonks
metadata: 
  node_type: memory
  type: reference
  originSessionId: fc580bbc-6059-481f-94c2-4c007e180de0
---

# Skill: Server Actions

## Finnhub Actions (`server/actions/finnhub.actions.ts`)

- **All** Finnhub API calls live here — never call Finnhub from the client.
- `FINNHUB_API_KEY` must never reach the browser.
- Always normalize stock symbols to uppercase before calling: `symbol.toUpperCase()`.
- Always wrap in `try/catch`. Log with `console.error`. Throw clean user-facing messages — never expose raw Finnhub error responses.

```ts
"use server"

export async function getStockQuote(symbol: string) {
  try {
    const res = await fetch(
      `https://finnhub.io/api/v1/quote?symbol=${symbol.toUpperCase()}&token=${process.env.FINNHUB_API_KEY}`
    )
    if (!res.ok) throw new Error("Failed to fetch stock data")
    return await res.json()
  } catch (error) {
    console.error("[getStockQuote]", error)
    throw new Error("Unable to load stock data. Please try again.")
  }
}
```

## Favourites Mutations (`server/actions/favourites.actions.ts`)

- All add/remove favourite operations live here.
- **Always call `revalidatePath`** after every mutation to keep server-rendered pages fresh.

```ts
"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/prisma"

export async function addFavourite(userId: string, symbol: string) {
  try {
    await prisma.favourite.create({
      data: { userId, symbol: symbol.toUpperCase() }
    })
    revalidatePath("/favourites")
    revalidatePath("/dashboard")
  } catch (error) {
    console.error("[addFavourite]", error)
    throw new Error("Could not add favourite. Please try again.")
  }
}

export async function removeFavourite(userId: string, symbol: string) {
  try {
    await prisma.favourite.delete({
      where: { userId_symbol: { userId, symbol: symbol.toUpperCase() } }
    })
    revalidatePath("/favourites")
    revalidatePath("/dashboard")
  } catch (error) {
    console.error("[removeFavourite]", error)
    throw new Error("Could not remove favourite. Please try again.")
  }
}
```

## General Rules

- `"use server"` at the top of every actions file.
- No Finnhub or database calls in components — always go through these action files.
- Never return raw error objects or stack traces to the caller.
