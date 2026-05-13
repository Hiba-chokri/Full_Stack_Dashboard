"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentType } from "react";

type Item = {
  id: string;
  href: string;
  label: string;
  Icon: ComponentType<{ className?: string }>;
};

function IconOverview({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" strokeLinejoin="round" />
    </svg>
  );
}

function IconAssets({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function IconAnalytics({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M4 19h16M7 15l3-4 3 2 4-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconReports({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M9 12h6M9 16h6M14 2H8a2 2 0 0 0-2 2v16l4-2 4 2V4a2 2 0 0 0-2-2Z" strokeLinejoin="round" />
    </svg>
  );
}

function IconSettings({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" strokeLinecap="round" />
    </svg>
  );
}

const mainItems: Item[] = [
  { id: "overview", href: "/dashboard", label: "Overview", Icon: IconOverview },
  { id: "assets", href: "#", label: "Assets", Icon: IconAssets },
  { id: "analytics", href: "#", label: "Analytics", Icon: IconAnalytics },
  { id: "reports", href: "#", label: "Reports", Icon: IconReports },
];

const systemItems: Item[] = [
  { id: "settings", href: "#", label: "Settings", Icon: IconSettings },
];

const allItems: Item[] = [...mainItems, ...systemItems];

function NavItem({
  item,
  pathname,
  layout,
}: {
  item: Item;
  pathname: string | null;
  layout: "compact" | "rail";
}) {
  const active = item.href !== "#" && pathname === item.href;
  const iconClass = `size-5 shrink-0 ${active ? "text-cyan-300" : "text-zinc-400"}`;

  const compact =
    "flex min-w-0 flex-col items-center gap-1 rounded-lg border border-transparent px-0.5 py-2 text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900/90";

  const rail =
    "flex w-full min-w-0 flex-col gap-1.5 rounded-lg border border-transparent px-2 py-2.5 text-left text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900/80 lg:items-start";

  const activeRing = active
    ? layout === "compact"
      ? "border-cyan-800/70 bg-cyan-950/60 text-cyan-50 ring-1 ring-cyan-600/40"
      : "border-cyan-800/60 bg-cyan-950/55 text-cyan-50 shadow-[inset_0_0_0_2px] shadow-cyan-500/35"
    : "";

  const className = `${layout === "compact" ? compact : rail} ${activeRing}`.trim();

  const labelClass =
    layout === "compact"
      ? "max-w-full truncate text-center text-[0.7rem] font-medium leading-tight"
      : "text-xs font-medium leading-snug";

  const body = (
    <>
      <span className={layout === "compact" ? "flex justify-center" : "flex justify-start"}>
        <item.Icon className={iconClass} />
      </span>
      <span className={labelClass}>{item.label}</span>
    </>
  );

  if (item.href === "#") {
    return (
      <button type="button" className={className} title={`${item.label} (coming soon)`}>
        {body}
      </button>
    );
  }

  return (
    <Link href={item.href} className={className} aria-current={active ? "page" : undefined}>
      {body}
    </Link>
  );
}

export function NavRail() {
  const pathname = usePathname();

  return (
    <nav
      className="shrink-0 border-b border-zinc-800 bg-zinc-950/95 lg:flex lg:min-w-0 lg:flex-col lg:border-b-0 lg:border-r lg:border-zinc-800"
      aria-label="Primary navigation"
    >
      <div className="grid grid-cols-5 gap-1 p-2 lg:hidden">
        {allItems.map((item) => (
          <NavItem key={item.id} item={item} pathname={pathname} layout="compact" />
        ))}
      </div>

      <div className="hidden min-w-0 flex-col gap-1 py-2 pl-2 pr-1 lg:flex lg:max-w-[9.5rem]">
        <div className="border-b border-zinc-800/80 px-2 pb-3">
          <p className="text-xs font-semibold tracking-tight text-zinc-100">Workspace</p>
          <p className="mt-1 text-[0.65rem] leading-snug text-zinc-500">
            Open a section of the command center
          </p>
        </div>

        <p className="px-2 pt-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-zinc-500">
          Views
        </p>
        <div className="flex flex-col gap-1">
          {mainItems.map((item) => (
            <NavItem key={item.id} item={item} pathname={pathname} layout="rail" />
          ))}
        </div>

        <div className="mx-2 my-2 h-px shrink-0 bg-zinc-800" role="separator" />

        <p className="px-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-zinc-500">
          System
        </p>
        <div className="flex flex-col gap-1">
          {systemItems.map((item) => (
            <NavItem key={item.id} item={item} pathname={pathname} layout="rail" />
          ))}
        </div>
      </div>
    </nav>
  );
}
