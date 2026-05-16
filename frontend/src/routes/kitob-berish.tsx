import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BookCheck, Calendar, CheckCircle2, User as UserIcon, BookOpen } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { books, users } from "@/lib/mock-data";

export const Route = createFileRoute("/kitob-berish")({
  head: () => ({ meta: [{ title: "Kitob berish — Kutubxona Tizimi" }] }),
  component: BorrowPage,
});

function defaultDue() {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  return d.toISOString().slice(0, 10);
}

function BorrowPage() {
  const [userId, setUserId] = useState("");
  const [bookId, setBookId] = useState("");
  const [due, setDue] = useState(defaultDue());
  const [success, setSuccess] = useState<{ user: string; book: string; due: string } | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const u = users.find((x) => x.id === userId);
    const b = books.find((x) => x.id === bookId);
    if (!u || !b) return;
    setSuccess({ user: u.name, book: b.title, due });
    toast.success("Kitob muvaffaqiyatli berildi");
    setUserId("");
    setBookId("");
    setDue(defaultDue());
  };

  const availableBooks = books.filter((b) => b.available > 0);

  return (
    <DashboardLayout
      title="Kitob berish"
      subtitle="Foydalanuvchiga yangi kitob biriktiring."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border shadow-soft lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Yangi qarz yozuvi</CardTitle>
            <p className="text-xs text-muted-foreground">Quyidagi maydonlarni to'ldiring</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-5">
              <div className="space-y-2">
                <Label className="flex items-center gap-1.5"><UserIcon className="h-3.5 w-3.5" /> Foydalanuvchi</Label>
                <Select value={userId} onValueChange={setUserId} required>
                  <SelectTrigger><SelectValue placeholder="Foydalanuvchini tanlang" /></SelectTrigger>
                  <SelectContent>
                    {users.map((u) => (
                      <SelectItem key={u.id} value={u.id}>
                        {u.name} — {u.phone}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5" /> Kitob</Label>
                <Select value={bookId} onValueChange={setBookId} required>
                  <SelectTrigger><SelectValue placeholder="Kitobni tanlang" /></SelectTrigger>
                  <SelectContent>
                    {availableBooks.map((b) => (
                      <SelectItem key={b.id} value={b.id}>
                        {b.title} — {b.author} ({b.available} ta mavjud)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="due" className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" /> Qaytarish sanasi
                </Label>
                <Input id="due" type="date" value={due} onChange={(e) => setDue(e.target.value)} required />
              </div>

              <div className="flex gap-2 pt-2">
                <Button type="submit" disabled={!userId || !bookId}>
                  <BookCheck className="h-4 w-4" />
                  Kitob berish
                </Button>
                <Button type="button" variant="outline" onClick={() => { setUserId(""); setBookId(""); setDue(defaultDue()); setSuccess(null); }}>
                  Tozalash
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Holat</CardTitle>
          </CardHeader>
          <CardContent>
            {success ? (
              <div className="rounded-lg border border-success/30 bg-success/5 p-4">
                <div className="mb-2 flex items-center gap-2 text-success">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-medium">Muvaffaqiyatli</span>
                </div>
                <dl className="space-y-1.5 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">Foydalanuvchi</dt>
                    <dd className="font-medium text-right">{success.user}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">Kitob</dt>
                    <dd className="font-medium text-right">{success.book}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">Qaytarish</dt>
                    <dd className="font-medium tabular-nums">{success.due}</dd>
                  </div>
                </dl>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                  <BookCheck className="h-4 w-4 text-accent-foreground" />
                </div>
                <p className="text-sm font-medium">Kutilmoqda</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Forma to'ldirilgach, natija shu yerda ko'rinadi.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
