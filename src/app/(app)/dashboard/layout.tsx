"use client";

import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { NavRail } from "@/components/dashboard/NavRail";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-dvh max-h-dvh min-h-0 w-full max-w-[100vw] flex-col overflow-hidden bg-zinc-950 text-zinc-100 supports-[height:100svh]:h-svh supports-[height:100svh]:max-h-svh">
      <DashboardHeader />
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden border-t border-zinc-800 lg:flex-row">
        <NavRail />
        <div className="relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
}
