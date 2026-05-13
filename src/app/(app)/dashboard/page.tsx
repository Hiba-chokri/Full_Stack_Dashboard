import { CanvasStage } from "@/components/dashboard/CanvasStage";
import { KpiStrip } from "@/components/dashboard/KpiStrip";
import { LeftWorkbench } from "@/components/dashboard/LeftWorkbench";
import { RightAnalyticsColumn } from "@/components/dashboard/RightAnalyticsColumn";

export default function DashboardPage() {
  return (
    <>
      <KpiStrip />
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div className="grid h-full min-h-0 w-full min-w-0 grid-cols-1 grid-rows-[minmax(0,0.9fr)_minmax(0,1.5fr)_minmax(0,0.95fr)] gap-0 divide-y divide-zinc-800/90 overflow-hidden md:grid-rows-[minmax(0,0.85fr)_minmax(0,1.55fr)_minmax(0,0.9fr)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,2.1fr)_minmax(0,1.05fr)] lg:grid-rows-1 lg:divide-x lg:divide-y-0">
          <LeftWorkbench />
          <CanvasStage />
          <RightAnalyticsColumn />
        </div>
      </div>
    </>
  );
}
