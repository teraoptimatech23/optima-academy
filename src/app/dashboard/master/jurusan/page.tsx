import { DataTable, TableCell, TableRow } from "@/components/ui/data-table";
import { PageHeader } from "@/components/layout/page-header";
import { prisma } from "@/lib/db";

export default async function JurusanPage() {
  const majors = await prisma.major.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <PageHeader title="Jurusan" description="Kelola jurusan / kompetensi keahlian" actionLabel="Tambah Jurusan" />
      <DataTable headers={["Kode", "Nama Jurusan"]}>
        {majors.map((m) => (
          <TableRow key={m.id}>
            <TableCell className="font-medium">{m.code}</TableCell>
            <TableCell>{m.name}</TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}