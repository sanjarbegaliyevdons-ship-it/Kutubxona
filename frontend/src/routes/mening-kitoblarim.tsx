import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, BookMarked } from "lucide-react";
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
import { borrows, isOverdue } from "@/lib/mock-data";

export const Route = createFileRoute("/mening-kitoblarim")({
  head: () => ({ meta: [{ title: "Mening kitoblarim - Kutubxona Tizimi" }] }),
  component: MyBooksPage,
});

function MyBooksPage() {
  const records = borrows.filter((b) => b.userId === "u1");
  const active = records.filter((b) => !b.returned);
  const history = records.filter((b) => b.returned);

  return (
    <DashboardLayout
      title="Mening kitoblarim"
      subtitle="Hozir olingan kitoblar, qaytarish sanalari va tarix."
    >
      <div className="grid gap-6">
        <Card className="border-border shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Hozir olingan kitoblar</CardTitle>
            <p className="text-xs text-muted-foreground">Qaytarish sanasiga e'tibor bering</p>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Kitob</TableHead>
                  <TableHead>Olingan sana</TableHead>
                  <TableHead>Qaytarish sanasi</TableHead>
                  <TableHead className="text-right">Holat</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {active.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">
                      <span className="inline-flex items-center gap-2">
                        {isOverdue(record) && (
                          <AlertTriangle className="h-4 w-4 text-destructive" />
                        )}
                        {record.bookTitle}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{record.borrowedAt}</TableCell>
                    <TableCell className="text-muted-foreground">{record.dueAt}</TableCell>
                    <TableCell className="text-right">
                      {isOverdue(record) ? (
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
            <CardTitle className="text-base">Tarix</CardTitle>
            <p className="text-xs text-muted-foreground">Oldin qaytarilgan kitoblar</p>
          </CardHeader>
          <CardContent className="p-0">
            {history.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent">
                  <BookMarked className="h-5 w-5 text-accent-foreground" />
                </div>
                <p className="text-sm font-medium">Tarix hali bo'sh</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Qaytarilgan kitoblar shu yerda ko'rinadi.
                </p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Kitob</TableHead>
                    <TableHead>Olingan sana</TableHead>
                    <TableHead>Qaytarilgan sana</TableHead>
                    <TableHead className="text-right">Holat</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {history.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell className="font-medium">{record.bookTitle}</TableCell>
                      <TableCell className="text-muted-foreground">{record.borrowedAt}</TableCell>
                      <TableCell className="text-muted-foreground">{record.returnedAt}</TableCell>
                      <TableCell className="text-right">
                        <StatusBadge tone="returned">Qaytarildi</StatusBadge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
