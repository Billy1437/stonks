# Stonks

Real-time stock tracking dashboard — live quotes, interactive charts, market news, and personalised watchlists.

## Features

- **Dashboard** — Ticker tape, market indices (SPY/QQQ/DIA), favourites grid, discover section, and market news
- **Favourites** — Search and manage your saved stocks, company-specific news, and analyst recommendations
- **Stock Pages** — Live prices, TradingView advanced charts, technical analysis, company info, and news per symbol
- **Search** — Instant stock search across the full catalogue from any page
- **Authentication** — Email/password and Google OAuth via Better Auth

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Database | PostgreSQL (via Prisma 7) |
| Auth | Better Auth |
| Forms | React Hook Form + Zod 4 |
| Font | Inter |
| Charts | TradingView widgets |
| API | Finnhub |

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database
- Finnhub API key (free tier)

### Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_URL=postgresql://user:password@host:5432/stonks
FINNHUB_API_KEY=your_finnhub_api_key
GOOGLE_CLIENT_ID=your_google_client_id       # optional
GOOGLE_CLIENT_SECRET=your_google_client_secret # optional
```

### Setup

```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```
### Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build (run `npx prisma generate` first) |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |
