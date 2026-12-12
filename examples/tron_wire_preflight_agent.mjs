#!/usr/bin/env node
/**
 * SKVerity v3.4.2 — Autonomous Agent Quickstart (Free ?sample=1 + Headless txHash Key Purchase + Live TRON Preflight)
 */
const ORIGIN = "https://api.skdatalabs.com";

async function main() {
  // 1. Zero-cost ($0.00) deterministic schema preview
  const sample = await (
    await fetch(`${ORIGIN}/v1/kyb/wire-preflight?wallet=TZ2ueDzhLTuYEBceS9QpSYTXJicFMBWh4P&chain=tron&sample=1`)
  ).json();
  console.log("[1] Free ?sample=1 verdict:", sample.verdict, "| SHA-256:", sample._provenance.sha256PayloadHash);

  // 2. Inspect 100% non-custodial Web3 API key cashier ($5 Micro / $29 Starter / $99 Growth / $299 Scale)
  const cashier = await (await fetch(`${ORIGIN}/v1/billing/checkout-info`)).json();
  console.log("[2] Headless Cashier Plans:", Object.keys(cashier.plans), "| emailRequiredForAgents:", cashier.emailRequiredForAgents);

  // 3. If SKVERITY_API_KEY is set, run a live TRON First-Class USDT Wire-Preflight check!
  if (process.env.SKVERITY_API_KEY) {
    const live = await (
      await fetch(`${ORIGIN}/v1/kyb/wire-preflight?wallet=TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t&chain=tron&supplier=Tether%20Treasury`, {
        headers: { Authorization: `Bearer ${process.env.SKVERITY_API_KEY}` },
      })
    ).json();
    console.log("[3] Live TRON Wire-Preflight:", live.verdict, "| Reason:", live.reason);
  }
}

main().catch(console.error);
