import { ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  ArrowRightLeft,
  Undo2,
  BarChart3,
  Settings,
  LogOut,
  Library,
  Bell,
  Search,
  User,
  BookMarked,
} from "lucide-react";
import { clearSession, roleLabel, useSession } from "@/lib/auth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/dashboard", label: "Boshqaruv paneli", icon: LayoutDashboard },
  { to: "/kitoblar", label: "Kitoblar", icon: BookOpen },
  { to: "/foydalanuvchilar", label: "Foydalanuvchilar", icon: Users },
  { to: "/kitob-berish", label: "Kitob berish", icon: ArrowRightLeft },
  { to: "/kitob-qaytarish", label: "Kitob qaytarish", icon: Undo2 },
  { to: "/hisobotlar", label: "Hisobotlar", icon: BarChart3 },
  { to: "/sozlamalar", label: "Sozlamalar", icon: Settings },
] as const;

const userNav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/kitoblar", label: "Kitoblar", icon: BookOpen },
  { to: "/mening-kitoblarim", label: "Mening kitoblarim", icon: BookMarked },
  { to: "/profil", label: "Profil", icon: User },
] as const;

interface Props {
  children: ReactNode;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

export function DashboardLayout({ children, title, subtitle, actions }: Props) {
  const session = useSession();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const items = session?.role === "user" ? userNav : nav;

  const handleLogout = () => {
    clearSession();
    navigate({ to: "/" });
  };

  const initials = (session?.name ?? "KT")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
        <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-soft">
            <Library className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-sidebar-foreground">Kutubxona</p>
            <p className="text-xs text-muted-foreground">Boshqaruv tizimi</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {items.map((item) => {
            const active = pathname === item.to;
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4 transition-colors",
                    active ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
                  )}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-sidebar-border p-3">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-sidebar-foreground/80 transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="h-4 w-4" />
            Chiqish
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-border bg-background/80 px-6 backdrop-blur">
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Kitob, foydalanuvchi qidirish..."
              className="h-9 pl-9 bg-secondary/60 border-transparent focus-visible:bg-card"
            />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-destructive" />
            </Button>
            <div className="flex items-center gap-3 border-l border-border pl-3">
              <div className="text-right leading-tight">
                <p className="text-sm font-medium">{session?.name ?? "Mehmon"}</p>
                <p className="text-xs text-muted-foreground">
                  {session ? roleLabel(session.role) : "—"}
                </p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
                {initials}
              </div>
            </div>
          </div>
        </header>

        {/* Page header + content */}
        <main className="flex-1 px-6 py-8">
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
                {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
              </div>
              {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
            </div>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
