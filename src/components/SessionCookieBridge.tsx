"use client";

import { useEffect } from "react";
import { setSessionCookie } from "@/lib/session-cookie";
import { useAuthStore } from "@/stores/auth-store";

/** Keeps non-httpOnly session cookie in sync after Zustand rehydration (middleware reads cookie). */
export function SessionCookieBridge() {
  useEffect(() => {
    const persist = useAuthStore.persist;
    const sync = () => {
      const { token } = useAuthStore.getState();
      if (token) setSessionCookie(token);
    };
    if (persist.hasHydrated()) sync();
    const unsub = persist.onFinishHydration(() => {
      sync();
    });
    return unsub;
  }, []);
  return null;
}
