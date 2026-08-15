import { DataTable, TableCell, TableRow } from "@/components/ui/data-table";
import { PageHeader } from "@/components/layout/page-header";
import { prisma } from "@/lib/db";

export default async function KelasPage() {
  const classes = await prisma.class.findMany({
    include: { major: true, academicYear: true, _count: { select: { students: true } } },
    orderBy: { grade: "asc" },
  });

  return (
    <div>
      <PageHeader title="Kelas / Rombel" description="Kelola kelas dan rombongan belajar" actionLabel="Tambah Kelas" />
      <DataTable headers={["Nama Kelas", "Tingkat", "Jurusan", "Tahun Pelajaran", "Jumlah Siswa"]}>
        {classes.map((c) => (
          <TableRow key={c.id}>
            <TableCell className="font-medium">{c.name}</TableCell>
            <TableCell>Kelas {c.grade}</TableCell>
            <TableCell>{c.major?.name || "-"}</TableCell>
            <TableCell>{c.academicYear.year}</TableCell>
            <TableCell>{c._count.students} siswa</TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}