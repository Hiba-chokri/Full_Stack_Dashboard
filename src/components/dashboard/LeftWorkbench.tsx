"use client";

import { AssetTree } from "@/components/dashboard/AssetTree";
import { ViewControlsWidget } from "@/components/dashboard/ViewControlsWidget";
import { useDashboardStore } from "@/stores/dashboard-store";

export function LeftWorkbench() {
  const viewMode = useDashboardStore((s) => s.viewMode);
  const setViewMode = useDashboardStore((s) => s.setViewMode);

  return (
    <aside className="flex min-h-0 min-w-0 flex-col gap-2 overflow-hidden bg-zinc-950 p-2">
      <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950/60">
        <div className="shrink-0 border-b border-zinc-800 px-[clamp(0.5rem,2vw,0.75rem)] py-2">
          <h2 className="text-[11px] font-semibold uppercase leading-snug tracking-wide text-zinc-500">
            Asset Administration Shell (AAS) Hierarchy
          </h2>
        </div>
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <AssetTree />
        </div>
        <div className="shrink-0 border-t border-zinc-800 p-2">
          <p className="mb-2 px-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
            Display mode
          </p>
          <div className="flex rounded-lg border border-zinc-700 bg-zinc-900 p-0.5">
            {(["3d", "2d"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setViewMode(m)}
                className={`flex-1 rounded-md py-1.5 text-[10px] font-semibold uppercase tracking-wide ${
                  viewMode === m
                    ? "bg-cyan-700 text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="shrink-0">
        <ViewControlsWidget variant="embedded" />
      </section>
    </aside>
  );
}
