import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, CalendarClock, Phone, UserCircle } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { StatusBadge } from "@/components/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { borrows, isOverdue } from "@/lib/mock-data";

export const Route = createFileRoute("/profil")({
  head: () => ({ meta: [{ title: "Profil - Kutubxona Tizimi" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const records = borrows.filter((b) => b.userId === "u1");
  const active = records.filter((b) => !b.returned);
  const overdue = active.filter(isOverdue);

  return (
    <DashboardLayout
      title="Profil"
      subtitle="Oddiy foydalanuvchi ma'lumotlari va kitob statistikasi."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border shadow-soft lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Shaxsiy ma'lumotlar</CardTitle>
            <p className="text-xs text-muted-foreground">Demo rejim uchun mock profil</p>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <UserCircle className="h-7 w-7" />
              </div>
              <div>
                <p className="text-lg font-semibold">Aliyev Sardor</p>
                <StatusBadge tone="active">Role: Foydalanuvchi</StatusBadge>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <InfoItem icon={Phone} label="Telefon" value="+998 90 123 45 67" />
              <InfoItem icon={CalendarClock} label="A'zolik holati" value="Aktiv" />
              <InfoItem icon={BookOpen} label="Hozir olingan" value={`${active.length} ta kitob`} />
              <InfoItem icon={BookOpen} label="Jami tarix" value={`${records.length} ta yozuv`} />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Statistika</CardTitle>
            <p className="text-xs text-muted-foreground">Kitoblar bo'yicha qisqa ko'rsatkichlar</p>
          </CardHeader>
          <CardContent className="space-y-3">
            <StatRow label="Olingan kitoblar" value={active.length} />
            <StatRow label="Kechikkanlar" value={overdue.length} danger={overdue.length > 0} />
            <StatRow label="Qaytarilganlar" value={records.filter((b) => b.returned).length} />
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

function InfoItem({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-3">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Icon className="h-4 w-4" />
        {label}
      </div>
      <p className="mt-1 font-medium">{value}</p>
    </div>
  );
}

function StatRow({
  label,
  value,
  danger = false,
}: {
  label: string;
  value: number;
  danger?: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={danger ? "font-semibold text-destructive" : "font-semibold"}>{value}</span>
    </div>
  );
}
