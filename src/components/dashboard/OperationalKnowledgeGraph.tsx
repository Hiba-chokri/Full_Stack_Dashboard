"use client";

/** In-column panel (right sidebar), not a floating overlay. */
export function OperationalKnowledgeGraph() {
  return (
    <section
      className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3"
      aria-label="Operational knowledge graph preview"
    >
      <h3 className="border-b border-zinc-800/80 pb-1 text-center text-xs font-semibold uppercase tracking-wide text-zinc-500">
        Operational knowledge graph
      </h3>
      <div className="relative mt-2 aspect-[5/3] min-h-24 w-full max-w-full">
        <svg
          className="absolute inset-0 size-full text-zinc-500"
          viewBox="0 0 200 120"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden
        >
          <line x1="30" y1="60" x2="100" y2="30" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.5" />
          <line x1="100" y1="30" x2="170" y2="55" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.5" />
          <line x1="30" y1="60" x2="95" y2="95" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.5" />
          <line x1="95" y1="95" x2="165" y2="88" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.5" />
          <line x1="100" y1="30" x2="95" y2="95" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.35" />
          <circle cx="30" cy="60" r="10" className="fill-amber-900/60 stroke-amber-600/50" strokeWidth="0.8" />
          <circle cx="100" cy="30" r="12" className="fill-cyan-950/70 stroke-cyan-600/40" strokeWidth="0.8" />
          <circle cx="170" cy="55" r="9" className="fill-zinc-800 stroke-zinc-600" strokeWidth="0.8" />
          <circle cx="95" cy="95" r="11" className="fill-red-950/50 stroke-red-600/40" strokeWidth="0.8" />
          <circle cx="165" cy="88" r="8" className="fill-zinc-800 stroke-zinc-600" strokeWidth="0.8" />
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-wrap content-start gap-1 p-1 text-[0.65rem] font-medium uppercase leading-tight text-zinc-500">
          <span className="absolute left-[4%] top-[32%] max-w-[28%] text-amber-200/80">
            Sensor_C_Alert
          </span>
          <span className="absolute left-[38%] top-[8%] max-w-[32%] text-cyan-200/80">
            Pump_2_Temp
          </span>
          <span className="absolute bottom-[18%] right-[6%] max-w-[28%] text-right text-red-200/70">
            Valve_B_Flow
          </span>
        </div>
      </div>
      <p className="mt-1 text-center text-[0.65rem] text-zinc-600">
        links to · affects · predicted_by
      </p>
    </section>
  );
}
