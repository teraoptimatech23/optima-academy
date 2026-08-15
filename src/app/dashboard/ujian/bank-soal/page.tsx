import { Badge } from "@/components/ui/badge";
import { DataTable, TableCell, TableRow } from "@/components/ui/data-table";
import { PageHeader } from "@/components/layout/page-header";
import { prisma } from "@/lib/db";

const typeLabels: Record<string, string> = {
  pg: "Pilihan Ganda",
  essay: "Essay",
  match: "Menjodohkan",
};

export default async function BankSoalPage() {
  const questions = await prisma.question.findMany({
    include: { subject: true },
    orderBy: { subject: { name: "asc" } },
  });

  return (
    <div>
      <PageHeader title="Bank Soal" description="Kelola kumpulan soal untuk ujian CBT" actionLabel="Tambah Soal" />
      <DataTable headers={["Mapel", "Tipe", "Soal", "Skor"]}>
        {questions.map((q) => (
          <TableRow key={q.id}>
            <TableCell>{q.subject.name}</TableCell>
            <TableCell>
              <Badge variant={q.type === "pg" ? "info" : q.type === "essay" ? "warning" : "default"}>
                {typeLabels[q.type] || q.type}
              </Badge>
            </TableCell>
            <TableCell className="max-w-md truncate">{q.question}</TableCell>
            <TableCell>{q.score}</TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}