import type { LoginResponse } from "@/types/api";

const json = { "Content-Type": "application/json" };

export async function signup(username: string, password: string) {
  const res = await fetch("/api/auth/signup", {
    method: "POST",
    headers: json,
    body: JSON.stringify({ username, password }),
  });
  const data = (await res.json().catch(() => ({}))) as { error?: string };
  if (!res.ok) {
    throw new Error(data.error ?? "Signup failed");
  }
}

export async function login(username: string, password: string) {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: json,
    body: JSON.stringify({ username, password }),
  });
  const data = (await res.json().catch(() => ({}))) as LoginResponse & {
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data.error ?? "Login failed");
  }
  return { token: data.token, user: data.user };
}

export async function logout(token: string | null) {
  if (!token) return;
  await fetch("/api/auth/logout", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  }).catch(() => {});
}
