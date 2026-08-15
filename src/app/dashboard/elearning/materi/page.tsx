import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { prisma } from "@/lib/db";
import { formatShortDate } from "@/lib/utils";
import { BookOpen } from "lucide-react";

export default async function MateriPage() {
  const materials = await prisma.material.findMany({
    include: { subject: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <PageHeader title="Materi Pembelajaran" description="Distribusi materi e-learning untuk siswa" actionLabel="Upload Materi" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {materials.map((m) => (
          <Card key={m.id} className="transition hover:shadow-md hover:shadow-slate-200">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <BookOpen className="h-5 w-5" />
                </div>
                <Badge variant="info">Kelas {m.classGrade}</Badge>
              </div>
              <CardTitle className="mt-3">{m.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-500 line-clamp-2">{m.description}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                <span>{m.subject.name}</span>
                <span>{formatShortDate(m.createdAt)}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}