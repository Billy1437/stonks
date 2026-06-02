---
name: skill-auth-session
description: How to protect routes and read sessions using Better Auth in Stonks
metadata: 
  node_type: memory
  type: reference
  originSessionId: fc580bbc-6059-481f-94c2-4c007e180de0
---

# Skill: Auth & Session Protection

## Provider

**Better Auth** — email/password + Google OAuth.

## Protecting a Route Group

Session protection lives in `app/(main)/layout.tsx`. All routes inside `(main)/` are automatically protected.

```tsx
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

export default async function MainLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    redirect("/sign-in")
  }

  return <>{children}</>
}
```

## Reading Session in a Server Component

```tsx
import { auth } from "@/lib/auth"
import { headers } from "next/headers"

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  const user = session!.user  // safe — layout already redirected if null

  return <div className="animate-fade-in">Hello, {user.name}</div>
}
```

## Rules

- Never check session inside individual page components inside `(main)/` — the layout already handles it.
- `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` must never reach the browser.
- Auth config lives in `lib/auth.ts` (server-only).
