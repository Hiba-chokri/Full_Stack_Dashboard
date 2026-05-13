"use client";

import { useRouter } from "next/navigation";
import { logout as logoutApi } from "@/lib/api/auth";
import { useAuthStore } from "@/stores/auth-store";

export function DashboardHeader() {
  const router = useRouter();
  const token = useAuthStore((s) => s.token);
  const clearSession = useAuthStore((s) => s.clearSession);

  async function handleLogout() {
    await logoutApi(token);
    clearSession();
    router.replace("/login");
  }

  return (
    <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-950/90 px-[clamp(0.75rem,3vw,1.25rem)]">
      <div className="flex min-w-0 items-baseline gap-2">
        <span className="truncate text-sm font-semibold tracking-tight text-zinc-100">
          Digital Twin
        </span>
        <span className="hidden text-xs text-zinc-500 sm:inline">
          Command Center
        </span>
      </div>
      <button
        type="button"
        onClick={() => void handleLogout()}
        className="rounded-md border border-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-500 hover:text-white"
      >
        Log out
      </button>
    </header>
  );
}
