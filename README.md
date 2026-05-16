# 💸 KirimPay

> **Programmable remittance for Indonesian migrant workers — instant, near-zero fees, with built-in savings and credit.**

## 🎬 Demo Video

[![KirimPay Demo](https://img.shields.io/badge/Watch%20Demo-YouTube-red?style=for-the-badge&logo=youtube)](#)

## 🎤 Pitch Deck

[![KirimPay Pitch](https://img.shields.io/badge/Watch%20Pitch-YouTube-red?style=for-the-badge&logo=youtube)](#) [![Slides](https://img.shields.io/badge/Slides-Google%20Slides-yellow?style=for-the-badge&logo=googleslides)](#)

---

**KirimPay** is a Stellar-powered financial platform that transforms how Indonesian migrant workers (TKI) send money home. Instead of paying 5-7% fees and waiting days, TKI send money instantly for less than $0.01 — with smart contracts that auto-split funds to family, savings, and bills.

Indonesian migrant workers sent home **Rp288 trillion in 2025** — but lost **Rp14-20 trillion to fees alone.** KirimPay gives that money back to families who need it most.

---

## ✨ Overview

KirimPay is not just cheaper remittance. It's a **financial OS for migrant workers** — starting with remittance, growing into savings and credit.

- 💸 **Instant Transfer** — Send money home in 5 seconds via Stellar, 24/7, no bank required
- 🔀 **Programmable Splits** — Auto-divide funds: 50% family, 30% savings, 20% bills — set once, runs forever
- 📊 **Credit Scoring** — Consistent remittance history builds on-chain credit score → unlocks micro-loans
- 🤖 **Smart Timing (Agentic)** — AI agent monitors exchange rates and sends at optimal timing via x402
- 🔒 **Privacy (ZK)** — Transaction amounts hidden from employers/agents via Stellar X-Ray primitives

---

## 🎯 Key Features

### 💸 Instant Remittance
- Send MYR/SGD → IDR in under 5 seconds
- Fee: < $0.01 per transaction (vs $10-15 traditional)
- 24/7 availability — no bank hours, no weekends
- No bank account required — on/off-ramp via MoneyGram agents or QRIS

### 🔀 Programmable Money (Soroban Smart Contracts)
- Set split rules once: family wallet, savings vault, bill payments
- Smart contract executes automatically every transfer — trustless, immutable
- Change rules anytime from the app
- Savings vault with time-lock (can't withdraw until target reached)

### 📊 Remittance-Based Credit Scoring
- Every transfer builds on-chain reputation
- Consistency score: frequency, amount stability, savings ratio
- After 3-6 months consistent history → eligible for micro-loans (Rp1-5 juta)
- Credit score is portable — usable across Stellar DeFi ecosystem
- Powered by Blend protocol integration for lending

### 🤖 Agentic Payments (x402)
- Set transfer rules: "Send RM 2,000/month, pick best rate in last week of month"
- AI agent monitors MYR→IDR exchange rate daily
- Auto-executes transfer when rate is above 7-day average
- User deposits to smart contract escrow → agent triggers at optimal time
- Zero effort after initial setup

### 🔒 ZK Privacy (X-Ray)
- Transaction amounts encrypted on-chain
- Employer/agent cannot see how much TKI sends home
- Protects against salary manipulation and exploitation
- Proof of transfer validity without revealing amount

---

## 📋 How It Works

1. 📱 **Open App** — TKI opens KirimPay PWA (no download needed, works via link)
2. 💰 **Deposit** — Cash-in via MoneyGram agent, bank transfer, or e-wallet top-up
3. 🔀 **Set Rules** — Configure split: 50% wife, 30% savings, 20% electricity bill
4. ✅ **Send** — One tap to send. Smart contract splits automatically.
5. 📊 **Build Credit** — Each transfer adds to on-chain credit score
6. 🏦 **Unlock Loans** — After 3+ months, eligible for micro-loans
7. 🤖 **Auto-Pilot** — Enable agentic mode: AI picks best timing every month

---

## 🧩 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   KirimPay PWA (Next.js)                      │
│  Send Money → Set Rules → View History → Credit Score        │
└──────────────────────────┬──────────────────────────────────┘
                           │ REST API + WebSocket
                           ▼
┌─────────────────────────────────────────────────────────────┐
│              KirimPay Backend (Python + FastAPI)              │
│                                                              │
│  ┌──────────┐  ┌──────────────┐  ┌───────────────────────┐  │
│  │ Rate     │  │ Credit       │  │ Agentic               │  │
│  │ Monitor  │  │ Scoring      │  │ Payment Engine (x402)  │  │
│  └──────────┘  └──────────────┘  └───────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ On/Off-Ramp Orchestrator (MoneyGram, QRIS, Banks)    │   │
│  └──────────────────────────────────────────────────────┘   │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│              Stellar Network + Soroban Contracts              │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────────┐  │
│  │ Split        │  │ Credit       │  │ Savings            │  │
│  │ Contract     │  │ Registry     │  │ Vault              │  │
│  │ (auto-split) │  │ (score PDA)  │  │ (time-lock)        │  │
│  └──────────────┘  └──────────────┘  └───────────────────┘  │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────────┐  │
│  │ Escrow       │  │ ZK Privacy   │  │ Lending Pool       │  │
│  │ (agentic)    │  │ (X-Ray)      │  │ (Blend integrate)  │  │
│  └──────────────┘  └──────────────┘  └───────────────────┘  │
│                                                              │
│  Assets: USDC ←→ IDRX (via Soroswap DEX)                    │
└─────────────────────────────────────────────────────────────┘
```

---

## ⚙️ Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Smart Contracts** | Soroban (Rust) | Stellar's native smart contract platform — programmable splits, escrow, credit |
| **Network** | Stellar (Testnet → Mainnet) | Sub-5s settlement, <$0.01 fees, built for payments |
| **Stablecoins** | kUSDC + kIDRX (mock tokens on testnet) | Simulates USDC + IDR stablecoin flow |
| **DEX** | Mock DEX pool (hardcoded rate) | Simulates Soroswap USDC↔IDRX conversion |
| **Lending** | Blend Protocol | Micro-loan liquidity pool |
| **Privacy** | X-Ray (ZK primitives) | Amount privacy for TKI protection |
| **Agentic** | x402 Protocol | AI agent autonomous payment execution |
| **Backend** | Python 3.12 + FastAPI | Async, fast development, rate monitoring |
| **Database** | PostgreSQL | User profiles, transfer history, credit data |
| **Frontend** | Next.js + Tailwind CSS + PWA | Mobile-first, installable, no app store needed |
| **On/Off-Ramp** | Mock (mint/burn buttons) | Production: MoneyGram + QRIS + Bank Transfer |
| **Infra** | Docker + Vercel | One-command deploy |

---

## 🧩 Project Structure

```
kirimpay/
├── contracts/                     # Soroban smart contracts (Rust)
│   ├── split-contract/            # Programmable auto-split logic
│   │   └── src/lib.rs
│   ├── credit-registry/           # On-chain credit score storage
│   │   └── src/lib.rs
│   ├── savings-vault/             # Time-locked savings with yield
│   │   └── src/lib.rs
│   ├── escrow/                    # Agentic payment escrow (x402)
│   │   └── src/lib.rs
│   └── Cargo.toml
│
├── backend/                       # Clean Architecture (Python + FastAPI)
│   ├── app/
│   │   ├── api/                   # API layer (thin controllers)
│   │   │   ├── deps.py           # FastAPI dependencies (DI, auth, session)
│   │   │   ├── middleware.py     # CORS + exception handlers
│   │   │   ├── response.py      # Standardized JSON response envelope
│   │   │   └── routes/
│   │   │       ├── health.py     # GET /api/health
│   │   │       ├── transfer.py   # POST /api/transfer — initiate remittance
│   │   │       ├── rules.py      # CRUD split rules
│   │   │       ├── credit.py     # GET credit score + loan eligibility
│   │   │       ├── savings.py    # Savings vault operations
│   │   │       └── agent.py      # Agentic payment config + status
│   │   ├── clients/              # External service clients
│   │   │   ├── stellar.py       # Stellar SDK client (Horizon + RPC)
│   │   │   ├── soroban.py       # Soroban contract invocation
│   │   │   ├── moneygram.py     # MoneyGram API client (mock)
│   │   │   ├── rate_api.py      # Exchange rate data source
│   │   │   └── telegram.py      # Push notification client
│   │   ├── core/                 # Application core
│   │   │   ├── config.py        # Pydantic Settings — loads .env
│   │   │   ├── database.py      # SQLAlchemy async engine + session
│   │   │   ├── exceptions.py    # AppError class
│   │   │   └── security.py      # Wallet signature verification
│   │   ├── models/               # SQLAlchemy ORM models
│   │   │   ├── user.py
│   │   │   ├── transfer.py
│   │   │   ├── split_rule.py
│   │   │   ├── credit_score.py
│   │   │   └── savings_vault.py
│   │   ├── repositories/         # Database access layer (async)
│   │   │   ├── user.py
│   │   │   ├── transfer.py
│   │   │   ├── split_rule.py
│   │   │   ├── credit_score.py
│   │   │   └── savings_vault.py
│   │   ├── schemas/              # Pydantic request/response schemas
│   │   │   ├── requests.py
│   │   │   └── responses.py
│   │   ├── services/             # Business logic (orchestration)
│   │   │   ├── remittance.py    # Core transfer orchestration
│   │   │   ├── credit_scoring.py # Score calculation from on-chain history
│   │   │   ├── rate_monitor.py  # MYR/SGD→IDR rate tracking
│   │   │   ├── agent_executor.py # x402 agentic payment logic
│   │   │   ├── split_rule.py    # Split rule CRUD + validation
│   │   │   └── savings.py       # Savings vault operations
│   │   └── constants.py          # Transfer statuses, credit tiers, config
│   ├── seeds/                    # Database seeding (demo data)
│   ├── scripts/                  # CLI scripts
│   ├── main.py                   # FastAPI app entry point + lifespan
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/
│   ├── app/                       # Next.js App Router
│   │   ├── page.tsx               # Landing page
│   │   ├── send/page.tsx          # Send money flow
│   │   ├── rules/page.tsx         # Configure split rules
│   │   ├── savings/page.tsx       # Savings vault dashboard
│   │   ├── credit/page.tsx        # Credit score + loan access
│   │   └── history/page.tsx       # Transfer history
│   ├── components/
│   │   ├── ui/                    # shadcn/ui components
│   │   ├── layout/                # App shell, nav, header
│   │   ├── providers/             # Theme, wallet providers
│   │   └── shared/                # Reusable components
│   ├── lib/
│   │   ├── stellar.ts             # Stellar SDK (browser)
│   │   ├── api.ts                 # Backend API client
│   │   ├── format.ts              # Currency/date formatting
│   │   └── utils.ts               # General utilities
│   ├── types/                     # TypeScript type definitions
│   ├── constants/                 # App constants
│   ├── public/
│   │   └── manifest.json          # PWA manifest
│   ├── next.config.ts
│   └── package.json
│
├── docker-compose.yml             # PostgreSQL + Backend + Frontend
├── Makefile                       # make install, make dev, make build
├── README.md
└── ARCHITECTURE.md
```

---

## 🧭 How to Run

### 📦 Prerequisites
- Docker & Docker Compose
- Node.js 18+ (frontend)
- Rust + Soroban CLI (smart contracts)
- Stellar CLI (testnet deployment)

### 🔨 1. Clone Repository

```bash
git clone https://github.com/yebology/kirimpay.git
cd kirimpay
```

### 🔐 2. Configure Environment

```bash
cp backend/.env.example backend/.env
# Fill in: Stellar RPC, Soroban contract IDs, MoneyGram API key, Rate API key
```

### 🚀 3. Start Everything

```bash
make docker-up
```

Starts PostgreSQL (5432), Backend (8000), Frontend (3000).

### ⚓ 4. Deploy Soroban Contracts (Testnet)

```bash
cd contracts
make deploy-testnet
# Outputs contract IDs for split, credit, savings, escrow
```

### 🌐 5. Access App

Open http://localhost:3000 on mobile browser (or desktop with mobile view).

---

## 🔑 Environment Variables

| Variable | Description |
|----------|-------------|
| `STELLAR_RPC_URL` | Stellar RPC endpoint (testnet/mainnet) |
| `STELLAR_NETWORK_PASSPHRASE` | Network passphrase |
| `SPLIT_CONTRACT_ID` | Deployed split contract address |
| `CREDIT_CONTRACT_ID` | Deployed credit registry address |
| `SAVINGS_CONTRACT_ID` | Deployed savings vault address |
| `ESCROW_CONTRACT_ID` | Deployed escrow contract address |
| `MONEYGRAM_API_KEY` | MoneyGram on/off-ramp API (mock in hackathon) |
| `RATE_API_KEY` | Exchange rate data provider (mock in hackathon) |
| `POSTGRES_URL` | PostgreSQL connection string |
| `ALLOWED_ORIGINS` | CORS allowed origins |

---

## 🔥 The Numbers

| Metric | Traditional | KirimPay |
|--------|-------------|----------|
| **Fee per transfer** | $10-15 (5-7%) | < $0.01 |
| **Settlement time** | 1-3 business days | 5 seconds |
| **Availability** | Bank hours only | 24/7/365 |
| **Bank account required** | Yes | No |
| **Auto-split to savings** | ❌ | ✅ Smart contract |
| **Credit building** | ❌ | ✅ On-chain score |
| **Rate optimization** | ❌ Manual | ✅ AI agent |
| **Privacy from employer** | ❌ | ✅ ZK proof |

---

## 🔥 Why KirimPay?

| Problem | KirimPay Solution |
|---------|-------------------|
| TKI lose Rp14-20T/year to fees | Stellar fees < $0.01 per transfer |
| Money arrives in 1-3 days | Settles in 5 seconds |
| No savings discipline | Auto-split to locked savings vault |
| Can't access credit (no bank history) | On-chain credit from remittance consistency |
| Send at bad exchange rates | AI agent picks optimal timing |
| Employer controls salary info | ZK privacy hides amounts |

---

## 🤝 Contributors

🧑 **Yobel Nathaniel Filipus**
- 🐙 Github: [@yebology](https://github.com/yebology)
- 💼 LinkedIn: [View Profile](https://linkedin.com/in/yobelnathanielfilipus)

---

## 📄 License

MIT License
