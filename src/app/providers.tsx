import { MswProvider } from "@/components/MswProvider";
import { SessionCookieBridge } from "@/components/SessionCookieBridge";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MswProvider>
      <SessionCookieBridge />
      {children}
    </MswProvider>
  );
}
