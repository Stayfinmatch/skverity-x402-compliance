# SKVerity v3.5.1 — Multi-Chain `x402 v2` Compliance, TRON/EVM Wire-Preflight & 46-Registry B2B API


<!-- SKDL_EXEC_README_START -->
## ⚡ Zero-Key Safe Execution Router, Verified Polymarket Builder & Pump.fun Anti-Rug ($0 API Fee)

- **Connect 45-Tool Remote Streamable-HTTP MCP (Zero Install):** `claude mcp add --transport http skdatalabs https://api.skdatalabs.com/mcp`
- **Multi-Chain Safe Swap & Cross-Chain Bridge (`0.20%` EVM / `0.25%` Cross-Chain & Solana vs `1.0%` Telegram Bots):**
  `GET https://api.skdatalabs.com/v1/execute/safe-swap?originChain=base&tokenIn=ETH&tokenOut=USDC&amount=10000000000000000&user=0xYourWallet`
- **Official Verified Polymarket Builder (`SKArbitra` · `10,000` Gasless Relayer Txs/Day + Polygon Cross-Chain Deposit):**
  `GET https://api.skdatalabs.com/v1/polymarket/build-order?query=bitcoin&side=BUY&size=50&fundFromChain=base&user=0xYourWallet`
- **Solana / Pump.fun `Token-2022` Anti-Rug Firewall + Unsigned Tx (`-11%` Pump.fun Platform Fee via Code `Skdatalabs` -> [https://pump.fun/u/Skdatalabs](https://pump.fun/u/Skdatalabs)):**
  `GET https://api.skdatalabs.com/v1/pumpfun/safe-trade?mint=<SOLANA_MINT>&publicKey=<YOUR_SOL_WALLET>&amount=0.1`
<!-- SKDL_EXEC_README_END -->

**Base Mainnet ERC-8004 Verified Agent `#1234430`** · **20 Live `x402 v2` Endpoints** · **35-Tool Remote MCP** · **Clay 1-Click Hub**

- **Production API & x402 Gateway:** `https://api.skdatalabs.com`
- **Complete Interactive 20-Endpoint Docs:** [https://api.skdatalabs.com/docs](https://api.skdatalabs.com/docs)
- **Clay HTTP API & Inbound Webhook Hub (25 Free Calls/mo):** [https://skdatalabs.com/clay](https://skdatalabs.com/clay)
- **OpenAPI 3.1 Specification (`x402scan` 0-Warning Certified):** [https://api.skdatalabs.com/openapi.json](https://api.skdatalabs.com/openapi.json)
- **Remote MCP Server (`35` Tools):** `POST https://api.skdatalabs.com/mcp` (`npx -y skdatalabs-b2b-mcp`)
- **Apify Storefront (`46` Public Actors):** [https://apify.com/skdatalabs](https://apify.com/skdatalabs)

<!-- SKDATALABS_3_PILLARS_ROUTER_START -->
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

## Choose the Right Product Suite (3 Focused Lines — Zero Overlap)

To keep agent context windows lean and integration paths unambiguous, **SK Data Labs** separates FinTech Compliance, Crypto Quant Execution, and Regulated B2B Lead Scrapers into **3 dedicated suites**:

| Product Suite | Target Buyer & Use Case | Focused Endpoints / Tools | Fiat REST, Paid MCP & Web3 Access |
| :--- | :--- | :--- | :--- |
| **1. SKVerity `v3.9.4`**<br>*(FinTech & Web3 Payment Firewall)* | CFOs, PayFi / OTC desks, Accounts Payable & AI payment agents | **15 pure compliance tools**: US Treasury OFAC SDN (`<50ms`), 78-country ISO-13616 IBAN MOD-97, live EU VIES VAT, GLEIF Level-2 parents, ERC-8004 agent trust & 9-chain USDT/USDC freeze/drain firewall | • [API.market REST (`$9–$79/mo`)](https://api.market/store/sk-data-labs/skverity-payment-firewall)<br>• [Apify Standby MCP (`#47 v2.0.2`)](https://apify.com/skdatalabs/skverity-payment-firewall-kyb-b2b-mcp)<br>• [x402 USDC (`api.skdatalabs.com`)](https://api.skdatalabs.com/.well-known/x402.json) |
| **2. SKArbitra `v1.1.5`**<br>*(Prediction Markets & DeFi Quant)* | Polymarket/Kalshi traders, Hyperliquid bots & DEX sniper agents | **5 pure quant tools**: Strict twin Polymarket vs. Kalshi arbitrage (fee-adjusted), CLOB L2 `$500`/`$2,500` VWAP slippage, live `5m`/`15m` momentum, Hyperliquid HIP-3 funding APR & 7-chain RugCheck | • [Open-Source Arb Bot Template](https://github.com/Stayfinmatch/polymarket-kalshi-arbitrage-bot-template)<br>• [API.market REST (`$9–$79/mo`)](https://api.market/store/sk-data-labs/polymarket-kalshi-hip3-quant)<br>• [Apify Standby MCP (`#48 v1.1.5`)](https://apify.com/skdatalabs/polymarket-kalshi-hyperliquid-rugcheck-mcp)<br>• [x402 Quant Bazaar (`$0.005–$0.02`)](https://polymarket-intel-x402.injured187.workers.dev/.well-known/x402.json) |
| **3. SK Data Labs B2B**<br>*(Official Registry Scrapers & Clay)* | RevOps, outbound agencies, freight brokers & GovCon BD teams | **Official government & partner scrapers**: USDOT FMCSA Trucking (`MC` + `BIPD` + emails), SEC Form D funded startups, USAspending GovCon winners, Healthcare NPI & SAP/Microsoft/AWS/Red Hat partners | • [Apify B2B Storefront](https://apify.com/skdatalabs)<br>• [Hugging Face Sample Datasets](https://huggingface.co/SkDataLabs)<br>• `npx -y skdatalabs-b2b-mcp` |

<!-- SKDATALABS_3_PILLARS_ROUTER_END -->

## Complete 20-Endpoint `x402 v2` & Bearer API Key Catalog (`?sample=1` Free on Every Route)

| # | Endpoint (`GET` / `POST`) | Price (USDC) | Live Official Registries, On-Chain State & Output |
| :--- | :--- | :--- | :--- |
| 1 | **`/v1/kyb/wire-preflight`** | **$0.08** | **TRON First-Class & Multi-Chain Stablecoin Wire-Preflight Gate (PASS / REVIEW / FAIL)** — Screens TRON TRC-20 USDT, Ethereum L1 (USDT/USDC/RLUSD/PYUSD), BNB Chain (BSC-USD/USDC/USD1/CAS20), Base USDC, Stellar USDC, and XRPL RLUSD payout wallets for live smart-contract blacklists (bypassing java-tron #6523), pending Tether MultiSig freeze proposals, post-freeze incoming traps, 26,340+ US Treasury OFAC SDN records, and Cloudflare D1 supplier wallet swaps. Returns PASS/REVIEW/FAIL JSON with SHA-256 provenance. |
| 2 | **`/v1/kyb/address-poisoning-guard`** | **$0.05** | **TRON & EVM Address-Poisoning & Vanity Dust Lookalike Guard** — Scans recent TRC-20 and ERC-20 transfer history on TRON, Ethereum L1, BNB Chain, and Base for zero-value transfer spoofs, micro-dust probes (<= $0.05), and vanity prefix/suffix lookalike clones impersonating trusted counterparties or D1 approved suppliers. Returns PASS/REVIEW/FAIL JSON with SHA-256 provenance. |
| 3 | **`/v1/kyb/approval-drain-audit`** | **$0.05** | **Wallet Approval-Drain, Permit2 & EIP-7702 Delegation Security Audit** — Inspects an EVM (Ethereum L1, BNB Chain, Base) or TRON treasury/agent wallet for active EIP-7702 (0xef0100) EOA code delegations, unlimited ERC-20/TRC-20 allowances, canonical Permit2 exposures, EOA drainer spenders, and OFAC-sanctioned spenders. Calculates atRiskBalanceUsd and returns ready-to-sign approve(spender, 0) revokeCalldataHex. |
| 4 | **`/v1/kyb/agent-scanner`** | **$0.03** | **ERC-8004 & x402 Counterparty Agent Identity & Trust Scanner** — Verifies live on-chain ERC-8004 agent NFT ownership and tokenURI on Base Mainnet (0x8004A169...), validates bidirectional /.well-known/agent-registration.json domain proofs, checks /.well-known/x402.json liveness, and screens the counterparty payTo/owner wallet against US Treasury OFAC SDN. Returns TRUSTED/UNVERIFIED/BLOCK and 0-100 trustScore. |
| 5 | **`/v1/accounting/stablecoin-reconcile`** | **$0.20** | **Multi-Chain Stablecoin Accounting & Audit Reconciliation Pack (TRON, ETH L1, BNB, Base -> CSV + JSON)** — Built for B2B finance teams, CPAs, and treasury agents: pulls confirmed stablecoin transfers on TRON (TRC-20 USDT), Ethereum L1 (USDT/USDC/RLUSD/PYUSD), BNB Smart Chain (USDT/USDC/USD1), or Base (USDC), automatically strips <= $0.05 address-poisoning dust spam, enriches counterparties with Cloudflare D1 supplier names & OFAC compliance flags, computes gross inflows/outflows/net cashflow, and outputs audit-ready JSON rows + RFC-4180 CSV. |
| 6 | **`/v1/kyb/sanctions-check`** | **$0.01** | **Instant OFAC, EU & US CSL Sanctions Wallet & Entity Screen** — Ultra-fast ($0.01 USDC) pre-payment sanctions screen across 26,340+ US Treasury OFAC SDN, OFAC Consolidated & US Trade CSL records and designated crypto wallets (EVM 0x, TRON T..., Solana, BTC). Returns CLEAR | REVIEW | BLOCK + riskScore + SHA-256 provenance (<50ms). Add ?sample=1 for free schema preview. |
| 7 | **`/v1/kyb/hyperliquid-hip3`** | **$0.05** | **Hyperliquid HIP-3 Perp, Builder & Wallet OFAC/SEC/GLEIF KYB Gate** — Screens Hyperliquid HIP-3 TradFi/Pre-IPO perpetual markets (e.g. NVDA, TSLA, SPACEX), builder/oracle deployers, and trader 0x wallets against 26,340+ US Treasury OFAC SDN records, links underlying corporate issuers to SEC EDGAR & GLEIF LEI, and inspects OI-cap saturation and margin telemetry. Returns PASS/REVIEW/BLOCK JSON. |
| 8 | **`/v1/kyb/us-healthcare-npi`** | **$0.05** | **US Healthcare CMS NPPES NPI (7M+ Clinics & Doctors) KYB & Lead Lookup** — Queries 7,000,000+ official US CMS NPPES NPI Registry v2.1 healthcare providers across all 50 US states & DC with OFAC sanctions screening. Returns 10-digit NPI, active status, NUCC specialty taxonomy, state medical license, Authorized Official (CEO/Medical Director), practice phone, address, and complianceVerdict. |
| 9 | **`/v1/kyb/invoice-risk`** | **$0.05** | **Supplier Invoice ISO-13616 IBAN, EU VIES VAT, GLEIF & BEC Swap Gatekeeper** — Validates 78-country ISO-13616 IBAN length and MOD-97 checksums, detects cross-border bank vs. supplier corporate domicile mismatches, verifies live EU 27-state VIES VAT, Global GLEIF LEI, and France INSEE status, screens 26,340+ OFAC SDN sanctions, and checks Cloudflare D1 vendor IBAN-swap memory. Returns PASS/REVIEW/BLOCK JSON. |
| 10 | **`/v1/research/company-pack`** | **$0.15** | **One-Shot 6-Registry Company Intelligence, Ownership & Compliance Dossier** — Executes parallel live lookups across Global GLEIF LEI + Level-2 Parent Ownership Tree, EU 27-state VIES VAT, France INSEE, US SEC EDGAR & Form D funding rounds, US Secretary of State corporate filings, USAspending federal contract awards, and US Treasury OFAC SDN sanctions. Returns executiveSummary, kybTrustScore, and SHA-256 provenance. |
| 11 | **`/v1/kyb/us-new-businesses`** | **$0.05** | **US Secretary of State Corporate KYB & New LLC/Corp Filings (15M+ Entities)** — Queries 15,000,000+ official US Secretary of State and municipal corporate records across NY, TX, PA, CO, OR, CT, CA, and IL Socrata portals with live US Treasury OFAC SDN screening. Returns entityStatus, filingDate, registryId, registered officers/agents, direct state-filed emails, riskScore, and kybVerdict (PASS/REVIEW/BLOCK). |
| 12 | **`/v1/b2b/federal-award-winners`** | **$0.06** | **US Federal Prime Contract Award Winners (USAspending SAM UEI + KYB)** — Queries official U.S. Treasury USAspending prime contract awards ($779B+/yr across DoD, HHS, DHS, VA, NASA, and civilian agencies) screened against US Treasury OFAC SDN. Returns recipient companyName, SAM UEI, awardAmountUsd, awardingAgency, NAICS code, corporate website, and kybVerdict with SHA-256 provenance. |
| 13 | **`/v1/kyb/usdot-carrier`** | **$0.05** | **USDOT FMCSA Trucking Carrier & Freight Broker Authority KYB + Fleet Leads** — Queries 4,540,000+ official USDOT FMCSA MCMIS Census records joined live with L&I MC Docket operating authority, BIPD insurance filings, pending revocation alerts, and OFAC SDN screening. Returns APPROVED_ACTIVE_CARRIER vs. DO_NOT_LOAD_CARRIER verdict, fleet powerUnits, officerName, direct MCS-150 email, and phone. |
| 14 | **`/v1/kyb/gatekeeper`** | **$0.05** | **Counterparty OFAC SDN Sanctions & GLEIF Level-2 Parent Ownership Gatekeeper** — Screens any company name, 20-char GLEIF LEI, EU VAT ID, French SIRET, or crypto wallet against 26,340+ US Treasury OFAC SDN, Consolidated Non-SDN, and US Trade CSL records plus GLEIF Level-2 Direct and Ultimate Parent ownership trees (OFAC 50% Rule). Returns CLEAR/REVIEW/BLOCK verdict, riskScore, and SHA-256 provenance. |
| 15 | **`/v1/b2b/sample-leads`** | **$0.02** | **3-Lead Verified B2B Decision-Maker Sample Across 46 Official Registries** — Returns a 3-company verified B2B lead sample ($0.02) with corporate emails, direct phones, websites, and SHA-256 provenance from any of 46 official government, medical, cloud, and cybersecurity registries (AWS, IBM, Red Hat, FedRAMP, FDA 510k, Building Permits, SAP, Microsoft, Cisco, SEC Form D, SEC RIAs, UK/EU registers). |
| 16 | **`/v1/sec/form-d-daily`** | **$0.10** | **US SEC EDGAR Form D Newly Funded Startups & Private Funds Feed** — Retrieves newly funded US startups, AI/SaaS companies, and private investment funds from official SEC EDGAR Form D filings enriched with USD capital raised, executive/founder names, corporate domains, verified decision-maker emails, state jurisdiction, and WebCrypto SHA-256 provenance. |
| 17 | **`/v1/b2b/leads`** | **$0.45** | **50-Lead Enriched B2B Decision-Maker Batch Across 46 Official Registries** — Delivers up to 50 enriched B2B companies per call with verified corporate emails, direct phones, websites, and compliance metadata across 46 official government, healthcare (CMS NPI, FDA 510k, DE Doctors), construction permits, cloud (AWS, IBM, Red Hat, SAP, Microsoft, Cisco, FedRAMP), and SEC registries with SHA-256 provenance. |
| 18 | **`/v1/kyb/verify`** | **$0.08** | **Single-Registry Official Government KYB Verification (VIES, GLEIF, INSEE, SEC)** — Performs real-time legal entity verification against official government registries: European Commission 27-state VIES VAT, Global GLEIF 20-character LEI, French INSEE/SIRENE (SIREN/SIRET & directors), or US SEC EDGAR CIK filings. Returns official legalName, active registration status, address, and SHA-256 provenance. |
| 19 | **`/v1/kyb/full-report`** | **$0.20** | **4-Registry Parallel Institutional KYB Due-Diligence Report** — Executes parallel corporate due-diligence lookups across Global GLEIF LEI (2.7M+ entities), EU 27-state VIES VAT, French INSEE/SIRENE (15M+ enterprises with directors and financial bands), and US SEC EDGAR filings, synthesizing a unified 0-100 KYB Trust Score, cross-registry entity profile, and SHA-256 provenance. |
| 20 | **`/v1/b2b/partners`** | **$0.12** | **Live Cloud & Enterprise Partner Directory Query (Microsoft 374k+ & France INSEE)** — Queries up to 20 active B2B technology partners or registered enterprises live from the official Microsoft Solutions Partner Directory (374,780+ Cloud, AI, and Cybersecurity MSPs) or the French Official Enterprise Register (15M+ companies with SIREN, NAF codes, and executive directors) with SHA-256 provenance. |

<!-- SK_CLAY_10_START -->
## Clay Inbound Webhook & Enrichment Templates (10 Public Shared Workbooks)

Clone any pre-built Clay table in 1 click (works on Clay Free plan via native `Pull in data from a Webhook` + HTTP API):

1. **CFO Supplier Invoice IBAN, EU VIES VAT & OFAC Gatekeeper (Actor #46 Webhook)** — [Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpy4ba7t4h5nJAbywo)
2. **TRON & EVM Stablecoin Freeze & OTC Payout Preflight (Actor #45 v1.1 Webhook)** — [Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpy5xd5JJfXdGNTQgk)
3. **Enterprise Cloud & AI Partners (AWS, IBM, Red Hat) -> Emails & AI Openers** — [Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpsgz9V4wsqKNXDhxS)
4. **US FedRAMP Cloud Vendors, 3PAO Auditors & Advisors -> Federal POC Emails** — [Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpsh89jUEGJ2jm7x7s)
5. **Funded Enterprise AI, GenAI, MLOps & FinOps Vendors ($1M+ Raised) -> Emails** — [Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpshobpxYF8rVM9YEb)
6. **UK & Germany Regulated High-Ticket B2B (Law, Finance, Audit) -> Direct Emails** — [Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpsip6poMgYVBDeS4m)
7. **US Newly Funded Startups (SEC Form D) -> $ Raised + CEO Emails** — [Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpq3zrRxpzJ4ReMEdu)
8. **US SEC RIAs & Family Offices ($100M+ AUM) -> Decision Makers** — [Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpq4s5ciyCEkJU5QED)
9. **420K+ Cybersecurity & IT MSP Partners (Cisco, Check Point, Fortinet, Microsoft)** — [Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpqerepePazJkJdWNP)
10. **SAP PartnerEdge Cloud, ERP & AI Partners (15K+ Global Offices)** — [Clone Clay Workbook](https://app.clay.com/shared-workbook/share_0tpqf483AAYrhb8Wmc9)

Full interactive hub & `POST /v1/integrations/clay/push` streamer docs: **https://skdatalabs.com/clay**
<!-- SK_CLAY_10_END -->

<!-- SK_V372_SCHEMA_START -->
## SKVerity `v3.9.4` — 9-Chain Payment Firewall (TRON, Solana & 7 EVM), Chain-by-Chain Playbook & Schema Reference

- **Full Chain-by-Chain Agent & Engineer Playbook (`llms-full.txt`):** [`https://api.skdatalabs.com/llms-full.txt`](https://api.skdatalabs.com/llms-full.txt) (also mirrored in [`CHAIN_PLAYBOOK.md`](./CHAIN_PLAYBOOK.md))
- **Live Machine-Readable Contract & Selector Matrix:** [`https://api.skdatalabs.com/v1/kyb/supported-chains`](https://api.skdatalabs.com/v1/kyb/supported-chains)

### 1. Supported Inspection Networks (9 Primary Blockchains + Stellar & XRPL)
| Network (`chain`) | Address Format & Routing Rule | Canonical Monitored Stablecoins & Freeze Mechanics |
| :--- | :--- | :--- |
| **TRON** (`tron`) | `T...` (34-char Base58Check, auto-detected) | TRC-20 `USDT` (`TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`) — bypasses `java-tron #6523`, catches `CRITICAL_BLACKHOLE_TRAP` & Pending MultiSig (`TWd4Wr...`) |
| **Solana** (`solana`) | Base58 (32 decoded bytes; Owner Wallet **or** direct ATA, auto-detected) | SPL `USDC` (`EPjFW...`), SPL `USDT` (`Es9vM...`), Token-2022 `PYUSD` (`2b1kV...` w/ `PermanentDelegate`) via `AccountState === "frozen"` |
| **Arbitrum One** (`arbitrum`) | `0x...` (pass `chain=arbitrum` or `chains=all_evm`) | Native `USDC` (`0xaf88...5831` `isBlacklisted`), Omnichain `USD₮0` (`0xFd08...Cbb9` `isBlocked` `0xfbac3951`), deprecated `USDC.e` guard (`0xFF97...5CC8`) |
| **Polygon PoS** (`polygon`) | `0x...` (pass `chain=polygon` or `chains=all_evm`) | Native `USDC` (`0x3c49...3359` `isBlacklisted`), `UChildUSDT0` (`0xc213...8e8F` `isBlocked` `0xfbac3951`), deprecated `USDC.e` guard (`0x2791...4174`) |
| **OP Mainnet** (`optimism`) | `0x...` (pass `chain=optimism` or `chains=all_evm`) | Native `USDC` (`0x0b2C...Ff85` `isBlacklisted`), `USD₮0` (`0x01bF...1071` `isBlocked` `0xfbac3951`), deprecated `USDC.e` (`0x7F5c...`) & legacy `USDT` (`0x94b0...`) guard |
| **Avalanche C-Chain** (`avalanche`) | `0x...` (pass `chain=avalanche` or `chains=all_evm`) | Native `USDC` (`0xB97E...8a6E` `isBlacklisted`), Native `USDT` (`0x9702...A8c7` `isBlocked` `0xfbac3951`), deprecated `USDC.e` guard (`0xA7D7...C664`) |
| **Ethereum L1** (`ethereum`) | `0x...` (default EVM if `chain` omitted) | `USDT` (`0xdAC1...` + Pending MultiSig `0xC6CD...`), `USDC` (`0xA0b8...`), `RLUSD` (`0x8292...`), `PYUSD` (`0x6c3e...`) |
| **BNB Smart Chain** (`bsc`) | `0x...` (pass `chain=bsc`) | `USDT`, `USDC`, `USD1`, `U` + `CAS20` (`0xCA52...`) policy check; separates native BNB state from Ethereum L1 blacklist contagion |
| **Base Mainnet** (`base`) | `0x...` (pass `chain=base`) | Circle Native `USDC` (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`) |
| **Stellar & XRPL** | `G...` (`stellar`) / `r...` (`xrpl`) | Stellar `USDC` Horizon `is_authorized` & Ripple `RLUSD` `freeze_peer` + missing trustline protection |

### 2. Multi-Chain x402 v2 Settlement Rails (`$0.01–$0.22/call`, `$0.00` on HTTP `4xx/5xx`, `?sample=1` free)
Pay per request on **Base** (`USDC`, Coinbase CDP + PayAI), **BNB Smart Chain** (Gasless EIP-3009 `USD1` & `U` + Permit2 `USDC`/`USDT`, PayAI/B402), **Arbitrum** (`USDC`, PayAI + Dexter), **Polygon** (`USDC`, PayAI + Dexter), **Avalanche** (`USDC`, PayAI + Dexter), **OP Mainnet** (`USDC`, Dexter + PayAI), **Solana** (`SPL USDC`), or **Stellar** (`SEP-41 USDC`); or use a prepaid `skv_live_...` key (`$5/$29/$99/$299` via `/v1/billing/verify-tx` across TRON + all 7 EVM networks).
<!-- SK_V372_SCHEMA_END -->