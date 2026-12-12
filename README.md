# SKVerity — Multi-Chain Stablecoin Wire-Preflight, Global KYB & x402 v2 Agent Gateway

[![ERC-8004 Agent #1234430](https://img.shields.io/badge/ERC--8004-Agent%20%231234430-0052FF)](https://www.8004scan.io/agents/8453/1234430)
[![x402 v2](https://img.shields.io/badge/x402-v2%20Base%20%7C%20BNB%20%7C%20Solana%20%7C%20Stellar-10B981)](https://api.skdatalabs.com/.well-known/x402.json)
[![Remote MCP](https://img.shields.io/badge/MCP-35%20Tools%20Streamable%20HTTP-8B5CF6)](https://api.skdatalabs.com/mcp)

**SKVerity (`v3.4.2`)** by **SK Data Labs** is an institutional pre-send compliance gatekeeper for B2B stablecoin treasuries, OTC desks, payment processors, and autonomous AI agents.

- **Production Gateway:** `https://api.skdatalabs.com` (Web UI & Checkout: `https://skdatalabs.com`)
- **Zero-Cost Schema Preview (`$0.00`):** Append `?sample=1` to any `/v1/*` endpoint
- **Verify-Then-Fetch-Then-Settle Guarantee:** `$0` charged on HTTP `4xx` / `5xx` responses
- **Cryptographic Lineage:** Every response carries WebCrypto `SHA-256` `_provenance` + `ERC-8004 #1234430` attestation

---

## Flagship Web3 Treasury & Agent Endpoints

| Endpoint | Price | Purpose & Verdict |
| :--- | :--- | :--- |
| `GET\|POST /v1/kyb/wire-preflight` | **$0.08** | **TRON First-Class TRC-20 USDT** (`getBlackListStatus` bypassing `java-tron #6523` + `POST_FREEZE_INCOMING_TRAP`), **Ethereum L1** (`USDT/USDC/RLUSD/PYUSD`), **BNB Chain** (cross-chain ETH L1 propagation + `BEP-702 CAS20`), Stellar/XRPL trustlines, OFAC SDN & **Cloudflare D1 supplier wallet continuity** -> `PASS \| REVIEW \| FAIL` |
| `GET\|POST /v1/kyb/sanctions-check` | **$0.01** | `<50ms` screen across 26,340+ US Treasury OFAC SDN, Non-SDN & US CSL entities + crypto addresses (`T...`, `0x...`, Solana, BTC) |
| `GET\|POST /v1/kyb/address-poisoning-guard` | **$0.05** | Detects zero-value transfer spoofs & `<= $0.05` micro-dust vanity prefix/suffix lookalike clones on TRON & EVM |
| `GET\|POST /v1/kyb/approval-drain-audit` | **$0.05** | Audits **EIP-7702** (`0xef0100`) EOA code delegations, `Permit2` & unlimited `ERC-20/TRC-20` spender allowances + `revokeCalldataHex` |
| `GET\|POST /v1/kyb/agent-scanner` | **$0.03** | Verifies counterparty **ERC-8004** Base NFT ownership + bidirectional `/.well-known/agent-registration.json` domain proof -> `TRUSTED \| UNVERIFIED \| BLOCK` |
| `GET\|POST /v1/accounting/stablecoin-reconcile` | **$0.20** | Audit-ready TRON / ETH L1 / BNB / Base stablecoin ledger reconciliation (dust stripped, D1 supplier names attached, JSON + RFC-4180 `csv`) |
| `GET\|POST /v1/kyb/invoice-risk` | **$0.05** | Fiat ISO 13616 IBAN MOD-97 + EU VIES VAT / GLEIF LEI / INSEE + D1 IBAN BEC swap memory |
| `GET\|POST /v1/research/company-pack` | **$0.15** | 1-shot parallel 5-source corporate KYB, ownership, SEC Form D & USAspending dossier |
| `GET\|POST /v1/b2b/leads` | **$0.45** | Up to 50 verified decision-maker B2B leads w/ emails across 44 official registries (`upto` supported; `$0.02` sample at `/v1/b2b/sample-leads`) |

---

## 3 Ways Autonomous Agents & B2B Backends Authenticate

### 1. Multi-Chain `x402 v2` Micropayments (Zero Account / Zero Key)
Send any unauthenticated request to receive a standard `HTTP 402` challenge (`PAYMENT-REQUIRED` header) accepting:
- **Base Mainnet (`eip155:8453`):** `USDC` (`6` decimals, Coinbase CDP + PayAI) -> `0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A`
- **BNB Smart Chain (`eip155:56`):** `USDC` (`Permit2`, `18` decimals) & `USD1` (`EIP-3009`, `18` decimals, PayAI / B402) -> `0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A`

### 2. 100% Headless On-Chain `txHash` API Key Purchase (TRON, Ethereum L1, BNB, Base — Zero UI / Zero Email)
Because `TRC-20 USDT` on TRON lacks gasless `EIP-3009/permit` signatures, agents holding funds on **TRON** or **Ethereum L1** can buy a prepaid `skv_live_...` key directly via code in **1 transaction** (saving 95%+ in L1/TVM gas, completely bypassing card checkouts and requiring **no email**):

- **TRON Treasury (`TRC-20 USDT`):** `TZ2ueDzhLTuYEBceS9QpSYTXJicFMBWh4P`
- **EVM Treasury (`ETH L1 USDT/USDC/RLUSD/PYUSD/ETH`, `BNB Chain`, `Base`):** `0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A`
- **Tiers:** `$5` (**Micro** — 60 calls) · `$29` (**Starter** — 500 calls) · `$99` (**Growth** — 2,500 calls) · `$299` (**Scale** — 10,000 calls)

```bash
# Redeem confirmed on-chain txHash directly for a live skv_live_... API key (no email required):
curl -s -X POST "https://api.skdatalabs.com/v1/billing/verify-tx" \
  -H "Content-Type: application/json" \
  -d '{"chain":"tron","txHash":"YOUR_64_HEX_TRON_TX_HASH"}'
```

### 3. Remote & Local MCP (`35` Tools)
```json
{
  "mcpServers": {
    "skverity": {
      "url": "https://api.skdatalabs.com/mcp"
    }
  }
}
```
Or via local stdio npm package: `npx -y skdatalabs-b2b-mcp@1.7.0`

---

## Discovery Manifests
- **Interactive & Agent Docs:** https://api.skdatalabs.com/docs
- **x402 v2 Manifest & Bazaar Schemas:** https://api.skdatalabs.com/.well-known/x402.json
- **ERC-8004 On-Chain Passport (`#1234430`):** https://api.skdatalabs.com/.well-known/agent-registration.json
- **OpenAPI 3.1.0 Spec:** https://api.skdatalabs.com/openapi.json
- **LLM Routing Guide:** https://api.skdatalabs.com/llms.txt
- **Web2 Batch Apify Actor (CSV / Accounting Teams):** https://apify.com/skdatalabs/tron-usdt-freeze-wire-preflight-kyb
