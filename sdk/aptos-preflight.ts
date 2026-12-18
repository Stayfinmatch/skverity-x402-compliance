export interface AptosPreflightOptions {
  account: string;
  apiBaseUrl?: string;
}

export interface AptosPreflightResult {
  ok: boolean;
  ecosystem: string;
  network: string;
  chainId: number;
  restEndpoint: string;
  explorerUrl: string;
  account: string;
  accountInitializedOnChain: boolean;
  verdict: "ALLOW" | "BLOCK";
  nativeAptBalance: number;
  fungibleAssetPreflight: {
    circleNativeUsdc: { metadataAddress: string; viewFunction: string; primaryStoreFrozen: boolean; balanceUsdc: number };
    tetherNativeUsdt: { metadataAddress: string; viewFunction: string; primaryStoreFrozen: boolean; balanceUsdt: number };
  };
  ofacSanctions: { sanctioned: boolean; matchesCount: number };
  checkedAt: string;
}

export const APTOS_MAINNET_CONFIG = {
  chainId: 1,
  restUrl: "https://api.mainnet.aptoslabs.com/v1",
  circleNativeUsdcMetadata: "0xbae207659db88bea0cbead6da0ed00aac12edcdda169e591cd41c94180b46f3b",
  tetherNativeUsdtMetadata: "0x357b0b74bc833e95a115ad22604854d6b0fca151cecd94111770e5d6ffc9dc2b",
} as const;

export async function checkAptosAgentPreflight(
  opts: AptosPreflightOptions
): Promise<AptosPreflightResult> {
  const base = (opts.apiBaseUrl || "https://api.skdatalabs.com").replace(/\/+$/, "");
  const resp = await fetch(`${base}/v1/aptos/preflight?account=${encodeURIComponent(opts.account)}`, {
    headers: { Accept: "application/json" },
  });
  if (!resp.ok) {
    throw new Error(`Aptos preflight HTTP ${resp.status}`);
  }
  return (await resp.json()) as AptosPreflightResult;
}
