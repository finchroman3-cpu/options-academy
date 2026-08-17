# Options Trading Academy

Interactive MVP for learning options trading from basics through LEAPS.

## Stack

- Next.js 15 App Router + TypeScript
- Tailwind CSS with shadcn-style local UI primitives
- Recharts payoff and risk diagrams
- Zustand localStorage persistence
- better-sqlite3 schema and seed helpers
- Mock AAPL, SPY, and TSLA market data
- TradingView embedded chart widget

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Password Protection

The app is protected by a single shared password using Next.js middleware. Set the password with:

```bash
APP_PASSWORD=options2026
```

For local development this value is included in `.env.local`. In Vercel, add `APP_PASSWORD` to the project's environment variables. Authenticated sessions are stored in an httpOnly `options-academy-auth` cookie for 30 days.

## Routes

- `/` dashboard and level progress
- `/learn` level overview
- `/learn/[levelId]/[lessonId]` interactive lesson pages
- `/quiz/[quizId]` multiple-choice quizzes with saved best score
- `/leaps` LEAPS vs 100 shares calculator
- `/simulator` walk-forward paper trading simulator
- `/builder` multi-leg strategy builder
- `/glossary` RPG-style term inventory

## Notes

This MVP uses mock option chains and curated historical paths only. No broker or market-data API keys are required.
