// Oddiy auth holati — localStorage'da saqlanadi. Backend yo'q.
import { useEffect, useState } from "react";

export type Role = "admin" | "librarian" | "user";

const KEY = "kt_session";

export interface Session {
  name: string;
  role: Role;
}

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function setSession(s: Session) {
  localStorage.setItem(KEY, JSON.stringify(s));
}

export function clearSession() {
  localStorage.removeItem(KEY);
}

export function useSession() {
  const [session, setS] = useState<Session | null>(null);
  useEffect(() => {
    setS(getSession());
  }, []);
  return session;
}

export function roleLabel(r: Role) {
  if (r === "admin") return "Administrator";
  if (r === "librarian") return "Kutubxonachi";
  return "Foydalanuvchi";
}
