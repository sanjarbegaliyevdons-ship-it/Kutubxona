import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRightLeft,
  BookCheck,
  BookOpen,
  CalendarClock,
  Plus,
  UserCircle,
  UserPlus,
  Users,
} from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { StatusBadge } from "@/components/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { books, borrows, users, isOverdue } from "@/lib/mock-data";
import { useSession } from "@/lib/auth";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Boshqaruv paneli — Kutubxona Tizimi" }] }),
  component: DashboardPage,
});

const stats = () => {
  const totalBooks = books.reduce((s, b) => s + b.total, 0);
  const lent = borrows.filter((b) => !b.returned).length;
  const overdue = borrows.filter(isOverdue).length;
  return { totalBooks, lent, overdue, users: users.length };
};

function DashboardPage() {
  const session = useSession();
  if (session?.role === "user") return <UserDashboard />;

  const s = stats();
  const recent = [...borrows].sort((a, b) => b.borrowedAt.localeCompare(a.borrowedAt)).slice(0, 6);

  const cards = [
    {
      label: "Jami kitoblar",
      value: s.totalBooks,
      icon: BookOpen,
      tone: "primary" as const,
      hint: `${books.length} ta nom`,
    },
    {
      label: "Berilgan kitoblar",
      value: s.lent,
      icon: ArrowRightLeft,
      tone: "info" as const,
      hint: "Hozirda qaytarilmagan",
    },
    {
      label: "Kechikkan kitoblar",
      value: s.overdue,
      icon: AlertTriangle,
      tone: "danger" as const,
      hint: "E'tibor talab qiladi",
    },
    {
      label: "Foydalanuvchilar",
      value: s.users,
      icon: Users,
      tone: "success" as const,
      hint: "Ro'yxatdan o'tgan",
    },
  ];

  return (
    <DashboardLayout
      title="Boshqaruv paneli"
      subtitle="Kutubxonangizning umumiy holati va so'nggi harakatlar."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Card key={c.label} className="border-border shadow-soft">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">{c.label}</p>
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                      c.tone === "primary"
                        ? "bg-primary/10 text-primary"
                        : c.tone === "info"
                          ? "bg-accent text-accent-foreground"
                          : c.tone === "danger"
                            ? "bg-destructive/10 text-destructive"
                            : "bg-success/10 text-success"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-3 text-3xl font-semibold tracking-tight">{c.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{c.hint}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <Card className="border-border shadow-soft lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Oxirgi berilgan kitoblar</CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">So'nggi 6 ta yozuv</p>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link to="/kitob-qaytarish">Hammasini ko'rish</Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Kitob</TableHead>
                  <TableHead>Foydalanuvchi</TableHead>
                  <TableHead>Qaytarish</TableHead>
                  <TableHead className="text-right">Holat</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recent.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-medium">{r.bookTitle}</TableCell>
                    <TableCell className="text-muted-foreground">{r.userName}</TableCell>
                    <TableCell className="text-muted-foreground">{r.dueAt}</TableCell>
                    <TableCell className="text-right">
                      {r.returned ? (
                        <StatusBadge tone="returned">Qaytarildi</StatusBadge>
                      ) : isOverdue(r) ? (
                        <StatusBadge tone="overdue">Kechikkan</StatusBadge>
                      ) : (
                        <StatusBadge tone="active">Aktiv</StatusBadge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Tezkor amallar</CardTitle>
            <p className="text-xs text-muted-foreground">Tez-tez ishlatiladigan operatsiyalar</p>
          </CardHeader>
          <CardContent className="space-y-2">
            <QuickAction
              to="/kitoblar"
              icon={Plus}
              title="Kitob qo'shish"
              desc="Yangi kitob nomi qo'shing"
            />
            <QuickAction
              to="/foydalanuvchilar"
              icon={UserPlus}
              title="Foydalanuvchi qo'shish"
              desc="Yangi a'zo ro'yxatdan o'tkazing"
            />
            <QuickAction
              to="/kitob-berish"
              icon={BookCheck}
              title="Kitob berish"
              desc="Foydalanuvchiga kitob bering"
            />
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

function UserDashboard() {
  const active = borrows.filter((b) => b.userId === "u1" && !b.returned);
  const nearDue = active.filter((b) => {
    const days = Math.ceil((new Date(b.dueAt).getTime() - Date.now()) / 86_400_000);
    return days >= 0 && days <= 5;
  });
  const overdue = active.filter(isOverdue);
  const recommended = books.filter((b) => b.available > 0).slice(0, 4);

  const cards = [
    {
      label: "Olingan kitoblar",
      value: active.length,
      icon: BookOpen,
      tone: "primary" as const,
      hint: "Hozir qo'lingizda",
    },
    {
      label: "Yaqin qaytarish",
      value: nearDue.length,
      icon: CalendarClock,
      tone: "info" as const,
      hint: "5 kun ichida",
    },
    {
      label: "Kechikkan kitoblar",
      value: overdue.length,
      icon: AlertTriangle,
      tone: "danger" as const,
      hint: "E'tibor talab qiladi",
    },
  ];

  return (
    <DashboardLayout title="Dashboard" subtitle="Kitoblaringiz, qaytarish sanalari va tavsiyalar.">
      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Card key={c.label} className="border-border shadow-soft">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">{c.label}</p>
                  <div
                    className={
                      c.tone === "danger"
                        ? "flex h-9 w-9 items-center justify-center rounded-lg bg-destructive/10 text-destructive"
                        : c.tone === "info"
                          ? "flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground"
                          : "flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary"
                    }
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-3 text-3xl font-semibold tracking-tight">{c.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{c.hint}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <Card className="border-border shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Profil</CardTitle>
            <p className="text-xs text-muted-foreground">Kutubxona a'zoligi</p>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <UserCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="font-medium">Aliyev Sardor</p>
              <p className="text-sm text-muted-foreground">Role: Foydalanuvchi</p>
              <p className="mt-1 text-xs text-muted-foreground">+998 90 123 45 67</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Tavsiya etilgan kitoblar</CardTitle>
            <p className="text-xs text-muted-foreground">Mavjud kitoblardan qisqa tanlov</p>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {recommended.map((book) => (
              <div
                key={book.id}
                className="rounded-lg border border-border bg-card p-3 transition-all hover:border-primary/40 hover:shadow-soft"
              >
                <p className="font-medium">{book.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{book.author}</p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <StatusBadge tone="available">Mavjud</StatusBadge>
                  <span className="text-xs text-muted-foreground">{book.category}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

function QuickAction({
  to,
  icon: Icon,
  title,
  desc,
}: {
  to: string;
  icon: typeof Plus;
  title: string;
  desc: string;
}) {
  return (
    <Link
      to={to}
      className="flex items-start gap-3 rounded-lg border border-border bg-card p-3 transition-all hover:border-primary/40 hover:shadow-soft"
    >
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
    </Link>
  );
}
