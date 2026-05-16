import { useMemo, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search, Pencil, Trash2, BookOpen } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { books as initialBooks, bookStatus, categories, type Book } from "@/lib/mock-data";
import { useSession } from "@/lib/auth";

export const Route = createFileRoute("/kitoblar")({
  head: () => ({ meta: [{ title: "Kitoblar — Kutubxona Tizimi" }] }),
  component: BooksPage,
});

const empty: Omit<Book, "id"> = {
  title: "",
  author: "",
  category: categories[0],
  available: 1,
  total: 1,
};

function BooksPage() {
  const [list, setList] = useState<Book[]>(initialBooks);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("all");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Book | null>(null);
  const [form, setForm] = useState(empty);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const session = useSession();
  const isUser = session?.role === "user";

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return list.filter(
      (b) =>
        (category === "all" || b.category === category) &&
        (!term ||
          b.title.toLowerCase().includes(term) ||
          b.author.toLowerCase().includes(term) ||
          b.category.toLowerCase().includes(term)),
    );
  }, [category, list, q]);

  const openAdd = () => {
    setEditing(null);
    setForm(empty);
    setOpen(true);
  };

  const openEdit = (b: Book) => {
    setEditing(b);
    setForm({
      title: b.title,
      author: b.author,
      category: b.category,
      available: b.available,
      total: b.total,
    });
    setOpen(true);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (editing) {
      setList((l) => l.map((b) => (b.id === editing.id ? { ...editing, ...form } : b)));
      toast.success("Kitob ma'lumotlari yangilandi");
    } else {
      const id = `b${Date.now()}`;
      setList((l) => [{ id, ...form }, ...l]);
      toast.success("Yangi kitob qo'shildi");
    }
    setOpen(false);
  };

  const confirmDelete = () => {
    if (!deleteId) return;
    setList((l) => l.filter((b) => b.id !== deleteId));
    toast.success("Kitob o'chirildi");
    setDeleteId(null);
  };

  return (
    <DashboardLayout
      title="Kitoblar"
      subtitle={`Jami ${list.length} ta nomdagi kitob ro'yxatda.`}
      actions={
        !isUser && (
          <Button onClick={openAdd}>
            <Plus className="h-4 w-4" />
            Yangi kitob qo'shish
          </Button>
        )
      }
    >
      <Card className="border-border shadow-soft">
        <CardContent className="p-0">
          <div className="flex items-center gap-3 border-b border-border p-4">
            <div className="relative w-full max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Nomi, muallif yoki kategoriya bo'yicha qidirish"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-44">
                <SelectValue placeholder="Kategoriya" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Barcha kategoriyalar</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="ml-auto text-sm text-muted-foreground">{filtered.length} ta natija</p>
          </div>

          {filtered.length === 0 ? (
            <EmptyState onAdd={openAdd} canAdd={!isUser} />
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Nomi</TableHead>
                  <TableHead>Muallif</TableHead>
                  <TableHead>Kategoriya</TableHead>
                  <TableHead className="text-right">Mavjud</TableHead>
                  <TableHead>Holat</TableHead>
                  <TableHead className="text-right">{isUser ? "So'rov" : "Amallar"}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((b) => {
                  const s = bookStatus(b);
                  return (
                    <TableRow key={b.id}>
                      <TableCell className="font-medium">{b.title}</TableCell>
                      <TableCell className="text-muted-foreground">{b.author}</TableCell>
                      <TableCell className="text-muted-foreground">{b.category}</TableCell>
                      <TableCell className="text-right tabular-nums">
                        {b.available} / {b.total}
                      </TableCell>
                      <TableCell>
                        {s === "available" && <StatusBadge tone="available">Mavjud</StatusBadge>}
                        {s === "low" && <StatusBadge tone="low">Kam qolgan</StatusBadge>}
                        {s === "out" && <StatusBadge tone="out">Tugagan</StatusBadge>}
                      </TableCell>
                      <TableCell className="text-right">
                        {isUser ? (
                          <Button
                            size="sm"
                            variant={b.available > 0 ? "outline" : "ghost"}
                            disabled={b.available === 0}
                            onClick={() => toast.success("So'rov yuborildi")}
                          >
                            {b.available > 0 ? "Band qilish" : "Band"}
                          </Button>
                        ) : (
                          <div className="flex justify-end gap-1">
                            <Button variant="ghost" size="icon" onClick={() => openEdit(b)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                              onClick={() => setDeleteId(b.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "Kitobni tahrirlash" : "Yangi kitob qo'shish"}</DialogTitle>
            <DialogDescription>
              Kitob ma'lumotlarini to'ldiring. Barcha maydonlar majburiy.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Nomi</Label>
              <Input
                id="title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="author">Muallif</Label>
              <Input
                id="author"
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Kategoriya</Label>
              <Select
                value={form.category}
                onValueChange={(v) => setForm({ ...form, category: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="available">Mavjud soni</Label>
                <Input
                  id="available"
                  type="number"
                  min={0}
                  value={form.available}
                  onChange={(e) => setForm({ ...form, available: Number(e.target.value) })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="total">Jami soni</Label>
                <Input
                  id="total"
                  type="number"
                  min={1}
                  value={form.total}
                  onChange={(e) => setForm({ ...form, total: Number(e.target.value) })}
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Bekor qilish
              </Button>
              <Button type="submit">{editing ? "Saqlash" : "Qo'shish"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Kitobni o'chirishni tasdiqlaysizmi?</AlertDialogTitle>
            <AlertDialogDescription>
              Bu amal qaytarib bo'lmaydi. Kitob ro'yxatdan butunlay o'chiriladi.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Bekor qilish</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              O'chirish
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  );
}

function EmptyState({ onAdd, canAdd }: { onAdd: () => void; canAdd: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent">
        <BookOpen className="h-5 w-5 text-accent-foreground" />
      </div>
      <h3 className="text-base font-medium">Hech narsa topilmadi</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        Qidiruv shartlariga mos kitob yo'q. Filtrlarni o'zgartiring yoki yangi kitob qo'shing.
      </p>
      {canAdd && (
        <Button onClick={onAdd} className="mt-4">
          <Plus className="h-4 w-4" />
          Kitob qo'shish
        </Button>
      )}
    </div>
  );
}
