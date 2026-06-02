

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server at localhost:3000
npm run build     # production build (run `npx prisma generate` first)
npm run start     # serve the production build
npm run lint      # run ESLint
```

There are no tests configured yet.

## Architecture

Stonks is a Next.js 16 App Router application. All routing uses the app directory — the Pages Router is not used.

### Route Groups

- `app/(auth)/` — public routes (`/sign-in`, `/sign-up`). No session required.
- `app/(main)/` — protected routes (`/dashboard`, `/favourites`, `/stock/[symbol]`). Session is checked once in `app/(main)/layout.tsx` via `auth.api.getSession`; unauthenticated users are redirected to `/sign-in`.

### Data Flow

- **Server Components** are the default. `'use client'` is only added for components that need interactivity, browser APIs, or React hooks.
- **All Finnhub API calls** live in `server/actions/finnhub.actions.ts` and run server-side only. The `FINNHUB_API_KEY` must never reach the browser.
- **All favourites mutations** live in `server/actions/favourites.actions.ts`. Every mutation calls `revalidatePath` to keep server-rendered pages fresh.
- Database access goes through **Prisma 7**, with the client generated to `app/generated/prisma`. Run `npx prisma generate` before `next build`.

### Shared Code

- `lib/types.ts` — all shared TypeScript types
- `lib/constants.ts` — app-wide constants (e.g. the list of popular stock symbols)
- `lib/utils.ts` — shared utility functions
- `hooks/use-tradingview-widget.ts` — mounts TradingView embeddable widgets; handles script injection, a `dataset.loaded` guard to prevent duplicate mounts under React StrictMode, and cleanup on unmount

### Styling

Tailwind CSS v4 is used. Theme tokens and custom animations (including `animate-fade-in`) are declared in `app/globals.css` inside an `@theme { }` block — not in a `tailwind.config.ts` file. All page-level wrapper divs use `animate-fade-in`.

### UI

All UI is built with **shadcn/ui** components. Raw HTML form elements (`<button>`, `<input>`, etc.) are not used when a shadcn equivalent exists. Every interactive element carries `cursor-pointer`.

### Auth

**Better Auth** handles authentication (email/password + Google OAuth). Session reads use `auth.api.getSession({ headers: await headers() })` in Server Components.

### Forms

All forms use **React Hook Form + Zod v4**. No uncontrolled or manual form state.