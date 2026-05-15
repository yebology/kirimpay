# CBL Ideation — APAC Stellar Hackathon

## Phase 1: ENGAGE (Problem Framing)

### Big Idea

**"Financial dignity for Southeast Asia's invisible workforce"**

Jutaan pekerja di Asia Tenggara — TKI, gig workers, freelancers — menggerakkan ekonomi digital tapi tidak punya akses ke sistem keuangan yang adil. Mereka membayar fees terlalu tinggi, tidak punya credit history, dan tidak dilindungi secara finansial.

---

### Essential Questions

1. Kenapa 74% populasi Indonesia masih unbanked/underbanked di era digital?
2. Kenapa TKI yang mengirim Rp288 triliun/tahun masih kehilangan 5-7% ke fees remittance?
3. Kenapa 4 juta+ gig workers (ojol, kurir) yang punya data transaksi tinggi tetap tidak bisa akses kredit formal?
4. Bagaimana stablecoin + smart contracts bisa menghilangkan middlemen yang mengambil value dari pekerja?
5. Kenapa solusi yang ada (GoPay, DANA, OVO) belum solve masalah cross-border dan credit access?

---

### Challenge Statement

> **"Build a Stellar-powered financial platform that gives Indonesia's migrant workers and gig workers instant, low-cost access to cross-border payments, savings, and credit — without needing a bank account."**

---

## Step 2: Problem Discovery (Guiding Research)

### Problem 1: Remittance Fees Terlalu Tinggi

| Data Point | Source |
|-----------|--------|
| Remitansi TKI 2025: **Rp288 triliun** (naik 14% dari 2024) | Bank Indonesia via Migrant Times |
| Target penempatan TKI 2026: **500,000 pekerja** | ANTARA News |
| Average remittance fee corridor ID↔MY/SG: **5-7%** | World Bank Remittance Prices |
| Stellar transaction fee: **<$0.01** | Stellar Network |
| Potensi savings jika pakai Stellar: **Rp14-20 triliun/tahun** | Calculated |

**Who's affected:** 9M+ TKI di luar negeri (Malaysia, Singapore, Saudi, Japan, Korea) + keluarga mereka di Indonesia

**Pain points:**
- Fees tinggi (5-7% per transaksi)
- Settlement lambat (1-3 hari kerja)
- Butuh rekening bank (banyak TKI tidak punya)
- Jam operasional terbatas
- Kurs tidak transparan (hidden markup)

---

### Problem 2: Gig Workers Tanpa Akses Kredit

| Data Point | Source |
|-----------|--------|
| Gig workers di Indonesia: **4 juta+** (ojol saja) | Lowy Institute |
| 54% menjadikan platform work sebagai income utama | Lowy Institute |
| 74% populasi Indonesia unbanked/underbanked | Research and Markets |
| 80% populasi unbanked/underbanked (versi GoTo) | Brineweb/GoTo data |
| Embedded finance market Indonesia: **$12.03B by 2030** | Globe Newswire |
| Komisi platform dipotong dari 20% → 8% (Perpres 27/2026) | Presidential Regulation |

**Who's affected:** 4M+ ojol drivers + jutaan kurir, freelancers, MSME owners

**Pain points:**
- Classified sebagai "mitra" bukan karyawan → no credit history formal
- Tidak bisa akses KTA/kredit bank (no payslip, no collateral)
- Income volatile (harian, tidak tetap)
- Tidak punya savings mechanism yang accessible
- Dengan komisi dipotong ke 8%, platform margin menyempit → less investment in driver welfare

---

### Problem 3: Cross-Border Payment untuk MSME

| Data Point | Source |
|-----------|--------|
| Indonesia digital economy: **$130B** (2025) | Lowy Institute |
| QRIS sudah cross-border (Thailand, Malaysia) | Bank Indonesia |
| 64M+ MSME di Indonesia | Government data |
| BI-FAST: 1.22B transfers, IDR 3,024T in Q3-2025 | Mordor Intelligence |

**Who's affected:** Seller Shopee/Tokopedia yang jual cross-border, supplier MSME

**Pain points:**
- Settlement T+3 sampai T+7 untuk cross-border
- Fees 2-4% per transaksi
- Currency conversion markup
- Reconciliation manual

---

## Step 3: Existing Solutions & Gap Analysis

### Current Solutions

| Solution | Type | Strength | Gap |
|----------|------|----------|-----|
| **Wise/Remitly** | Remittance | Low fees (1-2%) | Butuh bank account, KYC berat, tidak serve rural |
| **GoPay/DANA/OVO** | E-wallet | Massive user base (140M+) | Tidak cross-border, tidak ada credit scoring on-chain |
| **BI-FAST** | Real-time payment | Instant, IDR 2,500 flat fee | Domestic only, butuh bank account |
| **QRIS** | QR payment | 40M merchants | Cross-border limited (hanya MY/TH), no programmability |
| **Flip** | Transfer | Low fee domestic | Tidak cross-border, tidak ada savings/credit |
| **Western Union** | Remittance | Wide agent network | Fees 5-7%, slow, outdated UX |

### Gap yang Belum Terisi

1. **No on-chain credit scoring** untuk gig workers berdasarkan transaction history
2. **No stablecoin savings** yang accessible tanpa bank account
3. **No programmable remittance** (auto-split ke savings, bills, family)
4. **No cross-border instant settlement** yang murah untuk individuals
5. **No composable financial identity** yang portable across platforms

---

## Phase 2: INVESTIGATE (Ideation)

### 5 Project Ideas

#### Idea 1: "KirimPay" — Smart Remittance for TKI
Stablecoin-powered remittance app yang auto-split kiriman ke savings, bills, dan family wallet. Pakai Soroban smart contract untuk programmable money flows.

#### Idea 2: "GigScore" — On-Chain Credit for Gig Workers  
Credit scoring protocol yang aggregate data dari Gojek/Grab/Shopee earnings (via API atau manual upload) ke on-chain reputation, enabling micro-loans via Stellar DeFi.

#### Idea 3: "TabunganKu" — Stablecoin Micro-Savings
USDC savings app untuk unbanked — deposit via agent/QRIS, earn yield from Stellar DeFi (Blend), withdraw ke cash kapan saja.

#### Idea 4: "PayBridge" — MSME Cross-Border Settlement
Instant settlement layer untuk MSME sellers yang jual cross-border — invoice in local currency, settle in USDC on Stellar, auto-convert ke IDR.

#### Idea 5: "WageStream" — Real-Time Payroll on Stellar
Earned wage access untuk gig workers — setiap selesai order, sebagian gaji langsung masuk ke Stellar wallet (stablecoin), bisa dipakai atau di-save.

---

### Scoring Matrix

Kriteria berdasarkan judging: Impact, Technical Implementation, UX, Ecosystem Fit

| Idea | Impact (30) | Technical (25) | UX (25) | Ecosystem Fit (20) | **Total (100)** |
|------|-------------|----------------|---------|-------------------|-----------------|
| **KirimPay** (Remittance) | 28 | 22 | 23 | 18 | **91** |
| **GigScore** (Credit) | 26 | 24 | 18 | 20 | **88** |
| **TabunganKu** (Savings) | 25 | 20 | 24 | 18 | **87** |
| **PayBridge** (MSME) | 22 | 23 | 20 | 19 | **84** |
| **WageStream** (Payroll) | 24 | 21 | 22 | 16 | **83** |

### Scoring Rationale

**KirimPay wins because:**
- **Impact (28/30):** Rp288T market, 9M+ TKI, fees bisa turun dari 5-7% ke <1% = savings Rp14-20T/tahun secara nasional. Data sangat kuat.
- **Technical (22/25):** Soroban smart contract untuk programmable splits, USDC settlement, on/off-ramp integration. Achievable tapi impressive.
- **UX (23/25):** Mobile-first, bisa demo flow kirim uang dalam 2 menit. Judges langsung paham value-nya.
- **Ecosystem Fit (18/20):** Pakai USDC on Stellar, bisa integrate Blend untuk yield on idle funds, Soroswap untuk currency conversion.

**GigScore runner-up because:**
- Technically paling impressive (on-chain credit scoring = novel)
- Tapi UX lebih complex untuk demo (butuh explain credit scoring logic)
- Data dependency (butuh Gojek/Grab API atau manual upload = friction)

---

## Recommendation

### Primary: KirimPay (Track 1 — Local Finance & Real-World Access)

**One-liner:** "Send money home in seconds, not days — for less than a cent."

**Why this wins:**
1. Data paling kuat (Rp288T, 9M TKI, 14% growth)
2. Demo paling clear (kirim uang → sampai instant → auto-split)
3. Timing perfect (500K new TKI placements 2026, OJK regulation)
4. Narrative memorable (TKI = pahlawan devisa, tapi bayar fees paling mahal)
5. Soroban usage natural (programmable splits, escrow, auto-savings)

### Stretch: Combine KirimPay + GigScore elements
- Remittance as entry point
- Build credit history dari remittance consistency
- Unlock micro-loans setelah 3 bulan consistent remittance

---

## Next Steps

- [ ] Validate: Apakah on/off-ramp USDC↔IDR feasible di Indonesia? (check Stellar anchors)
- [ ] Design: Arsitektur smart contract (Soroban) untuk programmable remittance
- [ ] Define: MVP scope — apa yang HARUS jalan untuk demo?
- [ ] Build: Setup Soroban dev environment
