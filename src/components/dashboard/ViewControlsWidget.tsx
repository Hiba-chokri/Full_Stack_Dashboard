"use client";

import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CircleArrowDown,
  CircleArrowLeft,
  CircleArrowRight,
  CircleArrowUp,
  MoreVertical,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useOrbitCameraActions } from "@/hooks/useOrbitCameraActions";

function ControlBtn({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-200 transition hover:border-cyan-500/40 hover:bg-white/10 hover:text-white disabled:pointer-events-none disabled:opacity-35"
    >
      {children}
    </button>
  );
}

export function ViewControlsWidget({
  variant = "floating",
}: {
  variant?: "floating" | "embedded";
}) {
  const {
    controlsReady,
    orbitLeft,
    orbitRight,
    orbitUp,
    orbitDown,
    zoomIn,
    zoomOut,
    panLeft,
    panRight,
    panUp,
    panDown,
  } = useOrbitCameraActions();

  const disabled = !controlsReady;
  const iconClass = "size-4 shrink-0";

  const shellClass =
    variant === "embedded"
      ? "w-full min-w-0 rounded-lg border border-zinc-800/90 bg-zinc-900/80 p-3 shadow-inner backdrop-blur-sm"
      : "pointer-events-auto absolute bottom-[clamp(0.75rem,3vh,1.5rem)] left-[clamp(0.75rem,3vw,1.5rem)] z-30 w-[min(100%-1.5rem,20rem)] max-w-sm rounded-xl border border-white/10 bg-gray-900/80 p-3 shadow-2xl shadow-black/50 backdrop-blur-md";

  return (
    <div className={shellClass}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <h3 className="text-xs font-semibold tracking-wide text-zinc-100">
          View Controls
        </h3>
        <button
          type="button"
          className="rounded p-1 text-zinc-500 transition hover:bg-white/10 hover:text-zinc-200"
          title="More options (placeholder)"
          aria-label="More options"
        >
          <MoreVertical className="size-4" />
        </button>
      </div>

      {!controlsReady ? (
        <p className="mb-2 text-[10px] text-amber-200/90">
          Connecting to camera…
        </p>
      ) : null}

      <div
        className={
          variant === "embedded"
            ? "relative w-full min-w-0"
            : "relative mx-auto w-full max-w-[12rem]"
        }
      >
        <div className="flex flex-col items-center gap-y-1">
          <ControlBtn label="Orbit up" onClick={orbitUp} disabled={disabled}>
            <CircleArrowUp className={iconClass} />
          </ControlBtn>

          <div className="flex items-center justify-center gap-x-1">
            <ControlBtn label="Orbit left" onClick={orbitLeft} disabled={disabled}>
              <CircleArrowLeft className={iconClass} />
            </ControlBtn>

            <div
              className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-zinc-600 via-zinc-700 to-zinc-900 shadow-inner"
              aria-hidden
            >
              <div className="size-7 rounded-full bg-gradient-to-br from-zinc-400/90 to-zinc-700 shadow-md ring-1 ring-white/20" />
            </div>

            <ControlBtn label="Orbit right" onClick={orbitRight} disabled={disabled}>
              <CircleArrowRight className={iconClass} />
            </ControlBtn>
          </div>

          <ControlBtn label="Orbit down" onClick={orbitDown} disabled={disabled}>
            <CircleArrowDown className={iconClass} />
          </ControlBtn>
        </div>

        <p className="mb-1 mt-3 text-center text-[9px] font-semibold uppercase tracking-wider text-zinc-500">
          Pan
        </p>
        <div className="flex justify-center gap-1">
          <ControlBtn label="Pan left" onClick={panLeft} disabled={disabled}>
            <ArrowLeft className={iconClass} />
          </ControlBtn>
          <ControlBtn label="Pan up" onClick={panUp} disabled={disabled}>
            <ArrowUp className={iconClass} />
          </ControlBtn>
          <ControlBtn label="Pan down" onClick={panDown} disabled={disabled}>
            <ArrowDown className={iconClass} />
          </ControlBtn>
          <ControlBtn label="Pan right" onClick={panRight} disabled={disabled}>
            <ArrowRight className={iconClass} />
          </ControlBtn>
        </div>

        <p className="mb-1 mt-3 text-center text-[9px] font-semibold uppercase tracking-wider text-zinc-500">
          Zoom
        </p>
        <div className="flex justify-center gap-2">
          <ControlBtn label="Zoom out" onClick={zoomOut} disabled={disabled}>
            <ZoomOut className={iconClass} />
          </ControlBtn>
          <ControlBtn label="Zoom in" onClick={zoomIn} disabled={disabled}>
            <ZoomIn className={iconClass} />
          </ControlBtn>
        </div>
      </div>
    </div>
  );
}
