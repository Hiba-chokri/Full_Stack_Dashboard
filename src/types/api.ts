export type AuthUser = {
  username: string;
};

export type LoginResponse = {
  token: string;
  user: AuthUser;
};

export type AssetNode = {
  id: string;
  name: string;
  type: "factory" | "system" | "asset";
  status: "ok" | "warning" | "alert";
  children?: AssetNode[];
};

export type AssetDetails = {
  id: string;
  name: string;
  tagId: string;
  manufacturer: string;
  description?: string;
};

export type TelemetryReading = {
  name: string;
  unit: string;
  value: number;
  threshold?: number;
  breached?: boolean;
};

export type TelemetryResponse = {
  assetId: string | null;
  scope: "factory" | "asset";
  readings: TelemetryReading[];
  alerts: { id: string; message: string; severity: "warning" | "critical" }[];
};

export type HeadlineKpis = {
  oeePercent: number;
  availabilityPercent: number;
  performancePercent: number;
  qualityPercent: number;
  flowRateLmin: number;
  flowTrendUp: boolean;
  alertCount: number;
};

export type DowntimeCause = {
  cause: string;
  hours: number;
};

export type MaintenanceRow = {
  id: string;
  task: string;
  asset: string;
  scheduled: string;
};

export type DashboardSummary = {
  headline: HeadlineKpis;
  productionTrend: number[];
  downtime: DowntimeCause[];
  maintenance: MaintenanceRow[];
};
