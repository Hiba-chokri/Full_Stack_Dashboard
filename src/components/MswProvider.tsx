"use client";

import { useEffect, useState } from "react";

const mocking = process.env.NEXT_PUBLIC_API_MOCKING === "enabled";

export function MswProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(!mocking);

  useEffect(() => {
    if (!mocking) return;
    let cancelled = false;
    void import("@/mocks/browser").then(async ({ worker }) => {
      await worker.start({
        onUnhandledRequest: "bypass",
        quiet: true,
      });
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (mocking && !ready) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-zinc-950 text-sm text-zinc-400">
        Starting mock API…
      </div>
    );
  }

  return <>{children}</>;
}
