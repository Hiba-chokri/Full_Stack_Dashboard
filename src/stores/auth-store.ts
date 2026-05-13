import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthUser } from "@/types/api";
import {
  clearSessionCookie,
  setSessionCookie,
} from "@/lib/session-cookie";

type AuthState = {
  token: string | null;
  user: AuthUser | null;
  setSession: (token: string, user: AuthUser) => void;
  clearSession: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setSession: (token, user) => {
        setSessionCookie(token);
        set({ token, user });
      },
      clearSession: () => {
        clearSessionCookie();
        set({ token: null, user: null });
      },
    }),
    {
      name: "dt-auth",
      partialize: (s) => ({ token: s.token, user: s.user }),
    },
  ),
);
