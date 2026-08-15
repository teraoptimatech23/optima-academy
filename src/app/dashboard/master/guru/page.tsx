import { Badge } from "@/components/ui/badge";
import { DataTable, TableCell, TableRow } from "@/components/ui/data-table";
import { PageHeader } from "@/components/layout/page-header";
import { prisma } from "@/lib/db";

export default async function GuruPage() {
  const teachers = await prisma.teacher.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <PageHeader title="Data Guru" description="Kelola data guru dan mata pelajaran yang diampu" actionLabel="Tambah Guru" />
      <DataTable headers={["NIP", "Nama", "Jenis Kelamin", "Mata Pelajaran", "Status"]}>
        {teachers.map((t) => (
          <TableRow key={t.id}>
            <TableCell className="font-medium">{t.nip || "-"}</TableCell>
            <TableCell>{t.name}</TableCell>
            <TableCell>{t.gender === "L" ? "Laki-laki" : "Perempuan"}</TableCell>
            <TableCell>{t.subject || "-"}</TableCell>
            <TableCell><Badge variant="success">Aktif</Badge></TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}