"use client";

import { useEffect, useState } from "react";
import { fetchAssetDetails, fetchTelemetry } from "@/lib/api/assets";
import type { AssetDetails, TelemetryResponse } from "@/types/api";
import { useDashboardStore } from "@/stores/dashboard-store";

function ReadingRow({
  name,
  unit,
  value,
  breached,
}: {
  name: string;
  unit: string;
  value: number;
  breached?: boolean;
}) {
  return (
    <div
      className={`flex items-baseline justify-between rounded-md border px-3 py-2 text-sm ${
        breached
          ? "border-red-500/60 bg-red-950/40 text-red-100 animate-pulse"
          : "border-zinc-800 bg-zinc-900/50 text-zinc-200"
      }`}
    >
      <span className="text-zinc-400">{name}</span>
      <span className="font-mono text-zinc-100">
        {value.toFixed(1)} <span className="text-xs text-zinc-500">{unit}</span>
      </span>
    </div>
  );
}

export function LiveTelemetrySection() {
  const selectedId = useDashboardStore((s) => s.selectedAssetId);
  const setActiveAlerts = useDashboardStore((s) => s.setActiveAlerts);
  const [details, setDetails] = useState<AssetDetails | null>(null);
  const [telemetry, setTelemetry] = useState<TelemetryResponse | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadDetails() {
      if (!selectedId) {
        setDetails(null);
        return;
      }
      try {
        const d = await fetchAssetDetails(selectedId);
        if (!cancelled) setDetails(d);
      } catch {
        if (!cancelled) setDetails(null);
      }
    }
    void loadDetails();
    return () => {
      cancelled = true;
    };
  }, [selectedId]);

  useEffect(() => {
    let cancelled = false;
    async function poll() {
      try {
        const t = await fetchTelemetry(selectedId);
        if (cancelled) return;
        setTelemetry(t);
        setErr(null);
        setActiveAlerts(t.alerts.map((a) => a.id));
      } catch {
        if (!cancelled) setErr("Telemetry unavailable");
      }
    }
    void poll();
    const id = window.setInterval(() => void poll(), 2000);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, [selectedId, setActiveAlerts]);

  const scopeLabel =
    telemetry?.scope === "factory" || !selectedId
      ? "Factory metrics"
      : "Asset telemetry";

  return (
    <section className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
        Live telemetry
      </h3>
      <p className="mt-0.5 text-xs text-cyan-500/90">{scopeLabel}</p>
      <div className="mt-3 space-y-3">
        {details ? (
          <div className="rounded-md border border-zinc-800 bg-zinc-950/50 p-2">
            <h4 className="text-sm font-medium text-zinc-100">{details.name}</h4>
            <dl className="mt-1 space-y-0.5 text-[11px] text-zinc-400">
              <div className="flex justify-between gap-2">
                <dt>Tag</dt>
                <dd className="font-mono text-zinc-300">{details.tagId}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt>Manufacturer</dt>
                <dd className="text-zinc-300">{details.manufacturer}</dd>
              </div>
            </dl>
          </div>
        ) : !selectedId ? (
          <p className="text-xs text-zinc-500">
            No asset selected — aggregated site readings below.
          </p>
        ) : (
          <p className="text-xs text-zinc-500">Loading asset metadata…</p>
        )}

        {err ? <p className="text-xs text-red-400">{err}</p> : null}

        {telemetry?.alerts.length ? (
          <ul className="space-y-1.5">
            {telemetry.alerts.map((a) => (
              <li
                key={a.id}
                className="rounded border border-red-600/40 bg-red-950/25 px-2 py-1.5 text-[11px] text-red-200"
              >
                {a.message}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="space-y-1.5">
          {telemetry?.readings.map((r) => (
            <ReadingRow
              key={r.name}
              name={r.name}
              unit={r.unit}
              value={r.value}
              breached={r.breached}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
