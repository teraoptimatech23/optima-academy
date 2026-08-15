import { Badge } from "@/components/ui/badge";
import { DataTable, TableCell, TableRow } from "@/components/ui/data-table";
import { PageHeader } from "@/components/layout/page-header";
import { prisma } from "@/lib/db";

export default async function TahunPage() {
  const years = await prisma.academicYear.findMany({ orderBy: { year: "desc" } });

  return (
    <div>
      <PageHeader title="Tahun Pelajaran" description="Kelola tahun pelajaran dan semester aktif" actionLabel="Tambah Tahun" />
      <DataTable headers={["Tahun Pelajaran", "Semester", "Status"]}>
        {years.map((y) => (
          <TableRow key={y.id}>
            <TableCell className="font-medium">{y.year}</TableCell>
            <TableCell>Semester {y.semester}</TableCell>
            <TableCell>
              <Badge variant={y.isActive ? "success" : "default"}>
                {y.isActive ? "Aktif" : "Nonaktif"}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}