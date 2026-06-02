---
name: skill-prisma
description: "How to use Prisma 7 in Stonks — setup, client import, and build rules"
metadata: 
  node_type: memory
  type: reference
  originSessionId: fc580bbc-6059-481f-94c2-4c007e180de0
---

# Skill: Prisma 7

## Client Location

Prisma client is generated to `app/generated/prisma` (not the default `node_modules/@prisma/client`).

## Import

```ts
import { PrismaClient } from "@/app/generated/prisma"
```

Or use a singleton pattern in `lib/prisma.ts`:

```ts
import { PrismaClient } from "@/app/generated/prisma"

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma
```

Then import everywhere as:

```ts
import { prisma } from "@/lib/prisma"
```

## Build Rule

Always run `npx prisma generate` before `next build`:

```bash
npx prisma generate
npm run build
```

## Schema Location

`prisma/schema.prisma`

## Rules

- All database access goes through Prisma — never raw SQL.
- Prisma is server-only. Never import `prisma` in Client Components.
- `DATABASE_URL` must never reach the browser.
