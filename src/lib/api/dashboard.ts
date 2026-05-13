import type { DashboardSummary } from "@/types/api";

export async function fetchDashboardSummary(): Promise<DashboardSummary> {
  const res = await fetch("/api/dashboard/summary");
  if (!res.ok) throw new Error("Dashboard summary unavailable");
  return res.json() as Promise<DashboardSummary>;
}
