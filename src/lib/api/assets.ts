import type {
  AssetDetails,
  AssetNode,
  TelemetryResponse,
} from "@/types/api";

export async function fetchAssetTree(): Promise<AssetNode[]> {
  const res = await fetch("/api/assets/tree");
  if (!res.ok) throw new Error("Failed to load asset tree");
  const data = (await res.json()) as { tree: AssetNode[] };
  return data.tree;
}

export async function fetchAssetDetails(id: string): Promise<AssetDetails> {
  const res = await fetch(`/api/assets/${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error("Asset not found");
  return res.json() as Promise<AssetDetails>;
}

export async function fetchTelemetry(
  assetId: string | null,
): Promise<TelemetryResponse> {
  const q = assetId ? `?assetId=${encodeURIComponent(assetId)}` : "";
  const res = await fetch(`/api/telemetry${q}`);
  if (!res.ok) throw new Error("Telemetry unavailable");
  return res.json() as Promise<TelemetryResponse>;
}
