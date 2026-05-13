import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ViewMode = "3d" | "2d";

type DashboardState = {
  selectedAssetId: string | null;
  viewMode: ViewMode;
  activeAlerts: string[];
  setSelectedAssetId: (id: string | null) => void;
  setViewMode: (mode: ViewMode) => void;
  setActiveAlerts: (ids: string[]) => void;
};

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set) => ({
      selectedAssetId: null,
      viewMode: "3d",
      activeAlerts: [],
      setSelectedAssetId: (id) => set({ selectedAssetId: id }),
      setViewMode: (viewMode) => set({ viewMode }),
      setActiveAlerts: (activeAlerts) => set({ activeAlerts }),
    }),
    {
      name: "dt-dashboard",
      partialize: (s) => ({ viewMode: s.viewMode }),
    },
  ),
);
