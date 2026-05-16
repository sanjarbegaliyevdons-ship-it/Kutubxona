import { useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Library, Lock, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { setSession, type Role } from "@/lib/auth";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kirish — Kutubxona Tizimi" },
      { name: "description", content: "Kutubxona boshqaruv tizimi uchun kirish sahifasi." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("123456");
  const [role, setRole] = useState<Role>("admin");
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSession({ name: username || "Foydalanuvchi", role });
      navigate({ to: "/dashboard" });
    }, 500);
  };

  return (
    <div className="grid min-h-screen w-full lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-primary text-primary-foreground lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, oklch(1 0 0 / 0.15), transparent 40%), radial-gradient(circle at 80% 70%, oklch(1 0 0 / 0.12), transparent 45%)",
          }}
        />
        <div className="relative flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground/10 backdrop-blur">
            <Library className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold">Kutubxona Tizimi</span>
        </div>

        <div className="relative max-w-md space-y-4">
          <h2 className="text-3xl font-semibold leading-tight">
            Kitoblaringizni oson va aniq boshqaring.
          </h2>
          <p className="text-primary-foreground/80">
            Yagona panelda kitoblar, foydalanuvchilar, qarzlar va hisobotlar — barchasi bir joyda.
          </p>
          <div className="grid grid-cols-3 gap-3 pt-6">
            {[
              { v: "12K+", l: "Kitoblar" },
              { v: "3.2K", l: "Foydalanuvchilar" },
              { v: "98%", l: "Aniqlik" },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-lg border border-primary-foreground/15 bg-primary-foreground/5 p-3 backdrop-blur"
              >
                <p className="text-xl font-semibold">{s.v}</p>
                <p className="text-xs text-primary-foreground/70">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} Kutubxona Tizimi
        </p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center bg-background px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Library className="h-5 w-5" />
            </div>
            <span className="font-semibold">Kutubxona Tizimi</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight">Xush kelibsiz</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Hisobingizga kiring va ishni boshlang.
          </p>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="username">Foydalanuvchi nomi</Label>
              <div className="relative">
                <UserIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="pl-9"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Parol</Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  className="pl-9"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Rol</Label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { v: "admin", l: "Admin" },
                    { v: "librarian", l: "Kutubxonachi" },
                    { v: "user", l: "Foydalanuvchi" },
                  ] as const
                ).map((r) => (
                  <button
                    key={r.v}
                    type="button"
                    onClick={() => setRole(r.v)}
                    className={`rounded-md border px-3 py-2.5 text-sm font-medium transition-all ${
                      role === r.v
                        ? "border-primary bg-primary/5 text-primary shadow-soft"
                        : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    }`}
                  >
                    {r.l}
                  </button>
                ))}
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Kirilmoqda..." : "Kirish"}
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              Demo rejim — istalgan ma'lumot bilan kirishingiz mumkin.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
