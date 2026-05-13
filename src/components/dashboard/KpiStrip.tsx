"use client";

import { useEffect, useState } from "react";
import { fetchDashboardSummary } from "@/lib/api/dashboard";
import type { HeadlineKpis } from "@/types/api";

function OeeRing({ value }: { value: number }) {
  const r = 36;
  const c = 2 * Math.PI * r;
  const pct = Math.min(100, Math.max(0, value)) / 100;
  const dash = `${c * pct} ${c}`;
  return (
    <div className="relative flex size-16 shrink-0 items-center justify-center">
      <svg className="size-16 -rotate-90" viewBox="0 0 80 80" aria-hidden>
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          className="stroke-zinc-800"
          strokeWidth="8"
        />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          className="stroke-emerald-500"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={dash}
        />
      </svg>
      <span className="absolute text-sm font-semibold text-white">{value}%</span>
    </div>
  );
}

function KpiCard({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex min-h-0 min-w-0 flex-col justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 p-3 ${className}`}
    >
      <p className="truncate text-[11px] font-medium uppercase tracking-wide text-zinc-500">
        {title}
      </p>
      <div className="mt-1 min-w-0">{children}</div>
    </div>
  );
}

export function KpiStrip() {
  const [headline, setHeadline] = useState<HeadlineKpis | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const s = await fetchDashboardSummary();
        if (!cancelled) setHeadline(s.headline);
      } catch {
        if (!cancelled) setHeadline(null);
      }
    }
    void load();
    const id = window.setInterval(() => void load(), 5000);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, []);

  const h = headline ?? {
    oeePercent: 84,
    availabilityPercent: 91,
    performancePercent: 93,
    qualityPercent: 99.2,
    flowRateLmin: 2100,
    flowTrendUp: true,
    alertCount: 2,
  };

  return (
    <div className="min-w-0 shrink-0 overflow-x-auto border-b border-zinc-800 bg-zinc-950 px-[clamp(0.5rem,2vw,1rem)] py-2">
      <div className="grid min-w-0 w-full grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
        <KpiCard title="OEE (Water station)">
          <div className="flex items-center gap-3">
            <OeeRing value={h.oeePercent} />
          </div>
        </KpiCard>
        <KpiCard title="Availability">
          <p className="text-2xl font-semibold tabular-nums text-white">
            {h.availabilityPercent}%
          </p>
        </KpiCard>
        <KpiCard title="Performance">
          <p className="text-2xl font-semibold tabular-nums text-white">
            {h.performancePercent}%
          </p>
        </KpiCard>
        <KpiCard title="Quality">
          <p className="text-2xl font-semibold tabular-nums text-white">
            {h.qualityPercent}%
          </p>
        </KpiCard>
        <KpiCard title="Current flow rate (L/min)">
          <div className="flex items-baseline gap-2">
            <p className="text-xl font-semibold tabular-nums text-white">
              {h.flowRateLmin.toLocaleString()} L/min
            </p>
            <span
              className={
                h.flowTrendUp ? "text-emerald-400" : "text-red-400"
              }
              aria-hidden
            >
              {h.flowTrendUp ? "↑" : "↓"}
            </span>
          </div>
        </KpiCard>
        <KpiCard
          title="Active alerts"
          className="border-amber-600/40 bg-amber-950/25"
        >
          <p className="text-3xl font-bold tabular-nums text-amber-200">
            {h.alertCount}
          </p>
        </KpiCard>
      </div>
    </div>
  );
}
