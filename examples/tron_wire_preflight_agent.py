#!/usr/bin/env python3
"""
SKVerity v3.4.2 — Python Zero-Dependency Treasury & Autonomous Agent Example
============================================================================
Demonstrates:
  1. $0.00 schema preview (`?sample=1`) with explicit User-Agent (Cloudflare WAF compliant).
  2. Multi-chain `HTTP 402` challenge inspection (`Base`, `BNB Chain` + `directWeb3KeyBilling` on `TRON` & `ETH L1`).
  3. Headless 1-tx on-chain `txHash` redemption (`POST /v1/billing/buy-pack-x402`) for TRON / Ethereum L1 agents
     -> returns a live `skv_live_...` API key with zero UI and zero email!
  4. Authenticated TRON First-Class TRC-20 USDT wire-preflight (`GET /v1/kyb/wire-preflight`).
"""

import json
import os
import urllib.error
import urllib.request

API_BASE = "https://api.skdatalabs.com"
UA = "SKVerity-Python-Agent/3.4.2 (+https://skdatalabs.com)"


def skverity_request(path: str, method: str = "GET", payload: dict | None = None, api_key: str = "") -> tuple[int, dict]:
    headers = {"Accept": "application/json", "User-Agent": UA}
    data = None
    if payload is not None:
        data = json.dumps(payload).encode("utf-8")
        headers["Content-Type"] = "application/json"
    if api_key:
        headers["Authorization"] = f"Bearer {api_key}"
    req = urllib.request.Request(f"{API_BASE}{path}", data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=25) as resp:
            return resp.status, json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read().decode("utf-8"))


def main() -> None:
    # 1. Free ?sample=1 schema preview ($0.00)
    st, sample = skverity_request("/v1/kyb/wire-preflight?sample=1")
    print(f"[1] FREE SAMPLE (HTTP {st}): verdict={sample.get('verdict')} | chain={sample.get('target', {}).get('chain')}")

    # 2. Inspect live HTTP 402 challenge & headless Web3 cashier instructions
    st402, c402 = skverity_request("/v1/kyb/wire-preflight?wallet=TZ2ueDzhLTuYEBceS9QpSYTXJicFMBWh4P")
    cashier = (c402.get("extensions") or {}).get("directWeb3KeyBilling") or {}
    print(f"[2] HTTP {st402} CHALLENGE: x402 accepts={len(c402.get('accepts', []))} chains | TRON treasury={cashier.get('wallets', {}).get('tron')}")

    # 3. Optional: if SKVERITY_API_KEY is set (or redeemed via /v1/billing/buy-pack-x402), run live TRON preflight
    api_key = os.environ.get("SKVERITY_API_KEY", "").strip()
    if api_key:
        st_live, verdict = skverity_request(
            "/v1/kyb/wire-preflight?wallet=TZ2ueDzhLTuYEBceS9QpSYTXJicFMBWh4P&supplier=Acme+Shenzhen+Components&amountUsd=12500",
            api_key=api_key,
        )
        print(f"[3] LIVE PREFLIGHT (HTTP {st_live}): verdict={verdict.get('verdict')} | reason={verdict.get('reason')}")


if __name__ == "__main__":
    main()
