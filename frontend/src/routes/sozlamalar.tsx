import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Library, Info } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSession, roleLabel } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/sozlamalar")({
  head: () => ({ meta: [{ title: "Sozlamalar — Kutubxona Tizimi" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const session = useSession();
  const [name, setName] = useState(session?.name ?? "");
  const [email, setEmail] = useState("admin@kutubxona.uz");

  return (
    <DashboardLayout title="Sozlamalar" subtitle="Profil va ilova sozlamalari.">
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border shadow-soft lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Profil</CardTitle>
            <p className="text-xs text-muted-foreground">Shaxsiy ma'lumotlaringiz</p>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("Profil saqlandi");
              }}
              className="space-y-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-lg font-semibold text-accent-foreground">
                  {(name || "K").slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-medium">{name || "Foydalanuvchi"}</p>
                  <p className="text-xs text-muted-foreground">
                    {session ? roleLabel(session.role) : "—"}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="p-name">Ism familiya</Label>
                  <Input id="p-name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="p-email">Email</Label>
                  <Input id="p-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Til</Label>
                <Select defaultValue="uz">
                  <SelectTrigger className="max-w-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="uz">O'zbekcha</SelectItem>
                    <SelectItem value="en" disabled>English (tez orada)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-2 pt-2">
                <Button type="submit">Saqlash</Button>
                <Button type="button" variant="outline">Bekor qilish</Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Info className="h-4 w-4 text-muted-foreground" />
              App haqida
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Library className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">Kutubxona Tizimi</p>
                <p className="text-xs text-muted-foreground">Versiya 1.0.0 — MVP</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Kichik va o'rta kutubxonalar uchun kitoblar, foydalanuvchilar va qarzlarni boshqarish vositasi.
              Ushbu versiya demo rejimida ishlamoqda.
            </p>
            <dl className="space-y-2 border-t border-border pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Til</dt>
                <dd className="font-medium">O'zbekcha</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Tema</dt>
                <dd className="font-medium">Light</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Litsenziya</dt>
                <dd className="font-medium">MIT</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
