import { useMemo, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search, Pencil, Trash2, Users as UsersIcon } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { users as initialUsers, type User } from "@/lib/mock-data";

export const Route = createFileRoute("/foydalanuvchilar")({
  head: () => ({ meta: [{ title: "Foydalanuvchilar — Kutubxona Tizimi" }] }),
  component: UsersPage,
});

const roles: User["role"][] = ["Talaba", "O'qituvchi", "Tashqi"];
const empty: Omit<User, "id"> = { name: "", phone: "", role: "Talaba", activeLoans: 0 };

function UsersPage() {
  const [list, setList] = useState<User[]>(initialUsers);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [form, setForm] = useState(empty);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return list;
    return list.filter(
      (u) => u.name.toLowerCase().includes(term) || u.phone.includes(term) || u.role.toLowerCase().includes(term),
    );
  }, [list, q]);

  const openAdd = () => { setEditing(null); setForm(empty); setOpen(true); };
  const openEdit = (u: User) => {
    setEditing(u);
    setForm({ name: u.name, phone: u.phone, role: u.role, activeLoans: u.activeLoans });
    setOpen(true);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (editing) {
      setList((l) => l.map((u) => (u.id === editing.id ? { ...editing, ...form } : u)));
      toast.success("Foydalanuvchi yangilandi");
    } else {
      setList((l) => [{ id: `u${Date.now()}`, ...form }, ...l]);
      toast.success("Yangi foydalanuvchi qo'shildi");
    }
    setOpen(false);
  };

  const confirmDelete = () => {
    if (!deleteId) return;
    setList((l) => l.filter((u) => u.id !== deleteId));
    toast.success("Foydalanuvchi o'chirildi");
    setDeleteId(null);
  };

  return (
    <DashboardLayout
      title="Foydalanuvchilar"
      subtitle={`Jami ${list.length} ta a'zo ro'yxatdan o'tgan.`}
      actions={
        <Button onClick={openAdd}>
          <Plus className="h-4 w-4" />
          Yangi foydalanuvchi qo'shish
        </Button>
      }
    >
      <Card className="border-border shadow-soft">
        <CardContent className="p-0">
          <div className="flex items-center gap-3 border-b border-border p-4">
            <div className="relative w-full max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Ism, telefon yoki rol bo'yicha qidirish" value={q}
                onChange={(e) => setQ(e.target.value)} className="pl-9" />
            </div>
            <p className="ml-auto text-sm text-muted-foreground">{filtered.length} ta natija</p>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent">
                <UsersIcon className="h-5 w-5 text-accent-foreground" />
              </div>
              <h3 className="text-base font-medium">Foydalanuvchilar topilmadi</h3>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Qidiruv shartlariga mos foydalanuvchi yo'q.
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Ism familiya</TableHead>
                  <TableHead>Telefon</TableHead>
                  <TableHead>Rol</TableHead>
                  <TableHead className="text-right">Aktiv qarzlar</TableHead>
                  <TableHead className="text-right">Amallar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell className="font-medium">{u.name}</TableCell>
                    <TableCell className="text-muted-foreground">{u.phone}</TableCell>
                    <TableCell>
                      <StatusBadge tone="neutral">{u.role}</StatusBadge>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {u.activeLoans > 0 ? (
                        <StatusBadge tone={u.activeLoans > 2 ? "low" : "active"}>{u.activeLoans} ta</StatusBadge>
                      ) : (
                        <span className="text-muted-foreground">0</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" onClick={() => openEdit(u)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon"
                          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                          onClick={() => setDeleteId(u.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "Foydalanuvchini tahrirlash" : "Yangi foydalanuvchi qo'shish"}</DialogTitle>
            <DialogDescription>A'zo ma'lumotlarini to'ldiring.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Ism familiya</Label>
              <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Telefon</Label>
              <Input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+998 90 000 00 00" required />
            </div>
            <div className="space-y-2">
              <Label>Rol</Label>
              <Select value={form.role} onValueChange={(v) => setForm({ ...form, role: v as User["role"] })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {roles.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Bekor qilish</Button>
              <Button type="submit">{editing ? "Saqlash" : "Qo'shish"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Foydalanuvchini o'chirishni tasdiqlaysizmi?</AlertDialogTitle>
            <AlertDialogDescription>Bu amal qaytarib bo'lmaydi.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Bekor qilish</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              O'chirish
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  );
}
