import { Badge } from "@/components/ui/badge";
import { DataTable, TableCell, TableRow } from "@/components/ui/data-table";
import { PageHeader } from "@/components/layout/page-header";

const grades = [
  { nis: "2025001", name: "Andi Pratama", class: "XII IPA 1", mtk: 88, bin: 85, big: 90, fis: 82, avg: 86.25, predikat: "A" },
  { nis: "2025002", name: "Siti Nurhaliza", class: "XII IPA 1", mtk: 92, bin: 88, big: 87, fis: 90, avg: 89.25, predikat: "A" },
  { nis: "2025003", name: "Rizky Fadillah", class: "XI IPA 1", mtk: 78, bin: 80, big: 75, fis: 82, avg: 78.75, predikat: "B" },
  { nis: "2025005", name: "Fajar Nugroho", class: "XII IPA 1", mtk: 70, bin: 72, big: 68, fis: 75, avg: 71.25, predikat: "C" },
];

export default function NilaiRaporPage() {
  return (
    <div>
      <PageHeader title="Kumpulan Nilai Rapor" description="Rekap nilai rapor per semester" actionLabel="Cetak Rapor" />
      <DataTable headers={["NIS", "Nama", "Kelas", "MTK", "BIN", "BIG", "FIS", "Rata-rata", "Predikat"]}>
        {grades.map((g) => (
          <TableRow key={g.nis}>
            <TableCell className="font-medium">{g.nis}</TableCell>
            <TableCell>{g.name}</TableCell>
            <TableCell>{g.class}</TableCell>
            <TableCell>{g.mtk}</TableCell>
            <TableCell>{g.bin}</TableCell>
            <TableCell>{g.big}</TableCell>
            <TableCell>{g.fis}</TableCell>
            <TableCell className="font-bold">{g.avg}</TableCell>
            <TableCell>
              <Badge variant={g.predikat === "A" ? "success" : g.predikat === "B" ? "info" : "warning"}>
                {g.predikat}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}