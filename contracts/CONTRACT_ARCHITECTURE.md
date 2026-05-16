# KirimPay — Smart Contract Architecture

## Overview

Soroban smart contracts (Rust) deployed on Stellar testnet. Four contracts handle the core on-chain logic: programmable splits, credit scoring, savings vault, and agentic escrow.

---

## Directory Structure

```
contracts/
├── Cargo.toml                     # Workspace config (all 4 contracts)
│
├── split-contract/                # Programmable auto-split logic
│   ├── Cargo.toml
│   └── src/
│       ├── lib.rs                 # Contract: create_rule, execute_split, get_rule, deactivate_rule
│       └── test.rs                # Unit tests
│
├── credit-registry/               # On-chain credit score storage
│   ├── Cargo.toml
│   └── src/
│       ├── lib.rs                 # Contract: record_transfer, get_score, check_eligibility
│       └── test.rs                # Unit tests
│
├── savings-vault/                 # Time-locked savings with yield
│   ├── Cargo.toml
│   └── src/
│       ├── lib.rs                 # Contract: set_goal, deposit, withdraw, enable_yield
│       └── test.rs                # Unit tests
│
└── escrow/                        # Agentic payment escrow (x402)
    ├── Cargo.toml
    └── src/
        ├── lib.rs                 # Contract: deposit, release, force_release, cancel
        └── test.rs                # Unit tests
```

---

## Contract Specifications

### 1. Split Contract

**Purpose:** Trustlessly distribute incoming funds to multiple recipients based on pre-defined percentages.

| Function | Description | Auth |
|----------|-------------|------|
| `create_rule(owner, recipients)` | Create/update split rule | Owner |
| `execute_split(owner, token, amount)` | Distribute funds per rule | Owner |
| `get_rule(owner)` | Read split rule config | Public |
| `deactivate_rule(owner)` | Disable split rule | Owner |

**State (Persistent Storage):**
- `Rule(Address)` → `SplitRule { owner, recipients[], is_active }`

**Validation:**
- Percentages must sum to 10000 (basis points = 100%)
- Amount must be positive
- Rule must be active for execution

---

### 2. Credit Registry

**Purpose:** Build on-chain credit score from transfer history. Score is portable across Stellar DeFi.

| Function | Description | Auth |
|----------|-------------|------|
| `record_transfer(user, amount, timestamp)` | Record completed transfer | User |
| `get_score(user)` | Get current credit score | Public |
| `check_eligibility(user, loan_amount)` | Check loan eligibility | Public |

**State (Persistent Storage):**
- `History(Address)` → `Vec<TransferRecord>` (max 12 records)
- `Score(Address)` → `CreditScore { score, total_transfers, consistency_pct, ... }`

**Scoring Formula:**
```
score = (frequency_weight × frequency_score
       + consistency_weight × consistency_score
       + savings_weight × savings_ratio
       + volume_weight × volume_score) / 10

Weights: frequency=3000, consistency=3000, savings=2500, volume=1500
Scale: 0-1000
```

**Loan Tiers:**
| Score | Max Loan |
|-------|----------|
| 850+ | 5,000,000 kIDRX |
| 700-849 | 3,500,000 kIDRX |
| 600-699 | 2,000,000 kIDRX |
| <600 | Not eligible |

---

### 3. Savings Vault

**Purpose:** Self-custodial time-locked savings with optional yield via Blend Protocol.

| Function | Description | Auth |
|----------|-------------|------|
| `set_goal(owner, token, target, lock_until)` | Create vault with goal | Owner |
| `deposit(owner, amount)` | Add funds to vault | Owner |
| `withdraw(owner, amount)` | Withdraw (only if unlocked) | Owner |
| `enable_yield(owner)` | Enable Blend Protocol yield | Owner |
| `get_vault(owner)` | Read vault info | Public |

**State (Persistent Storage):**
- `Vault(Address)` → `VaultConfig { owner, token, balance, target, lock_until, yield_enabled }`

**Security:**
- Withdrawal blocked until `lock_until` timestamp passes
- Only owner can deposit/withdraw
- Yield is opt-in (deposits to Blend lending pool)

---

### 4. Agentic Escrow (x402)

**Purpose:** Hold funds in escrow for AI agent to release at optimal exchange rate timing.

| Function | Description | Auth |
|----------|-------------|------|
| `deposit(owner, agent, split_contract, token, amount, deadline)` | Create escrow | Owner |
| `release(caller, escrow_id)` | Agent releases to split contract | Agent or Owner |
| `force_release(escrow_id)` | Auto-release after deadline | Anyone (after deadline) |
| `cancel(owner, escrow_id)` | Cancel and return funds | Owner |
| `get_escrow(escrow_id)` | Read escrow info | Public |

**State (Persistent Storage):**
- `Escrow(u64)` → `EscrowConfig { owner, agent, split_contract, token, amount, deadline, released, cancelled }`
- `NextId` → `u64` (auto-increment counter)

**Security:**
- Agent can ONLY release to pre-defined `split_contract` — never to arbitrary address
- After deadline, anyone can trigger `force_release` (funds go to split contract)
- Owner can cancel anytime before release
- Double-release/cancel prevented by boolean flags

---

## Key Design Decisions

### Why Basis Points (10000 = 100%)
- Avoids floating point on-chain
- Allows precise splits like 33.33% (3333 basis points)
- Standard in DeFi protocols

### Why Persistent Storage
- Data must survive contract upgrades
- Credit history is long-lived (months of data)
- Vault locks can be years in the future

### Why Separate Contracts (not one monolith)
- Single Responsibility: each contract does one thing well
- Composability: other Stellar apps can read credit scores directly
- Upgradability: can upgrade one contract without affecting others
- Gas efficiency: smaller contracts = cheaper deployment

### Mock Tokens (Hackathon)
- `kUSDC` — mock USDC, mintable for testing
- `kIDRX` — mock IDR stablecoin, mintable for testing
- Mock DEX pool with hardcoded rate (1 kUSDC = 16,500 kIDRX)
- Production: real USDC + IDRX via Soroswap DEX

---

## Build & Deploy

```bash
# Build all contracts
cd contracts
cargo build --target wasm32-unknown-unknown --release

# Run tests
cargo test

# Deploy to testnet (requires Stellar CLI)
stellar contract deploy --wasm target/wasm32-unknown-unknown/release/split_contract.wasm --network testnet
stellar contract deploy --wasm target/wasm32-unknown-unknown/release/credit_registry.wasm --network testnet
stellar contract deploy --wasm target/wasm32-unknown-unknown/release/savings_vault.wasm --network testnet
stellar contract deploy --wasm target/wasm32-unknown-unknown/release/escrow.wasm --network testnet
```
