import { Badge } from "@/components/ui/badge";
import { DataTable, TableCell, TableRow } from "@/components/ui/data-table";
import { PageHeader } from "@/components/layout/page-header";
import { prisma } from "@/lib/db";
import { formatShortDate } from "@/lib/utils";

const statusVariant: Record<string, "success" | "warning" | "default"> = {
  active: "success",
  draft: "warning",
  finished: "default",
};

export default async function JadwalUjianPage() {
  const exams = await prisma.examSchedule.findMany({
    include: { subject: true, examType: true },
    orderBy: { date: "desc" },
  });

  return (
    <div>
      <PageHeader title="Jadwal Ujian" description="Atur jadwal dan token ujian CBT" actionLabel="Buat Jadwal" />
      <DataTable headers={["Judul", "Mapel", "Jenis", "Kelas", "Tanggal", "Waktu", "Token", "Status"]}>
        {exams.map((e) => (
          <TableRow key={e.id}>
            <TableCell className="font-medium">{e.title}</TableCell>
            <TableCell>{e.subject.name}</TableCell>
            <TableCell>{e.examType.name}</TableCell>
            <TableCell>{e.classGrade}</TableCell>
            <TableCell>{formatShortDate(e.date)}</TableCell>
            <TableCell>{e.startTime} - {e.endTime}</TableCell>
            <TableCell>
              <code className="rounded bg-slate-100 px-2 py-0.5 text-xs font-mono">{e.token}</code>
            </TableCell>
            <TableCell>
              <Badge variant={statusVariant[e.status] || "default"}>{e.status}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}