"use client";

import dynamic from "next/dynamic";
import { useDashboardStore } from "@/stores/dashboard-store";

const StageR3f = dynamic(
  () =>
    import("@/components/dashboard/r3f/StageR3f").then((m) => m.StageR3f),
  { ssr: false },
);

export function CanvasStage() {
  const selectedId = useDashboardStore((s) => s.selectedAssetId);
  const viewMode = useDashboardStore((s) => s.viewMode);

  return (
    <main
      className="relative flex min-h-0 min-w-0 flex-col overflow-hidden bg-[#121212]"
      aria-label="3D viewport"
    >
      {viewMode === "3d" ? (
        <div className="relative min-h-0 flex-1">
          <StageR3f />
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 items-center justify-center border border-zinc-800/80 bg-zinc-950/40 p-6 text-center text-sm text-zinc-500">
          2D P&ID mode — canvas placeholder. Switch to 3D for orbit controls.
        </div>
      )}
      <div className="pointer-events-none absolute bottom-3 right-[clamp(0.75rem,2vw,1.25rem)] max-w-[min(100%,18ch)] text-right text-xs text-zinc-600">
        {selectedId ? (
          <span>
            Selection:{" "}
            <span className="font-mono text-zinc-500">{selectedId}</span>
            {" · "}
            <span className="uppercase">{viewMode}</span>
          </span>
        ) : (
          <span>3D viewport</span>
        )}
      </div>
    </main>
  );
}
