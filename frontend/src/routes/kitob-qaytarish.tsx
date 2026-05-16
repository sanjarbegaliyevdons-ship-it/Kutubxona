import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, Undo2, CheckCircle2 } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { borrows as initial, isOverdue, type BorrowRecord } from "@/lib/mock-data";

export const Route = createFileRoute("/kitob-qaytarish")({
  head: () => ({ meta: [{ title: "Kitob qaytarish — Kutubxona Tizimi" }] }),
  component: ReturnPage,
});

function ReturnPage() {
  const [list, setList] = useState<BorrowRecord[]>(initial);
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<"active" | "all">("active");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return list.filter((r) => {
      if (tab === "active" && r.returned) return false;
      if (!term) return true;
      return (
        r.bookTitle.toLowerCase().includes(term) ||
        r.userName.toLowerCase().includes(term)
      );
    });
  }, [list, q, tab]);

  const markReturned = (id: string) => {
    setList((l) =>
      l.map((r) =>
        r.id === id ? { ...r, returned: true, returnedAt: new Date().toISOString().slice(0, 10) } : r,
      ),
    );
    toast.success("Kitob qaytarildi");
  };

  return (
    <DashboardLayout
      title="Kitob qaytarish"
      subtitle="Berilgan kitoblarni qabul qiling va statusini yangilang."
    >
      <Card className="border-border shadow-soft">
        <CardContent className="p-0">
          <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
            <div className="inline-flex rounded-md border border-border bg-secondary/50 p-0.5">
              {(["active", "all"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                    tab === t ? "bg-card text-foreground shadow-soft" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t === "active" ? "Aktiv qarzlar" : "Barchasi"}
                </button>
              ))}
            </div>
            <div className="relative w-full max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Kitob yoki foydalanuvchi" value={q}
                onChange={(e) => setQ(e.target.value)} className="pl-9" />
            </div>
            <p className="ml-auto text-sm text-muted-foreground">{filtered.length} ta yozuv</p>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
                <CheckCircle2 className="h-5 w-5 text-success" />
              </div>
              <h3 className="text-base font-medium">Aktiv qarzlar yo'q</h3>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Hozircha qaytarilishi kerak bo'lgan kitoblar mavjud emas.
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Kitob</TableHead>
                  <TableHead>Foydalanuvchi</TableHead>
                  <TableHead>Berilgan</TableHead>
                  <TableHead>Qaytarish</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amal</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-medium">{r.bookTitle}</TableCell>
                    <TableCell className="text-muted-foreground">{r.userName}</TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">{r.borrowedAt}</TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">{r.dueAt}</TableCell>
                    <TableCell>
                      {r.returned ? (
                        <StatusBadge tone="returned">Qaytarildi</StatusBadge>
                      ) : isOverdue(r) ? (
                        <StatusBadge tone="overdue">Kechikkan</StatusBadge>
                      ) : (
                        <StatusBadge tone="active">Aktiv</StatusBadge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {r.returned ? (
                        <span className="text-xs text-muted-foreground">{r.returnedAt}</span>
                      ) : (
                        <Button size="sm" variant="outline" onClick={() => markReturned(r.id)}>
                          <Undo2 className="h-3.5 w-3.5" />
                          Qaytarildi
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
