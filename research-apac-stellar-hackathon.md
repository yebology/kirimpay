# APAC Stellar Hackathon — Competition Brief

## Quick Facts

- **Prize:** Up to $60,000 USD
- **Organizer:** Rise In + Stellar Development Foundation
- **Region:** Vietnam, Indonesia, Philippines
- **Format:** Online + in-person finale (simultaneous 3 countries)
- **Tech:** Soroban (Rust) + Stellar Network

---

## 3 Tracks

| Track | Build What |
|-------|-----------|
| **Local Finance & Real-World Access** | Remittances, savings, payroll, on/off-ramps, financial inclusion tools |
| **DeFi & Ecosystem Composability** | AMMs, lending, yield, DEX infra, compose existing Stellar protocols |
| **Payment Consumer Applications** | Wallets, merchant payments, P2P transfers, stablecoin payment UX |

---

## Judging Criteria (4 Pilar)

Berdasarkan Stellar Consensus Hackathon 2025 (hackathon Stellar resmi sebelumnya):

| Kriteria | Apa yang dinilai |
|----------|-----------------|
| **Impact** | Apakah solve masalah nyata? Seberapa besar dampaknya? |
| **Technical Implementation** | Kualitas kode, kedalaman integrasi Soroban/Stellar, arsitektur |
| **User Experience** | Mudah dipakai? Mobile-first? Onboarding smooth? |
| **Ecosystem Fit** | Composable dengan protocol Stellar lain? Pakai Stellar primitives? |

**Minimum quality threshold berlaku** — project asal-asalan tidak akan dipertimbangkan.

---

## Submission Requirements

1. Narrative — jelaskan masalah + solusi
2. Working MVP — hosted di GitHub, bisa dijalankan
3. Technical docs — arsitektur + design decisions

---

## Yang Dicari (Priority Areas)

1. Cross-border payments
2. Stablecoin savings/transfers/payroll/merchant payments
3. Soroban DeFi + real-world assets
4. Wallets, identity, on/off-ramp
5. Financial tools untuk remittances & mobile-first markets
6. Yield, lending, AMMs, DEX, ecosystem tooling

---

## Stellar Tech yang Bisa Dipakai

| Tech | Apa Itu | Kenapa Pakai |
|------|---------|--------------|
| **Soroban** | Smart contract platform (Rust) | Wajib — ini inti hackathon |
| **USDC on Stellar** | Stablecoin native | Payments, savings, settlement |
| **X-Ray (ZK)** | Privacy primitives | Cutting edge, bikin impressed |
| **x402** | Agentic payments spec | Terbaru, belum banyak yang pakai |
| **Blend** | Lending protocol | Composability — integrate ini |
| **Soroswap** | AMM/DEX | Swap, liquidity |
| **DeFindex** | Index/yield | Yield aggregation |
| **Freighter** | Browser wallet | Wallet integration |

---

## Track Selection — Mana yang Paling Winnable?

| Track | Kompetisi | Kelebihan | Risiko |
|-------|-----------|-----------|--------|
| **Local Finance** | Medium | Narrative kuat, data lokal jelas, judges ingat ceritanya | Perlu riset user yang dalam |
| **DeFi & Composability** | High | Impress secara teknis | Butuh deep Soroban skill |
| **Payment Consumer** | High | Paling accessible | Banyak pesaing, harus polish UX habis-habisan |

**Pick: Local Finance** — paling cocok untuk konteks Indonesia + narrative paling memorable.

---

## Ide Project (Indonesia Context)

| Ide | Target User | Kenapa Menang |
|----|-------------|---------------|
| Remittance ID↔MY/SG | 9M+ TKI | $10B+ market, fees 5-7%, bisa turun ke <1% |
| Stablecoin payroll gig workers | 33M+ gig workers | Banyak unbanked, butuh instant settlement |
| Micro-lending on-chain credit | 92M unbanked | OJK baru regulate, timing perfect |
| Merchant instant settlement | 64M MSME | Cheaper than QRIS fees |
| Agri commodity tokenization | Petani + buyer | Real-world assets on Stellar |

---

## Tech Stack

| Layer | Pilihan |
|-------|---------|
| Smart Contract | Soroban (Rust) |
| Network | Stellar Testnet → Mainnet |
| Frontend | Next.js + Tailwind (PWA, mobile-first) |
| Wallet | Freighter / custom |
| Stablecoin | USDC on Stellar |
| Backend | Node.js / Python + Stellar SDK |
| Storage | IPFS untuk docs |

---

## Cara Menang

1. **Demo > Perfect Code** — yang penting jalan dan bisa ditunjukkan live
2. **Pakai Soroban dalam** — bukan cuma simple transfer, tapi logic (escrow, lending, multi-sig)
3. **Compose protocol lain** — integrate Blend/Soroswap/DeFindex = bonus ecosystem fit
4. **Data lokal** — tunjukkan angka nyata (remittance fees, unbanked stats, OJK regulation)
5. **Mobile-first** — SEA = mobile dominant, jangan bikin desktop-only
6. **Pakai tech terbaru** — X-Ray (ZK) atau x402 (agentic) = instant differentiation

---

## Sources

- [Rise In — APAC Stellar Hackathon](https://www.risein.com/programs/apac-stellar-hackathon)
- [Bitdigest announcement](https://www.bitdigest.io/posts/rise-in-and-stellar-launch-the-apac-hackathon-for-the-next-generation-of-financial-apps)
- [Stellar Q1 2026 update](https://stellar.org/blog/foundation-news/q1-2026-execution-at-network-scale)
- [Stellar Dev Meeting Notes](https://developers.stellar.org/meetings)
