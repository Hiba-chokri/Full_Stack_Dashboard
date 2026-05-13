import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-dvh w-full max-w-[100vw] flex-col items-center justify-center overflow-y-auto bg-zinc-950 px-[clamp(1rem,4vw,1.5rem)] py-[clamp(1.5rem,6vh,3rem)] text-zinc-100 supports-[height:100svh]:min-h-svh">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(34,211,238,0.12), transparent 45%), radial-gradient(circle at 80% 0%, rgba(99,102,241,0.15), transparent 40%)",
        }}
      />
      <div className="relative w-full min-w-0 max-w-md">{children}</div>
      <p className="relative mt-8 text-center text-xs text-zinc-500">
        Industrial Digital Twin ·{" "}
        <Link href="/login" className="text-cyan-400/90 hover:text-cyan-300">
          Sign in
        </Link>
      </p>
    </div>
  );
}
