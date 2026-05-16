# KirimPay — Backend Architecture

## Overview

Python 3.12 + FastAPI backend following **Clean Architecture** pattern. Same structure as [killswitch](https://github.com/yebology/killswitch).

---

## Directory Structure

```
backend/
├── app/
│   ├── api/                        # API layer (thin controllers)
│   │   ├── __init__.py
│   │   ├── deps.py                # FastAPI dependencies (DI, auth, session)
│   │   ├── middleware.py          # CORS + exception handlers
│   │   ├── response.py           # Standardized JSON response envelope
│   │   └── routes/
│   │       ├── __init__.py        # Route aggregator (prefix /api)
│   │       ├── health.py         # GET /api/health
│   │       ├── transfer.py       # POST /api/transfer, GET /api/transfers
│   │       ├── rules.py          # CRUD /api/rules
│   │       ├── credit.py         # GET /api/credit
│   │       ├── savings.py        # CRUD /api/savings
│   │       └── agent.py          # GET/POST /api/agent/*
│   │
│   ├── clients/                   # External service clients (isolated, mockable)
│   │   ├── stellar.py            # Stellar SDK client (Horizon + Soroban RPC)
│   │   ├── soroban.py            # Soroban contract invocation (mock for hackathon)
│   │   └── rate_api.py           # Exchange rate data source (mock)
│   │
│   ├── core/                      # Application core
│   │   ├── config.py             # Pydantic Settings — loads .env
│   │   ├── database.py           # SQLAlchemy async engine + session factory
│   │   ├── exceptions.py         # AppError, NotFoundError, etc.
│   │   └── security.py           # Wallet address verification
│   │
│   ├── models/                    # SQLAlchemy ORM models
│   │   ├── user.py               # User: wallet_address, phone
│   │   ├── transfer.py           # Transfer: from, to, amount, status, tx_hash
│   │   ├── split_rule.py         # SplitRule + SplitRecipient (1:N)
│   │   ├── credit_score.py       # CreditScore: score, consistency, savings_ratio
│   │   └── savings_vault.py      # SavingsVault: balance, target, lock_until
│   │
│   ├── repositories/              # Database access layer (async, one per model)
│   │   ├── user.py               # find_by_wallet, find_or_create
│   │   ├── transfer.py           # create, update_status, find_by_address
│   │   ├── split_rule.py         # find_active_by_owner, create, update_recipients
│   │   ├── credit_score.py       # find_by_owner, upsert
│   │   └── savings_vault.py      # find_by_owner, create, add_deposit, withdraw
│   │
│   ├── schemas/                   # Pydantic request/response schemas
│   │   ├── requests.py           # TransferRequest, CreateSplitRuleRequest, etc.
│   │   └── responses.py          # ApiResponse envelope, typed responses
│   │
│   ├── services/                  # Business logic (orchestration)
│   │   ├── remittance.py         # Core transfer flow: validate → split → record
│   │   ├── credit_scoring.py     # Score calculation from transfer history
│   │   ├── split_rule.py         # Split rule CRUD + validation
│   │   ├── savings.py            # Savings vault operations
│   │   ├── rate_monitor.py       # Exchange rate tracking
│   │   └── agent_executor.py     # x402 agentic payment logic
│   │
│   └── constants.py               # Transfer statuses, credit tiers, config values
│
├── seeds/
│   ├── __main__.py               # python -m seeds
│   └── seed.py                   # Demo data for hackathon presentation
│
├── main.py                        # FastAPI app entry point + lifespan
├── requirements.txt
├── Dockerfile
├── .env.example
└── .gitignore
```

---

## Layer Rules (Strict)

| Layer | Responsibility | Can Import From |
|-------|---------------|-----------------|
| **Routes** (api/routes/) | Parse request, call service, return response | Services, Schemas, Deps |
| **Services** (services/) | Business logic, orchestration, domain rules | Repositories, Clients, Schemas |
| **Repositories** (repositories/) | Database CRUD only. Async. No logic. | Models, Core (database) |
| **Clients** (clients/) | External API calls. Isolated, mockable. | Core (config) |
| **Schemas** (schemas/) | Request validation, response serialization | (standalone) |
| **Models** (models/) | Table structure definition only | (standalone) |
| **Core** (core/) | Config, DB engine, security, exceptions | (standalone) |

### Dependency Flow
```
Routes → Services → Repositories → Models
                  → Clients (external APIs)
```

---

## API Endpoints

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check + version |

### Protected (requires `X-Wallet-Address` header)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/transfer` | Initiate remittance with auto-split |
| GET | `/api/transfers` | List transfer history |
| GET | `/api/rules` | Get active split rule |
| POST | `/api/rules` | Create new split rule |
| PUT | `/api/rules/:id` | Update split rule recipients |
| GET | `/api/credit` | Get credit score (recalculates) |
| GET | `/api/savings` | Get savings vault |
| POST | `/api/savings` | Create savings vault |
| POST | `/api/savings/withdraw` | Withdraw from vault |
| GET | `/api/agent/rate` | Get current exchange rate |
| GET | `/api/agent/rate/history` | Get rate history |
| GET | `/api/agent/evaluate` | Check if rate is above average |
| POST | `/api/agent/execute` | Trigger agentic payment |

---

## Key Patterns

- **Dependency Injection**: FastAPI `Depends()` for session and wallet auth
- **Standardized Response**: `{ success: bool, data: T | null, error: string | null }`
- **Session-per-Request**: Fresh async DB session per request
- **Wallet Auth**: `X-Wallet-Address` header validated as Stellar public key
- **Mock Clients**: All blockchain interactions are mocked for hackathon, real in production

---

## Tech Stack

| Component | Technology | Why |
|-----------|-----------|-----|
| Framework | FastAPI | Async-first, auto-docs, fast development |
| ORM | SQLAlchemy (async) | Mature, async support, flexible |
| Database | PostgreSQL | Reliable, JSON support |
| Validation | Pydantic | Type-safe request/response |
| Stellar SDK | stellar-sdk (Python) | Official Stellar Python SDK |
| HTTP Client | httpx | Async HTTP for external APIs |
