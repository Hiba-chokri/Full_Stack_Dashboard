import { create } from "zustand";
import type { OrbitControls } from "three-stdlib";

type ViewportControlsState = {
  orbitControls: OrbitControls | null;
  setOrbitControls: (controls: OrbitControls | null) => void;
};

export const useViewportControlsStore = create<ViewportControlsState>((set) => ({
  orbitControls: null,
  setOrbitControls: (orbitControls) => set({ orbitControls }),
}));
