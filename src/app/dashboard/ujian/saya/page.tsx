import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { prisma } from "@/lib/db";
import { formatShortDate } from "@/lib/utils";
import { ClipboardList, Play } from "lucide-react";

export default async function UjianSayaPage() {
  const exams = await prisma.examSchedule.findMany({
    where: { status: { in: ["active", "draft"] } },
    include: { subject: true, examType: true },
    orderBy: { date: "asc" },
  });

  return (
    <div>
      <PageHeader title="Ujian Saya" description="Daftar ujian CBT yang tersedia untuk Anda" />
      <div className="grid gap-4 sm:grid-cols-2">
        {exams.map((exam) => (
          <Card key={exam.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                  <ClipboardList className="h-5 w-5" />
                </div>
                <Badge variant={exam.status === "active" ? "success" : "warning"}>{exam.status}</Badge>
              </div>
              <CardTitle className="mt-3">{exam.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1 text-sm text-slate-500">
                <p>{exam.subject.name} • {exam.examType.name}</p>
                <p>{formatShortDate(exam.date)} • {exam.startTime} - {exam.endTime}</p>
                <p>Durasi: {exam.duration} menit</p>
              </div>
              {exam.status === "active" && (
                <Button className="mt-4 w-full">
                  <Play className="h-4 w-4" />
                  Mulai Ujian
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}