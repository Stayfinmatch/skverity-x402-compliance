export interface AvalanchePreflightOptions {
  wallet: string;
  apiBaseUrl?: string;
}

export interface AvalanchePreflightResult {
  ok: boolean;
  ecosystem: string;
  network: string;
  chainId: number;
  rpcEndpoint: string;
  explorerUrl: string;
  wallet: string;
  verdict: "ALLOW" | "BLOCK";
  nativeAvaxBalance: number;
  stablecoinPreflight: {
    circleNativeUsdc: { contract: string; selector: string; blacklisted: boolean; balanceUsdc: number };
    tetherNativeUsdt: { contract: string; selector: string; blocked: boolean; balanceUsdt: number };
    circleNativeEurc: { contract: string; selector: string; blacklisted: boolean; balanceEurc: number };
    deprecatedBridgedExposure: {
      usdceContract: string;
      usdceBalance: number;
      usdteContract: string;
      usdteBalance: number;
      hasDeprecatedBridgedTokens: boolean;
    };
  };
  ofacSanctions: { sanctioned: boolean; matchesCount: number };
  checkedAt: string;
}

export const AVALANCHE_C_CHAIN_CONFIG = {
  chainId: 43114,
  caip2: "eip155:43114",
  rpcUrl: "https://api.avax.network/ext/bc/C/rpc",
  explorerUrl: "https://snowtrace.io",
  circleNativeUsdc: "0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E",
  tetherNativeUsdt: "0x9702230A8Ea53601f5cD2dc00fDBc13d4dF4A8c7",
  circleNativeEurc: "0xC891EB4cbdEFf6e073e859e987815Ed1505c2ACD",
} as const;

export async function checkAvalancheAgentPreflight(
  opts: AvalanchePreflightOptions
): Promise<AvalanchePreflightResult> {
  const base = (opts.apiBaseUrl || "https://api.skdatalabs.com").replace(/\/+$/, "");
  const resp = await fetch(`${base}/v1/avalanche/preflight?wallet=${encodeURIComponent(opts.wallet)}`, {
    headers: { Accept: "application/json" },
  });
  if (!resp.ok) {
    throw new Error(`Avalanche preflight HTTP ${resp.status}`);
  }
  return (await resp.json()) as AvalanchePreflightResult;
}
