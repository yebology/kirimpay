# KirimPay — Architecture

## Sub-Architecture Documents

For detailed layer-specific documentation, see:

| Document | Location | Contents |
|----------|----------|----------|
| **Frontend** | [`frontend/FRONTEND_ARCHITECTURE.md`](./frontend/FRONTEND_ARCHITECTURE.md) | Next.js pages, components, API client, patterns |
| **Backend** | [`backend/BACKEND_ARCHITECTURE.md`](./backend/BACKEND_ARCHITECTURE.md) | Clean architecture layers, API endpoints, services |
| **Smart Contracts** | [`contracts/CONTRACT_ARCHITECTURE.md`](./contracts/CONTRACT_ARCHITECTURE.md) | Soroban contracts, state, functions, scoring formula |

---

## System Overview

KirimPay is a three-layer system: **PWA Frontend** → **Backend API** → **Stellar/Soroban On-chain**.

```
┌─────────────────────────────────────────────────────────────────────┐
│                        USER LAYER                                     │
│                                                                       │
│  TKI (Malaysia/Singapore)              Family (Indonesia)             │
│  ┌─────────────────────┐              ┌─────────────────────┐        │
│  │ KirimPay PWA        │              │ KirimPay PWA        │        │
│  │ - Deposit (cash-in) │              │ - Receive notif     │        │
│  │ - Set split rules   │              │ - Withdraw (cash-out)│       │
│  │ - View credit score │              │ - View savings      │        │
│  │ - Enable auto-send  │              │ - Apply micro-loan  │        │
│  └─────────┬───────────┘              └─────────┬───────────┘        │
└────────────┼────────────────────────────────────┼────────────────────┘
             │                                    │
             ▼                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      APPLICATION LAYER                                │
│                                                                       │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │                  KirimPay Backend (FastAPI)                     │  │
│  │                                                                 │  │
│  │  ┌─────────────┐ ┌─────────────┐ ┌──────────────────────────┐ │  │
│  │  │ Remittance  │ │ Credit      │ │ Agentic Payment          │ │  │
│  │  │ Service     │ │ Scoring     │ │ Engine (x402)            │ │  │
│  │  │             │ │ Service     │ │                          │ │  │
│  │  │ - Validate  │ │             │ │ - Monitor rates          │ │  │
│  │  │ - On-ramp   │ │ - Calculate │ │ - Evaluate conditions    │ │  │
│  │  │ - Submit TX │ │ - Check     │ │ - Execute at optimal     │ │  │
│  │  │ - Off-ramp  │ │   eligibility│ │   timing                │ │  │
│  │  └──────┬──────┘ └──────┬──────┘ └────────────┬─────────────┘ │  │
│  │         │               │                      │               │  │
│  │  ┌──────┴───────────────┴──────────────────────┴────────────┐  │  │
│  │  │              On/Off-Ramp Orchestrator                      │  │  │
│  │  │  MoneyGram API | Bank Transfer | QRIS | E-wallet          │  │  │
│  │  └──────────────────────────┬────────────────────────────────┘  │  │
│  └─────────────────────────────┼───────────────────────────────────┘  │
└────────────────────────────────┼─────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      BLOCKCHAIN LAYER (Stellar + Soroban)             │
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │                    Soroban Smart Contracts                        │ │
│  │                                                                   │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌────────────────────────┐ │ │
│  │  │ Split        │  │ Credit       │  │ Savings Vault           │ │ │
│  │  │ Contract     │  │ Registry     │  │                         │ │ │
│  │  │              │  │              │  │ - Deposit               │ │ │
│  │  │ - Define     │  │ - Record TX  │  │ - Time-lock            │ │ │
│  │  │   recipients │  │ - Calc score │  │ - Yield (Blend)        │ │ │
│  │  │ - Set %      │  │ - Check      │  │ - Withdraw (if mature) │ │ │
│  │  │ - Execute    │  │   eligibility│  │                         │ │ │
│  │  │   split      │  │ - Issue loan │  │                         │ │ │
│  │  └──────────────┘  └──────────────┘  └────────────────────────┘ │ │
│  │                                                                   │ │
│  │  ┌──────────────┐  ┌──────────────┐                             │ │
│  │  │ Escrow       │  │ ZK Module    │                             │ │
│  │  │ (Agentic)    │  │ (X-Ray)      │                             │ │
│  │  │              │  │              │                             │ │
│  │  │ - Hold funds │  │ - Encrypt    │                             │ │
│  │  │ - Agent auth │  │   amounts    │                             │ │
│  │  │ - Release on │  │ - Verify     │                             │ │
│  │  │   condition  │  │   without    │                             │ │
│  │  │              │  │   revealing  │                             │ │
│  │  └──────────────┘  └──────────────┘                             │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │                    Stellar Network Assets                         │ │
│  │                                                                   │ │
│  │  kUSDC (mock) ←──Mock DEX Pool──→ kIDRX (mock)                   │ │
│  │  (Production: USDC Circle ←→ IDRX via Soroswap)                  │ │
│  │                                                                   │ │
│  │  Settlement: < 5 seconds | Fee: < $0.01 | Uptime: 24/7/365      │ │
│  └─────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Core Flows

### Flow 1: Basic Remittance (Programmable Split)

```
TKI (Malaysia)                    Stellar Network                    Family (Indonesia)
     │                                  │                                  │
     │ 1. Click "Deposit RM 2,000"      │                                  │
     │    (mock: mints kUSDC)           │                                  │
     │──────────────────────────────────▶│                                  │
     │                                  │                                  │
     │                                  │ 2. Split Contract executes:      │
     │                                  │    - 50% (1000 kUSDC) → Wife     │
     │                                  │    - 30% (600 kUSDC) → Savings   │
     │                                  │    - 20% (400 kUSDC) → Bills     │
     │                                  │─────────────────────────────────▶│
     │                                  │                                  │
     │                                  │ 3. kUSDC → kIDRX (Mock DEX)     │
     │                                  │    Rate: 1 kUSDC = 16,500 kIDRX │
     │                                  │─────────────────────────────────▶│
     │                                  │                                  │
     │                                  │                                  │ 4. Off-ramp (mock):
     │                                  │                                  │    Shows "Rp16,500,000
     │                                  │                                  │    received ✅"
     │                                  │                                  │
     │ 5. Push notification:            │                                  │
     │    "Rp16,500,000 sent ✅"        │                                  │
     │◀─────────────────────────────────│                                  │
```

**Total time: ~30 seconds** (5s Stellar + UI transitions)
**Total fee: < $0.01** (Stellar network fee only)

> **Production note:** In production, step 1 uses MoneyGram/bank API for real MYR→USDC on-ramp, and step 4 uses QRIS/bank for real IDRX→IDR off-ramp.

---

### Flow 2: Credit Score Building

```
                    On-Chain History
                         │
    Month 1: RM 2,000 ───┤
    Month 2: RM 2,000 ───┤
    Month 3: RM 2,100 ───┤──→ Credit Registry Contract
    Month 4: RM 2,000 ───┤         │
    Month 5: RM 1,900 ───┤         │ Calculates:
    Month 6: RM 2,000 ───┘         │ - Frequency: 6/6 = 100%
                                    │ - Consistency: low variance = 95%
                                    │ - Savings ratio: 30% = high
                                    │ - Total volume: RM 12,000
                                    ▼
                              Credit Score: 850/1000
                                    │
                                    │ Eligible for:
                                    │ - Micro-loan up to Rp5,000,000
                                    │ - Interest: 1%/month (vs 5-10% pinjol)
                                    │ - Collateral: future remittance stream
                                    ▼
                              Blend Lending Pool
                              (borrow IDRX against score)
```

**Scoring Formula:**
```
score = (frequency_weight × frequency_score)
      + (consistency_weight × consistency_score)
      + (savings_weight × savings_ratio_score)
      + (volume_weight × volume_score)

Where:
- frequency_score = transfers_made / expected_transfers (0-100)
- consistency_score = 1 - (std_dev / mean_amount) (0-100)
- savings_ratio_score = savings_amount / total_sent × 100 (0-100)
- volume_score = min(total_volume / threshold, 100)
```

---

### Flow 3: Agentic Payment (x402)

```
TKI sets rule:                     Agent (Backend)                  Stellar
"Send RM 2,000, best rate          │                                │
 between 20th-28th"                │                                │
     │                             │                                │
     │ 1. Deposit RM 2,000         │                                │
     │    to Escrow Contract       │                                │
     │─────────────────────────────┼───────────────────────────────▶│
     │                             │                                │
     │                             │ 2. Monitor MYR→IDR rate daily  │
     │                             │    Day 20: 3,580 (below avg)   │
     │                             │    Day 21: 3,590 (below avg)   │
     │                             │    Day 22: 3,650 (ABOVE avg!)  │
     │                             │                                │
     │                             │ 3. Trigger: rate > 7-day avg   │
     │                             │    Agent calls Escrow.release()│
     │                             │────────────────────────────────▶│
     │                             │                                │
     │                             │                                │ 4. Escrow releases
     │                             │                                │    → Split Contract
     │                             │                                │    → Recipients
     │                             │                                │
     │ 5. Notification:            │                                │
     │    "Sent at 3,650 (+1.9%    │                                │
     │     vs avg). Saved Rp140K"  │                                │
     │◀────────────────────────────│                                │
```

**Escrow Contract Logic:**
```rust
// Only agent OR user can trigger release
// Agent can only release to pre-defined split contract
// Deadline: if day 28 reached, auto-release regardless of rate
fn release(env: Env, caller: Address) {
    let config = get_config(&env);
    assert!(caller == config.agent || caller == config.owner);
    assert!(env.ledger().timestamp() <= config.deadline);
    // Transfer to split contract
    transfer_to_split(&env, config.split_contract, config.amount);
}
```

---

### Flow 4: ZK Privacy (X-Ray)

```
Normal transfer (visible):
┌─────────────────────────────────────────┐
│ TX: Budi → Wife                          │
│ Amount: 1,000 USDC  ← everyone can see  │
│ Time: 2026-06-15 14:30                   │
└─────────────────────────────────────────┘

With ZK (X-Ray):
┌─────────────────────────────────────────┐
│ TX: Budi → Wife                          │
│ Amount: [ENCRYPTED]  ← only Budi & Wife │
│ Proof: ✅ Valid (amount > 0, sender has  │
│         sufficient balance)              │
│ Time: 2026-06-15 14:30                   │
└─────────────────────────────────────────┘
```

**Use case:** TKI domestic worker in Malaysia. Employer holds passport and controls salary. If employer sees large transfers, may reduce pay or confiscate phone. ZK ensures transfer is valid but amount is private.

---

## Soroban Contract Design

### 1. Split Contract

```rust
#[contract]
pub struct SplitContract;

#[contractimpl]
impl SplitContract {
    /// Create a new split rule for a user
    pub fn create_rule(
        env: Env,
        owner: Address,
        recipients: Vec<Recipient>,  // [{address, percentage, label}]
    ) -> u64;

    /// Execute split: distributes amount according to rule
    pub fn execute_split(
        env: Env,
        owner: Address,
        rule_id: u64,
        token: Address,      // USDC or IDRX
        amount: i128,
    );

    /// Update split percentages
    pub fn update_rule(
        env: Env,
        owner: Address,
        rule_id: u64,
        recipients: Vec<Recipient>,
    );
}

#[contracttype]
pub struct Recipient {
    pub address: Address,
    pub percentage: u32,    // basis points (5000 = 50%)
    pub label: String,      // "wife", "savings", "bills"
}
```

### 2. Credit Registry

```rust
#[contract]
pub struct CreditRegistry;

#[contractimpl]
impl CreditRegistry {
    /// Record a completed transfer (called by Split Contract)
    pub fn record_transfer(
        env: Env,
        user: Address,
        amount: i128,
        timestamp: u64,
    );

    /// Calculate current credit score
    pub fn get_score(env: Env, user: Address) -> CreditScore;

    /// Check loan eligibility
    pub fn check_eligibility(
        env: Env,
        user: Address,
        loan_amount: i128,
    ) -> bool;
}

#[contracttype]
pub struct CreditScore {
    pub score: u32,              // 0-1000
    pub total_transfers: u32,
    pub consistency_pct: u32,    // 0-100
    pub savings_ratio: u32,     // 0-100
    pub max_loan_amount: i128,
    pub last_updated: u64,
}
```

### 3. Savings Vault

```rust
#[contract]
pub struct SavingsVault;

#[contractimpl]
impl SavingsVault {
    /// Deposit to savings (called by Split Contract)
    pub fn deposit(
        env: Env,
        owner: Address,
        token: Address,
        amount: i128,
    );

    /// Withdraw (only if time-lock expired OR emergency)
    pub fn withdraw(
        env: Env,
        owner: Address,
        amount: i128,
    );

    /// Set savings goal + time-lock
    pub fn set_goal(
        env: Env,
        owner: Address,
        target_amount: i128,
        lock_until: u64,       // unix timestamp
    );

    /// Deposit to Blend for yield (optional)
    pub fn enable_yield(env: Env, owner: Address);
}
```

### 4. Escrow (Agentic)

```rust
#[contract]
pub struct AgenticEscrow;

#[contractimpl]
impl AgenticEscrow {
    /// Deposit funds for agent-managed transfer
    pub fn deposit(
        env: Env,
        owner: Address,
        agent: Address,
        split_contract: Address,
        rule_id: u64,
        token: Address,
        amount: i128,
        deadline: u64,
    );

    /// Agent triggers release (when conditions met)
    pub fn release(env: Env, caller: Address, escrow_id: u64);

    /// Auto-release at deadline (anyone can call after deadline)
    pub fn force_release(env: Env, escrow_id: u64);

    /// Owner cancels and withdraws (before release)
    pub fn cancel(env: Env, owner: Address, escrow_id: u64);
}
```

---

## Backend Clean Architecture

The backend follows **Clean Architecture** with strict layer separation. Same pattern as [killswitch](https://github.com/yebology/killswitch).

```
backend/
├── app/
│   ├── api/                        # API layer (thin controllers)
│   │   ├── deps.py                # FastAPI dependencies (DI, auth, session)
│   │   ├── middleware.py          # CORS + exception handlers
│   │   ├── response.py           # Standardized JSON response envelope
│   │   └── routes/
│   │       ├── __init__.py        # Route aggregator (prefix /api)
│   │       ├── health.py         # GET /api/health
│   │       ├── transfer.py       # POST /api/transfer — initiate remittance
│   │       ├── rules.py          # CRUD split rules
│   │       ├── credit.py         # GET credit score + loan eligibility
│   │       ├── savings.py        # Savings vault operations
│   │       └── agent.py          # Agentic payment config + status
│   │
│   ├── clients/                   # External service clients
│   │   ├── stellar.py            # Stellar SDK client (Horizon + RPC)
│   │   ├── soroban.py            # Soroban contract invocation
│   │   ├── moneygram.py          # MoneyGram API client (mock for hackathon)
│   │   ├── rate_api.py           # Exchange rate data source
│   │   └── telegram.py           # Push notification client
│   │
│   ├── core/                      # Application core
│   │   ├── config.py             # Pydantic Settings — loads .env
│   │   ├── database.py           # SQLAlchemy async engine + session factory
│   │   ├── exceptions.py         # AppError class
│   │   └── security.py           # Wallet signature verification
│   │
│   ├── models/                    # SQLAlchemy ORM models
│   │   ├── user.py               # User: wallet_address, phone, created_at
│   │   ├── transfer.py           # Transfer: from, to, amount, status, tx_hash
│   │   ├── split_rule.py         # SplitRule: owner, recipients[], is_active
│   │   ├── credit_score.py       # CreditScore: score, consistency, savings_ratio
│   │   └── savings_vault.py      # SavingsVault: balance, target, lock_until
│   │
│   ├── repositories/              # Database access layer (async)
│   │   ├── user.py
│   │   ├── transfer.py
│   │   ├── split_rule.py
│   │   ├── credit_score.py
│   │   └── savings_vault.py
│   │
│   ├── schemas/                   # Pydantic request/response schemas
│   │   ├── requests.py           # TransferRequest, CreateRuleRequest, etc.
│   │   └── responses.py          # TransferResponse, CreditScoreResponse, etc.
│   │
│   ├── services/                  # Business logic (orchestration)
│   │   ├── remittance.py         # Core transfer orchestration (validate → on-ramp → split → off-ramp)
│   │   ├── credit_scoring.py     # Score calculation from on-chain history
│   │   ├── rate_monitor.py       # MYR/SGD→IDR rate tracking (background)
│   │   ├── agent_executor.py     # x402 agentic payment logic
│   │   ├── split_rule.py         # Split rule CRUD + validation
│   │   └── savings.py            # Savings vault operations
│   │
│   └── constants.py               # Transfer statuses, credit tiers, rate config
│
├── seeds/                         # Database seeding (demo data)
├── scripts/                       # CLI scripts (rate simulator, etc.)
├── main.py                        # FastAPI app entry point + lifespan
├── requirements.txt
├── Dockerfile
└── .env
```

### Layer Rules (Strict)

| Layer | Responsibility | Can Import From |
|-------|---------------|-----------------|
| **Routes** (api/routes/) | Parse request, call service, return response | Services, Schemas, Deps |
| **Services** (services/) | Business logic, orchestration, domain rules | Repositories, Clients, Schemas, Models |
| **Repositories** (repositories/) | Database CRUD only. Async. No logic. | Models, Core (database) |
| **Clients** (clients/) | External API calls. Isolated, mockable. | Core (config) |
| **Schemas** (schemas/) | Request validation, response serialization | (standalone) |
| **Models** (models/) | Table structure definition only | (standalone) |
| **Core** (core/) | Config, DB engine, security, exceptions | (standalone) |

### Dependency Flow
```
Routes → Services → Repositories → Models
                  → Clients (external APIs)
Schemas used at Routes (validation) and Services (data transfer)
```

### Key Patterns
- **Dependency Injection**: FastAPI `Depends()` for session, auth, services
- **Standardized Response**: `{ success: bool, data: T | null, error: string | null }`
- **Session-per-Request**: Fresh async DB session per request via dependency
- **Background Tasks**: Rate monitor + agentic executor run via lifespan events
- **Constants file**: All status enums, tier definitions, config values in one place

---

## Key Architecture Decisions

### 1. PWA over Native App
- TKI share links via WhatsApp groups — PWA = click and use
- No app store approval needed — deploy instantly
- Storage-constrained phones — no download required
- Same codebase for all devices

### 2. Backend as Orchestrator (not just API proxy)
- On/off-ramp requires server-side API keys (MoneyGram, bank APIs)
- Rate monitoring runs as background job (cron)
- Agentic engine needs persistent state + scheduler
- Credit scoring aggregation is compute-heavy

### 3. Soroban for Core Logic (not just token transfers)
- Split rules are **trustless** — once set, no one can change the execution
- Credit history is **portable** — any Stellar DeFi app can read it
- Savings vault is **self-custodial** — only user can withdraw
- Escrow is **auditable** — agent can only release to pre-defined destination

### 4. Mock Tokens (Hackathon) → Real Assets (Production)

**Hackathon (Testnet):**
- `kUSDC` — mock USDC token, mintable for testing
- `kIDRX` — mock IDR stablecoin, mintable for testing
- Mock DEX pool with hardcoded rate (1 kUSDC = 16,500 kIDRX)
- Mock on-ramp: "Deposit" button mints kUSDC to user wallet
- Mock off-ramp: "Withdraw" burns kIDRX, shows "Rp X received"

**Production (Mainnet):**
- USDC (Circle) — real USD stablecoin
- IDRX — real IDR stablecoin
- Soroswap DEX for USDC↔IDRX conversion
- MoneyGram / bank API for fiat on/off-ramp

**Why USDC as bridge:** No direct MYR→IDR liquidity pair on-chain. USDC is the universal bridge asset on Stellar with deepest liquidity.

### 5. Separation: What's On-Chain vs Off-Chain

| On-Chain (Soroban) | Off-Chain (Backend) |
|-------------------|---------------------|
| Split execution logic | User profiles & preferences |
| Credit score storage | Rate monitoring & caching |
| Savings vault (time-lock) | On/off-ramp API calls |
| Escrow hold & release | Push notifications |
| Transfer history (events) | Agentic scheduling |
| Loan issuance | KYC/AML (via partners) |

**Rule:** If it needs to be trustless or portable → on-chain. If it needs external APIs or speed → off-chain.

---

## Security Considerations

| Risk | Mitigation |
|------|-----------|
| Smart contract bug | Formal verification + extensive testing on testnet |
| Agent steals escrow funds | Agent can ONLY release to pre-defined split contract, never to arbitrary address |
| Credit score manipulation | Score derived from on-chain TX history — cannot be faked |
| On/off-ramp failure | Mock for hackathon; production uses MoneyGram (500K locations) |
| Rate API manipulation | Mock rate for hackathon; production uses multiple sources + Reflector oracle |
| User loses access | Recovery via phone number + backup wallet (social recovery pattern) |

---

## Ecosystem Integration

```
KirimPay integrates with:

┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  MoneyGram  │     │  Soroswap   │     │   Blend     │
│  (on/off    │     │  (DEX swap  │     │  (lending   │
│   ramp)     │     │  USDC↔IDRX) │     │   pool)     │
└──────┬──────┘     └──────┬──────┘     └──────┬──────┘
       │                   │                   │
       └───────────────────┼───────────────────┘
                           │
                    ┌──────┴──────┐
                    │  KirimPay   │
                    │  Contracts  │
                    └──────┬──────┘
                           │
       ┌───────────────────┼───────────────────┐
       │                   │                   │
┌──────┴──────┐     ┌──────┴──────┐     ┌──────┴──────┐
│  Reflector  │     │   X-Ray     │     │    x402     │
│  (oracle    │     │  (ZK privacy│     │  (agentic   │
│   rates)    │     │   layer)    │     │   payments) │
└─────────────┘     └─────────────┘     └─────────────┘
```

This composability is what makes KirimPay a **Stellar-native** product, not just "an app that uses Stellar for transfers."
