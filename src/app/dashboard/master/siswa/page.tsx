import { Badge } from "@/components/ui/badge";
import { DataTable, TableCell, TableRow } from "@/components/ui/data-table";
import { PageHeader } from "@/components/layout/page-header";
import { prisma } from "@/lib/db";

export default async function SiswaPage() {
  const students = await prisma.student.findMany({
    include: { class: true },
    orderBy: { name: "asc" },
  });

  return (
    <div>
      <PageHeader title="Data Siswa" description="Kelola data siswa, NIS, dan kelas rombel" actionLabel="Tambah Siswa" />
      <DataTable headers={["NIS", "NISN", "Nama", "Jenis Kelamin", "Kelas", "Status"]}>
        {students.map((s) => (
          <TableRow key={s.id}>
            <TableCell className="font-medium">{s.nis}</TableCell>
            <TableCell>{s.nisn || "-"}</TableCell>
            <TableCell>{s.name}</TableCell>
            <TableCell>{s.gender === "L" ? "Laki-laki" : "Perempuan"}</TableCell>
            <TableCell>{s.class?.name || "-"}</TableCell>
            <TableCell><Badge variant="success">Aktif</Badge></TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}