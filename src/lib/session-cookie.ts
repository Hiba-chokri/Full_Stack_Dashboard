const SESSION_COOKIE = "dt_session";

export function setSessionCookie(token: string, maxAgeSec = 60 * 60 * 24 * 7) {
  if (typeof document === "undefined") return;
  document.cookie = `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; Max-Age=${maxAgeSec}; SameSite=Lax`;
}

export function clearSessionCookie() {
  if (typeof document === "undefined") return;
  document.cookie = `${SESSION_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
}

export function readSessionCookie(): string | null {
  if (typeof document === "undefined") return null;
  const row = document.cookie
    .split("; ")
    .find((r) => r.startsWith(`${SESSION_COOKIE}=`));
  if (!row) return null;
  return decodeURIComponent(row.slice(SESSION_COOKIE.length + 1));
}
