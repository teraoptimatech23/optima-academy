import { Badge } from "@/components/ui/badge";
import { DataTable, TableCell, TableRow } from "@/components/ui/data-table";
import { PageHeader } from "@/components/layout/page-header";
import { prisma } from "@/lib/db";
import { formatShortDate } from "@/lib/utils";

export default async function TugasPage() {
  const assignments = await prisma.assignment.findMany({
    include: { subject: true },
    orderBy: { dueDate: "asc" },
  });

  const now = new Date();

  return (
    <div>
      <PageHeader title="Tugas" description="Kelola tugas dan deadline siswa" actionLabel="Buat Tugas" />
      <DataTable headers={["Judul", "Mapel", "Kelas", "Deadline", "Nilai Maks", "Status"]}>
        {assignments.map((a) => {
          const isOverdue = a.dueDate < now;
          return (
            <TableRow key={a.id}>
              <TableCell className="font-medium">{a.title}</TableCell>
              <TableCell>{a.subject.name}</TableCell>
              <TableCell>Kelas {a.classGrade}</TableCell>
              <TableCell>{formatShortDate(a.dueDate)}</TableCell>
              <TableCell>{a.maxScore}</TableCell>
              <TableCell>
                <Badge variant={isOverdue ? "danger" : "warning"}>
                  {isOverdue ? "Lewat" : "Aktif"}
                </Badge>
              </TableCell>
            </TableRow>
          );
        })}
      </DataTable>
    </div>
  );
}