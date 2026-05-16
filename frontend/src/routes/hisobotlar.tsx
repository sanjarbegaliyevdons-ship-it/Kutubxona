import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp, AlertTriangle, BookMarked } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { StatusBadge } from "@/components/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { books, borrows, users, isOverdue } from "@/lib/mock-data";

export const Route = createFileRoute("/hisobotlar")({
  head: () => ({ meta: [{ title: "Hisobotlar — Kutubxona Tizimi" }] }),
  component: ReportsPage,
});

function ReportsPage() {
  // Eng ko'p olingan kitoblar
  const counts = new Map<string, number>();
  borrows.forEach((b) => counts.set(b.bookId, (counts.get(b.bookId) ?? 0) + 1));
  const top = [...counts.entries()]
    .map(([id, count]) => ({ book: books.find((b) => b.id === id), count }))
    .filter((x) => x.book)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const overdue = borrows.filter(isOverdue);
  const active = borrows.filter((b) => !b.returned);

  const summary = [
    { label: "Aktiv qarzlar", value: active.length, icon: BookMarked, tone: "primary" as const },
    { label: "Kechikkan", value: overdue.length, icon: AlertTriangle, tone: "danger" as const },
    { label: "Eng faol kitob", value: top[0]?.count ?? 0, hint: top[0]?.book?.title, icon: TrendingUp, tone: "success" as const },
  ];

  return (
    <DashboardLayout
      title="Hisobotlar"
      subtitle="Kutubxona faoliyati bo'yicha qisqacha tahlil."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {summary.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="border-border shadow-soft">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                      s.tone === "primary" ? "bg-primary/10 text-primary" :
                      s.tone === "danger" ? "bg-destructive/10 text-destructive" :
                      "bg-success/10 text-success"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-3 text-3xl font-semibold tracking-tight">{s.value}</p>
                {s.hint && <p className="mt-1 truncate text-xs text-muted-foreground">{s.hint}</p>}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card className="border-border shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Eng ko'p olingan kitoblar</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Kitob</TableHead>
                  <TableHead>Muallif</TableHead>
                  <TableHead className="text-right">Olinish</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {top.map((t, i) => (
                  <TableRow key={t.book!.id}>
                    <TableCell className="font-medium">
                      <span className="mr-2 text-xs text-muted-foreground tabular-nums">#{i + 1}</span>
                      {t.book!.title}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{t.book!.author}</TableCell>
                    <TableCell className="text-right tabular-nums font-medium">{t.count}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Kechikkan kitoblar</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {overdue.length === 0 ? (
              <div className="px-6 py-12 text-center text-sm text-muted-foreground">
                Kechikkan kitoblar yo'q.
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Kitob</TableHead>
                    <TableHead>Foydalanuvchi</TableHead>
                    <TableHead className="text-right">Holat</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {overdue.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="font-medium">{r.bookTitle}</TableCell>
                      <TableCell className="text-muted-foreground">{r.userName}</TableCell>
                      <TableCell className="text-right">
                        <StatusBadge tone="overdue">{r.dueAt}</StatusBadge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6 border-border shadow-soft">
        <CardHeader>
          <CardTitle className="text-base">Aktiv qarzlar</CardTitle>
          <p className="text-xs text-muted-foreground">Hozirda qaytarilmagan kitoblar ro'yxati</p>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Kitob</TableHead>
                <TableHead>Foydalanuvchi</TableHead>
                <TableHead>Berilgan</TableHead>
                <TableHead>Qaytarish</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {active.map((r) => {
                const u = users.find((x) => x.id === r.userId);
                return (
                  <TableRow key={r.id}>
                    <TableCell className="font-medium">{r.bookTitle}</TableCell>
                    <TableCell className="text-muted-foreground">{u?.name ?? r.userName}</TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">{r.borrowedAt}</TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">{r.dueAt}</TableCell>
                    <TableCell className="text-right">
                      {isOverdue(r) ? (
                        <StatusBadge tone="overdue">Kechikkan</StatusBadge>
                      ) : (
                        <StatusBadge tone="active">Aktiv</StatusBadge>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
