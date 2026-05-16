# KirimPay — Frontend Architecture

## Overview

Next.js 16 (App Router) + React 19 + Tailwind CSS 4 + shadcn/ui. Mobile-first PWA targeting Indonesian migrant workers.

---

## Directory Structure

```
frontend/
├── src/
│   ├── app/                       # Next.js App Router (pages)
│   │   ├── page.tsx              # Home — dashboard overview
│   │   ├── layout.tsx            # Root layout (providers, fonts)
│   │   ├── globals.css           # Tailwind CSS + custom theme
│   │   ├── send/page.tsx         # Send money flow (input → preview → confirm)
│   │   ├── rules/page.tsx        # Configure split rules (slider editor)
│   │   ├── savings/page.tsx      # Savings vault (balance, progress, lock status)
│   │   ├── credit/page.tsx       # Credit score (ring chart, breakdown, loan)
│   │   └── history/page.tsx      # Transfer history (list with status badges)
│   │
│   ├── components/
│   │   ├── ui/                    # shadcn/ui primitives (button, card, badge, etc.)
│   │   ├── layout/
│   │   │   ├── app-shell.tsx     # Page wrapper (header + content + bottom nav)
│   │   │   ├── bottom-nav.tsx    # Mobile bottom navigation
│   │   │   ├── header.tsx        # Top header (logo + wallet + theme)
│   │   │   └── theme-toggle.tsx  # Dark/light mode toggle
│   │   ├── providers/
│   │   │   ├── theme-provider.tsx    # next-themes provider
│   │   │   └── wallet-provider.tsx   # Stellar wallet kit provider
│   │   └── shared/
│   │       └── confirm-dialog.tsx    # Reusable confirmation dialog
│   │
│   ├── lib/
│   │   ├── api.ts                # Backend API client (typed, not wired to UI yet)
│   │   ├── format.ts             # Currency/date/token formatting utilities
│   │   ├── mock-data.ts          # Mock data for development/demo
│   │   └── utils.ts              # General utilities (cn, etc.)
│   │
│   ├── types/
│   │   └── index.ts              # TypeScript type definitions (domain types)
│   │
│   └── constants/
│       └── index.ts              # App constants (rates, tiers, nav items)
│
├── public/
│   ├── manifest.json             # PWA manifest
│   ├── icon-192.png              # PWA icon
│   └── icon-512.png              # PWA icon
│
├── package.json
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
└── Dockerfile
```

---

## Key Patterns

### Data Flow (Current: Mock)
```
Page Component → imports from lib/mock-data.ts → renders UI
```

### Data Flow (Future: Real API)
```
Page Component → calls lib/api.ts → fetches from backend → renders UI
```

The `lib/api.ts` file is fully typed and ready. When switching from mock to real:
1. Replace `MOCK_*` imports with `api.*` calls
2. Add loading/error states
3. Wire wallet address from wallet provider

### Component Hierarchy
```
layout.tsx (ThemeProvider + WalletProvider)
└── AppShell (Header + BottomNav)
    └── Page Content
        └── Cards / Forms / Lists
            └── shadcn/ui primitives
```

### State Management
- **Local state only** (useState) — no global state library needed yet
- **Mock data** imported directly from `lib/mock-data.ts`
- **Future**: React Query or SWR for server state caching

### Styling
- Tailwind CSS 4 with CSS variables for theming
- shadcn/ui components (Radix-based, accessible)
- Mobile-first: base styles for mobile, `md:` breakpoint for desktop
- Dark mode via `next-themes` (class strategy)

---

## Pages

| Route | Purpose | State |
|-------|---------|-------|
| `/` | Dashboard: balance, quick stats, recent transfers | Mock data |
| `/send` | Send money: amount input → split preview → confirm | Local state |
| `/rules` | Split rules: view/edit percentages with sliders | Local state |
| `/savings` | Savings vault: balance, progress bar, lock status | Mock data |
| `/credit` | Credit score: ring chart, breakdown, loan eligibility | Mock data |
| `/history` | Transfer history: list with status badges | Mock data |

---

## API Client (`lib/api.ts`)

Fully typed connector ready for backend integration:

| Function | Endpoint | Status |
|----------|----------|--------|
| `getHealth()` | GET /api/health | Ready |
| `createTransfer()` | POST /api/transfer | Ready |
| `getTransfers()` | GET /api/transfers | Ready |
| `getActiveRule()` | GET /api/rules | Ready |
| `createRule()` | POST /api/rules | Ready |
| `updateRule()` | PUT /api/rules/:id | Ready |
| `getCreditScore()` | GET /api/credit | Ready |
| `getSavingsVault()` | GET /api/savings | Ready |
| `createSavingsVault()` | POST /api/savings | Ready |
| `withdrawSavings()` | POST /api/savings/withdraw | Ready |
| `getCurrentRate()` | GET /api/agent/rate | Ready |
| `getRateHistory()` | GET /api/agent/rate/history | Ready |
| `evaluateTiming()` | GET /api/agent/evaluate | Ready |
| `executeAgenticPayment()` | POST /api/agent/execute | Ready |

All functions use `X-Wallet-Address` header for auth.

---

## Tech Stack

| Component | Technology | Why |
|-----------|-----------|-----|
| Framework | Next.js 16 (App Router) | Server components, file-based routing |
| UI Library | React 19 | Latest features, concurrent rendering |
| Styling | Tailwind CSS 4 | Utility-first, fast iteration |
| Components | shadcn/ui | Accessible, customizable, Radix-based |
| Icons | Lucide React | Consistent, tree-shakeable |
| Wallet | @creit.tech/stellar-wallets-kit | Stellar wallet connection |
| Theme | next-themes | Dark/light mode |
| Toast | Sonner | Notifications |
| PWA | manifest.json + icons | Installable, no app store |
