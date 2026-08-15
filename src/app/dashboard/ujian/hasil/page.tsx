import { Badge } from "@/components/ui/badge";
import { DataTable, TableCell, TableRow } from "@/components/ui/data-table";
import { PageHeader } from "@/components/layout/page-header";
import { prisma } from "@/lib/db";
import { formatShortDate } from "@/lib/utils";

export default async function HasilUjianPage() {
  const results = await prisma.examResult.findMany({
    include: { student: true, examSchedule: { include: { subject: true } } },
    orderBy: { submittedAt: "desc" },
  });

  return (
    <div>
      <PageHeader title="Hasil Ujian" description="Rekap dan analisis hasil ujian siswa" actionLabel="Export Excel" />
      <DataTable headers={["Siswa", "NIS", "Ujian", "Mapel", "Nilai", "Tanggal", "Status"]}>
        {results.map((r) => (
          <TableRow key={r.id}>
            <TableCell className="font-medium">{r.student.name}</TableCell>
            <TableCell>{r.student.nis}</TableCell>
            <TableCell>{r.examSchedule.title}</TableCell>
            <TableCell>{r.examSchedule.subject.name}</TableCell>
            <TableCell>
              <span className={r.score >= 75 ? "font-bold text-emerald-600" : "font-bold text-amber-600"}>
                {r.score}
              </span>
            </TableCell>
            <TableCell>{formatShortDate(r.submittedAt)}</TableCell>
            <TableCell><Badge variant="success">{r.status}</Badge></TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}