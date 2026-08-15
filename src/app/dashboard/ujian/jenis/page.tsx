import { DataTable, TableCell, TableRow } from "@/components/ui/data-table";
import { PageHeader } from "@/components/layout/page-header";
import { prisma } from "@/lib/db";

export default async function JenisUjianPage() {
  const types = await prisma.examType.findMany({
    include: { _count: { select: { examSchedules: true } } },
  });

  return (
    <div>
      <PageHeader title="Jenis Ujian" description="Kelola jenis ujian (UTS, UAS, Try Out, dll)" actionLabel="Tambah Jenis" />
      <DataTable headers={["Nama", "Jumlah Jadwal"]}>
        {types.map((t) => (
          <TableRow key={t.id}>
            <TableCell className="font-medium">{t.name}</TableCell>
            <TableCell>{t._count.examSchedules} jadwal</TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}