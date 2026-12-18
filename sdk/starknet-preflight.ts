export interface StarknetPreflightOptions {
  account: string;
  apiBaseUrl?: string;
}

export interface StarknetPreflightResult {
  ok: boolean;
  ecosystem: string;
  network: string;
  chainIdHex: string;
  chainName: string;
  rpcEndpoint: string;
  explorerUrls: { voyager: string; starkscan: string };
  account: string;
  verdict: "ALLOW" | "BLOCK";
  accountAbstractionState: {
    deployedOnMainnet: boolean;
    cairoClassHash: string;
    snip6CompatibleCheck: boolean;
  };
  stablecoinAndGasPreflight: {
    circleNativeUsdc: { contract: string; selector: string; blacklisted: boolean; balanceUsdc: number };
    deprecatedStarkGateUsdce: { contract: string; balanceUsdce: number; hasLegacyBridgedUsdceExposure: boolean };
    nativeStrkGasToken: { contract: string; balanceStrk: number };
  };
  ofacSanctions: { sanctioned: boolean; matchesCount: number };
  checkedAt: string;
}

export const STARKNET_MAINNET_CONFIG = {
  chainName: "SN_MAIN",
  chainIdHex: "0x534e5f4d41494e",
  circleNativeUsdc: "0x033068f6539f8e6e6b131e6b2b814e6c34a5224bc66947c47dab9dfee93b35fb",
  deprecatedBridgedUsdce: "0x053c91253bc9682c04929ca02ed00b3e423f6710d2ee7e0d5ebb06f3ecf368a8",
  nativeStrk: "0x04718f5a0fc34cc1af16a1cdee98ffb20c31f5cd61d6ab07201858f4287c938d",
} as const;

export async function checkStarknetAgentPreflight(
  opts: StarknetPreflightOptions
): Promise<StarknetPreflightResult> {
  const base = (opts.apiBaseUrl || "https://api.skdatalabs.com").replace(/\/+$/, "");
  const resp = await fetch(`${base}/v1/starknet/preflight?account=${encodeURIComponent(opts.account)}`, {
    headers: { Accept: "application/json" },
  });
  if (!resp.ok) {
    throw new Error(`Starknet preflight HTTP ${resp.status}`);
  }
  return (await resp.json()) as StarknetPreflightResult;
}
