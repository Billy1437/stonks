---
name: skill-routing-pages
description: How to create new pages and route groups in Stonks using Next.js 16 App Router conventions
metadata: 
  node_type: memory
  type: reference
  originSessionId: fc580bbc-6059-481f-94c2-4c007e180de0
---

# Skill: Creating Pages & Routes

## Route Groups

| Group | Path | Purpose |
|---|---|---|
| `(auth)` | `/sign-in`, `/sign-up` | Public — no session required |
| `(main)` | `/dashboard`, `/favourites`, `/stock/[symbol]` | Protected — session checked in layout |

## Rules

- **Always use App Router** — no `pages/` directory ever.
- Every new protected route goes inside `app/(main)/`.
- Every new public route goes inside `app/(auth)/`.
- Every route folder must have a `loading.tsx` and `error.tsx`.
- All page-level wrapper divs must use `animate-fade-in`:

```tsx
export default function SomePage() {
  return (
    <div className="animate-fade-in">
      {/* content */}
    </div>
  )
}
```

## File Structure Per Route

```
app/(main)/dashboard/
├── page.tsx       # The page (Server Component by default)
├── loading.tsx    # Shown while page is streaming
└── error.tsx      # Shown if page throws
```

## `loading.tsx` Pattern

```tsx
import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="animate-fade-in">
      <Skeleton className="h-8 w-48" />
      {/* mirror the layout of the real page */}
    </div>
  )
}
```

## `error.tsx` Pattern

```tsx
"use client"

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="animate-fade-in flex flex-col items-center gap-4">
      <p className="text-destructive">{error.message}</p>
      <button onClick={reset} className="cursor-pointer">Try again</button>
    </div>
  )
}
```
