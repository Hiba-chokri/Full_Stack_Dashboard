"use client";

import { useEffect, useState } from "react";
import { fetchDashboardSummary } from "@/lib/api/dashboard";
import type { DashboardSummary } from "@/types/api";
import { LiveTelemetrySection } from "@/components/dashboard/LiveTelemetrySection";
import { OperationalKnowledgeGraph } from "@/components/dashboard/OperationalKnowledgeGraph";

function ProductionTrendChart({ values }: { values: number[] }) {
  if (values.length < 2) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const w = 100;
  const h = 44;
  const points = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - ((v - min) / range) * (h - 4) - 2;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="aspect-[25/11] w-full max-h-24 min-h-0 text-blue-500"
      preserveAspectRatio="none"
      aria-hidden
    >
      <line
        x1="0"
        y1={h - 1}
        x2={w}
        y2={h - 1}
        className="stroke-zinc-800"
        strokeWidth="0.5"
      />
      <polyline
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
        strokeLinecap="round"
        points={points}
      />
    </svg>
  );
}

export function RightAnalyticsColumn() {
  const [data, setData] = useState<DashboardSummary | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const s = await fetchDashboardSummary();
        if (!cancelled) setData(s);
      } catch {
        if (!cancelled) setData(null);
      }
    }
    void load();
    const id = window.setInterval(() => void load(), 5000);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, []);

  const trend = data?.productionTrend ?? [];
  const downtime = data?.downtime ?? [];
  const maintenance = data?.maintenance ?? [];
  const maxHours = Math.max(...downtime.map((d) => d.hours), 0.01);

  return (
    <aside className="flex min-h-0 min-w-0 flex-col overflow-hidden bg-zinc-950">
      <div className="min-h-0 flex-1 space-y-3 overflow-auto p-3">
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Production trend (Bottles/hr)
          </h3>
          <p className="mt-2 text-[10px] text-zinc-600">Last 24 intervals</p>
          <div className="mt-1">
            <ProductionTrendChart values={trend} />
          </div>
        </div>

        <OperationalKnowledgeGraph />

        <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Down-time analysis (by cause)
          </h3>
          <p className="mb-2 mt-1 text-[10px] text-zinc-600">Hours</p>
          <ul className="space-y-2">
            {downtime.map((d) => (
              <li key={d.cause} className="text-xs">
                <div className="mb-0.5 flex justify-between gap-2 text-zinc-400">
                  <span className="truncate">{d.cause}</span>
                  <span className="shrink-0 font-mono text-zinc-300">
                    {d.hours.toFixed(1)}h
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-blue-500/80"
                    style={{ width: `${(d.hours / maxHours) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Maintenance schedule
          </h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-0 text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-500">
                  <th className="pb-1 pr-2 font-medium">Task</th>
                  <th className="pb-1 pr-2 font-medium">Asset</th>
                  <th className="pb-1 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {maintenance.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-zinc-800/80 text-zinc-300 last:border-0"
                  >
                    <td className="py-1.5 pr-2 align-top">{row.task}</td>
                    <td className="py-1.5 pr-2 align-top text-zinc-400">
                      {row.asset}
                    </td>
                    <td className="whitespace-nowrap py-1.5 align-top font-mono text-zinc-500">
                      {row.scheduled}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <LiveTelemetrySection />
      </div>
    </aside>
  );
}
