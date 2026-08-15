import { DataTable, TableCell, TableRow } from "@/components/ui/data-table";
import { PageHeader } from "@/components/layout/page-header";
import { prisma } from "@/lib/db";

export default async function MapelPage() {
  const subjects = await prisma.subject.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <PageHeader title="Mata Pelajaran" description="Kelola mata pelajaran sekolah" actionLabel="Tambah Mapel" />
      <DataTable headers={["Kode", "Nama Mapel", "Jenjang"]}>
        {subjects.map((s) => (
          <TableRow key={s.id}>
            <TableCell className="font-medium">{s.code}</TableCell>
            <TableCell>{s.name}</TableCell>
            <TableCell>{s.level || "-"}</TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}