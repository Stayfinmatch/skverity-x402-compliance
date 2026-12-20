# SKVerity & SK Data Labs — 9-Chain Payment Firewall, Global IBAN KYB & 46 Official B2B Lead Registries MCP

[![Turnkey B2B CSV Packs](https://img.shields.io/badge/B2B_CSV_Packs-FMCSA_Brokers_%26_SEC_Form_D_($49)-0284c7?style=for-the-badge)](https://api.skdatalabs.com/packs)
[![Agent Super-Funnel](https://img.shields.io/badge/Agent_Funnel-x402_%2B_2s_OnChain_Keys-10b981?style=for-the-badge)](https://api.skdatalabs.com/.well-known/agent-funnel.json)
[![ERC-8004 Verified](https://img.shields.io/badge/Base_ERC--8004-%231234430_SKVerity-8b5cf6?style=for-the-badge)](https://8004scan.io/agents/base/1234430)

Deterministic pre-payment compliance (**9-chain USDT/USDC Freeze Guard, ISO-13616 IBAN MOD-97, EU VIES VAT, GLEIF Level-2, US Treasury OFAC SDN**) and verified decision-maker leads across **46 official government & enterprise partner registries** — built for both human teams and auto-paying code agents.

## Connect Focused Remote MCP in 10 Seconds (Claude, ChatGPT, Cursor, VS Code)

```bash
# 1. Pure B2B Lead Registries & Turnkey CSV Packs (FMCSA Freight Brokers, SEC Form D Startups, GovCon, NPI, AWS/MSFT):
claude mcp add --transport http skdatalabs-b2b https://api.skdatalabs.com/mcp/b2b

# 2. Pure CFO & Crypto Payment Firewall (9-Chain USDT/USDC Freeze, Supplier IBAN/VIES/OFAC, Stablecoin Reconcile):
claude mcp add --transport http skverity-kyb https://api.skdatalabs.com/mcp/kyb

# 3. Combined B2B + KYB Hub (Backward-Compatible Official MCP Registry Endpoint):
claude mcp add --transport http skdatalabs-hub https://api.skdatalabs.com/mcp
```

## Turnkey B2B Dataset CSV Packs (Direct CSV / Clay / API — Zero `APIFY_TOKEN` Needed)

- **Pack #1 — US FMCSA Licensed Freight Brokers & Insured Trucking Fleets (`4.54M` Registry + Daily New MC Authorities):** Verified `$75,000` broker bonds, `$750K–$5M` BIPD liability coverage, fleet truck counts, officer names & direct MCS-150 emails -> **[Live Preview & 1-Click CSV Download ($49)](https://api.skdatalabs.com/packs)** (`GET /v1/datasets/fmcsa-brokers?sample=1`)
- **Pack #2 — US Newly Funded Startups & Funds (`SEC EDGAR Form D` Daily Feed):** Fresh `$500K–$100M+` US venture raises enriched with corporate domains, CEO/Founder names & verified decision-maker emails -> **[Live Preview & 1-Click CSV Download ($49)](https://api.skdatalabs.com/packs)** (`GET /v1/datasets/sec-form-d?sample=1`)

<!-- AVALANCHE_MAINNET_START -->
## Avalanche C-Chain Mainnet (`eip155:43114`) — Pre-Settlement Preflight & Attestations

- **Live Zero-Key Avalanche C-Chain RPC Preflight**: [`https://api.skdatalabs.com/v1/avalanche/preflight?wallet=0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A`](https://api.skdatalabs.com/v1/avalanche/preflight?wallet=0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A)
- **Inspected Avalanche Contracts**: Circle Native `USDC` (`0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E`), Tether Native `USDt` (`0x9702230A8Ea53601f5cD2dc00fDBc13d4dF4A8c7`), Circle `EURC` (`0xC891EB4cbdEFf6e073e859e987815Ed1505c2ACD`), plus deprecated `.e` bridge trap detection (`USDC.e` / `USDT.e`).
- **Solidity Receipt Registry & TypeScript SDK**: [`contracts/PreflightAttestationRegistry.sol`](contracts/PreflightAttestationRegistry.sol) · [`sdk/avalanche-preflight.ts`](sdk/avalanche-preflight.ts)
- **Verified Snowtrace Contract (`PreflightAttestationRegistry`)**: [`0xac0670beb9af80e6c4adc0e8e64a9934ce67fc61`](https://snowtrace.io/address/0xac0670beb9af80e6c4adc0e8e64a9934ce67fc61)
- **Deployment Transaction**: [`0x572c6973c0a99d3291614b5ef857ca3bd8712e2621dce9fae36776d7a45b37d0`](https://snowtrace.io/tx/0x572c6973c0a99d3291614b5ef857ca3bd8712e2621dce9fae36776d7a45b37d0)
- **Circle Native USDC (Avalanche) Attestation Tx**: [`0x053e708d6acd98960ee33c58508d500c40d0b894ba0dced73b5d9cf31d56d3b7`](https://snowtrace.io/tx/0x053e708d6acd98960ee33c58508d500c40d0b894ba0dced73b5d9cf31d56d3b7)
- **Tether Native USDt (Avalanche) Attestation Tx**: [`0x7d3cdd375536ba214a64a03d5f3cb8d85c9e041f8300effa88503fd59821d8fb`](https://snowtrace.io/tx/0x7d3cdd375536ba214a64a03d5f3cb8d85c9e041f8300effa88503fd59821d8fb)
<!-- AVALANCHE_MAINNET_END -->

<!-- STARKNET_MAINNET_START -->
## Starknet Mainnet (`SN_MAIN`) — Account Abstraction, Native USDC & Cairo 2 Preflight PoC

- **Live Zero-Key Starknet Mainnet RPC Preflight**: [`https://api.skdatalabs.com/v1/starknet/preflight?account=0x04718f5a0fc34cc1af16a1cdee98ffb20c31f5cd61d6ab07201858f4287c938d`](https://api.skdatalabs.com/v1/starknet/preflight?account=0x04718f5a0fc34cc1af16a1cdee98ffb20c31f5cd61d6ab07201858f4287c938d)
- **Inspected Starknet Mainnet Contracts**: Circle Native `USDC` (`0x033068f6539f8e6e6b131e6b2b814e6c34a5224bc66947c47dab9dfee93b35fb`), legacy StarkGate Bridged `USDC.e` exposure detector (`0x053c91253bc9682c04929ca02ed00b3e423f6710d2ee7e0d5ebb06f3ecf368a8`), native `STRK` gas balance (`0x04718f5a0fc34cc1af16a1cdee98ffb20c31f5cd61d6ab07201858f4287c938d`), and SNIP-6 smart-account deployment class hash (`starknet_getClassHashAt`) + 26,325+ US Treasury OFAC SDN screening.
- **Cairo 2 Contract & TypeScript Agent SDK**: [`cairo/Scarb.toml`](cairo/Scarb.toml) · [`cairo/src/lib.cairo`](cairo/src/lib.cairo) · [`sdk/starknet-preflight.ts`](sdk/starknet-preflight.ts)
<!-- STARKNET_MAINNET_END -->

<!-- APTOS_MAINNET_START -->
## Aptos Mainnet (`chain_id = 1`) — Fungible Asset (`USDC` / `USDt`) & Move 2 Preflight PoC

- **Live Zero-Key Aptos Mainnet Preflight**: [`https://api.skdatalabs.com/v1/aptos/preflight?account=0x0000000000000000000000000000000000000000000000000000000000000001`](https://api.skdatalabs.com/v1/aptos/preflight?account=0x0000000000000000000000000000000000000000000000000000000000000001)
- **Inspected Aptos Fungible Assets**: Circle Native `USDC` (`0xbae207659db88bea0cbead6da0ed00aac12edcdda169e591cd41c94180b46f3b`) and Tether Native `USDt` (`0x357b0b74bc833e95a115ad22604854d6b0fca151cecd94111770e5d6ffc9dc2b`) via `0x1::primary_fungible_store::is_frozen`, unified `APT`/`USDC`/`USDt` balances, and 26,325+ US Treasury OFAC SDN screening.
- **Move 2 Contract & TypeScript Agent SDK**: [`move/Move.toml`](move/Move.toml) · [`move/sources/preflight_registry.move`](move/sources/preflight_registry.move) · [`sdk/aptos-preflight.ts`](sdk/aptos-preflight.ts)
<!-- APTOS_MAINNET_END -->

## Unified Pricing & Autonomous Agent Super-Funnel (Single Source of Truth)

| Plan / Rail | Price | Included Quotas & Deliverables | Human Card or Autonomous Agent Action |
| :--- | :---: | :--- | :--- |
| **Free Sample** | **$0** | Dynamic `?sample=1` schema previews + **3 monthly MCP previews** (contacts masked) + **25 sandbox calls** | [Get Free Sandbox Key](https://api.skdatalabs.com/clay) |
| **x402 Auto-Pay (Bots)** | **$0.01–$0.25** | Zero-signup per-call **Base & Solana USDC** settlement on Call #1 (`HTTP 402` -> `@x402/fetch`, `$0` on 4xx/5xx) | [`/.well-known/agent-funnel.json`](https://api.skdatalabs.com/.well-known/agent-funnel.json) |
| **Starter API** | **$29/mo** | **500 full unmasked calls/mo** across all KYB, IBAN, 9-chain USDT Freeze & B2B endpoints + 25 D1 watched vendors | [Unlock Starter ($29)](https://whop.com/sk-data-labs/supplier-iban-invoice-firewall) |
| **Turnkey B2B CSV Pack** | **$49/mo**<br>*(or $79 1-time)* | **Full Unmasked CSV Exports** (*US FMCSA Freight Brokers* & *SEC Form D Funded Startups*) + **2,500 B2B batches/mo** + Clay Webhook | [Unlock CSV Vault ($49)](https://whop.com/checkout/plan_Ke9MbJdfGpeUo) · [1-Time Kit ($79)](https://whop.com/checkout/plan_xnkYt9ZgHUTUA) |
| **Growth All-in-One** | **$99/mo** | **2,500 full KYB + B2B API calls/mo** + **BOTH Weekly FMCSA & SEC Form D CSV Drops** + 200 D1 watched vendors | [Upgrade Growth ($99)](https://api.skdatalabs.com/packs#checkout) |
| **Scale / Fleet** | **$299/mo** | **10,000 API calls/mo** + 2,000 D1 monitors + priority SLA | [Scale & 2-Sec Web3 Unlock](https://api.skdatalabs.com/packs#checkout) |

> **2-Second Autonomous On-Chain Provisioning (Humans & Code Agents):** Transfer `$29`, `$49`, `$99`, or `$299` USDC/USDT on **Base / Ethereum / BNB / Arbitrum** (`0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A`) or **TRON TRC-20** (`TZ2ueDzhLTuYEBceS9QpSYTXJicFMBWh4P`) and call `POST https://api.skdatalabs.com/v1/billing/verify-tx` `{ "txHash": "0x...", "planId": "b2b_triggers_vault" }` (or paste at **[api.skdatalabs.com/packs](https://api.skdatalabs.com/packs)**) for an instant `skv_live_...` key.


## Running 10,000–500,000+ Row Custom Enterprise Crawls on Apify? (46 Official Actors)

For instant self-serve CSV packs (`$49`), Clay enrichment (`$29–$99/mo`), or headless `x402` agent calls, use **[api.skdatalabs.com/packs](https://api.skdatalabs.com/packs)** directly with **zero Apify account required**.
If your team already holds an **Apify Enterprise / Team balance** and needs custom 50,000+ row crawls, all **46 official SK Data Labs extractors** are live at **[apify.com/skdatalabs](https://apify.com/skdatalabs)**:

- **US Buying Triggers & Logistics:** [US FMCSA Trucking Fleets & Freight Brokers (`4.54M` · MC + `$75K` Bond + BIPD + Direct Emails)](https://apify.com/skdatalabs/us-fmcsa-trucking-fleets-freight-brokers-emails-scraper) · [US Newly Funded Startups (`SEC Form D` & Founder Emails)](https://apify.com/skdatalabs/us-newly-funded-startups-sec-form-d-emails-scraper) · [US Federal Contract Winners (`USAspending` GovCon)](https://apify.com/skdatalabs/us-federal-contract-award-winners-govcon-emails-scraper) · [US Commercial Building Permits (`$100K+`)](https://apify.com/skdatalabs) · [US SEC RIAs & Family Offices (`40k+`)](https://apify.com/skdatalabs/us-sec-investment-advisers-ria-scraper)
- **Global Cloud, AI & Cybersecurity Partner Ecosystems:** [Microsoft Solutions Partners (`374k+`)](https://apify.com/skdatalabs/microsoft-cloud-ai-cybersecurity-partners-emails-scraper) · [AWS Partner Network](https://apify.com/skdatalabs/aws-partner-network-cloud-ai-security-partners-emails-scraper) · [SAP PartnerEdge](https://apify.com/skdatalabs/sap-partneredge-cloud-erp-ai-partners-emails-scraper) · [Cisco / Fortinet / Check Point / Red Hat / IBM / FedRAMP](https://apify.com/skdatalabs)
- **Healthcare, Legal, Tax & Regulated Professions (US, UK, EU, CA, AU):** [US Healthcare CMS NPI (`7M+` Clinics & Doctors)](https://apify.com/skdatalabs/us-healthcare-clinics-doctors-npi-oig-emails-scraper) · [FDA 510(k) MedTech](https://apify.com/skdatalabs) · [Germany Doctors (`530k+`) & WPK Auditors (`21k+`)](https://apify.com/skdatalabs/germany-doctors-dentists-specialists-scraper-530k) · [UK SRA Law Firms (`200k+`) & GPhC Pharmacies (`100k+`)](https://apify.com/skdatalabs/uk-pharmacies-pharmacists-scraper-gphc-register-100k) · [France RGE Installers (`60k+`) & OEC Accountants (`31k+`)](https://apify.com/skdatalabs/france-rge-installers-scraper-solar-heat-pumps-renovation) · [CH / AT / ES / IT / NL / IE / CA / AU Official Registers](https://apify.com/skdatalabs)
- **Batch FinTech KYB & Stablecoin Wire-Preflight Actors:** [Supplier Invoice IBAN, EU VIES VAT & OFAC KYB](https://apify.com/skdatalabs/supplier-invoice-iban-vendor-kyb) · [9-Chain TRON/EVM USDT Freeze Guard](https://apify.com/skdatalabs/skverity-payment-firewall-kyb-b2b-mcp)

