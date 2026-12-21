#!/usr/bin/env node
// Zero-dependency Node.js 18+ verifier for SKVerity multi-chain pre-execution compliance endpoints ($0.00, 0 keys)
const EVM_SAMPLE = "0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A";
const STARKNET_ETH_CONTRACT = "0x049d36570d4e46f48e99674bd3fcc84644ddd6b96f7c741b1562b82f9e004dc7";

const checks = [
  ["Starknet SNIP-6 Preflight", `https://api.skdatalabs.com/v1/starknet/preflight?account=${STARKNET_ETH_CONTRACT}`],
  ["Celo Stablecoin Preflight", `https://api.skdatalabs.com/v1/celo/preflight?wallet=${EVM_SAMPLE}`],
  ["Circle Arc USDC Preflight", `https://api.skdatalabs.com/v1/arc/preflight?wallet=${EVM_SAMPLE}`],
  ["Avalanche C-Chain Preflight", `https://api.skdatalabs.com/v1/avalanche/preflight?wallet=${EVM_SAMPLE}`],
  ["ERC-8004 Cryptographic Proof", "https://api.skdatalabs.com/v1/agent/proof"],
  ["KYB Sanctions Static Fixture", "https://kyb.skdatalabs.com/v1/kyb/sanctions-check?sample=1"],
];

for (const [label, url] of checks) {
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  const body = await res.json();
  console.log(`[HTTP ${res.status}] ${label} ->`, JSON.stringify(body).slice(0, 140) + "...");
}
