import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatShortDate } from "@/lib/utils";
import {
  BookOpen,
  Calendar,
  ClipboardList,
  GraduationCap,
  Megaphone,
  Users,
} from "lucide-react";

export default async function DashboardPage() {
  const session = await requireSession();

  const [studentCount, teacherCount, subjectCount, examCount, materialCount, announcements, upcomingExams] =
    await Promise.all([
      prisma.student.count(),
      prisma.teacher.count(),
      prisma.subject.count(),
      prisma.examSchedule.count({ where: { status: "active" } }),
      prisma.material.count(),
      prisma.announcement.findMany({ take: 3, orderBy: { createdAt: "desc" } }),
      prisma.examSchedule.findMany({
        where: { status: { in: ["active", "draft"] } },
        take: 4,
        orderBy: { date: "asc" },
        include: { subject: true, examType: true },
      }),
    ]);

  const stats =
    session.role === "siswa"
      ? [
          { title: "Materi Tersedia", value: materialCount, icon: BookOpen, color: "indigo" as const },
          { title: "Ujian Aktif", value: examCount, icon: ClipboardList, color: "rose" as const },
          { title: "Tugas", value: 3, icon: Calendar, color: "amber" as const },
          { title: "Nilai Rapor", value: "A-", icon: GraduationCap, color: "emerald" as const },
        ]
      : [
          { title: "Total Siswa", value: studentCount, icon: Users, color: "indigo" as const, change: "+12 bulan ini" },
          { title: "Total Guru", value: teacherCount, icon: GraduationCap, color: "emerald" as const },
          { title: "Mata Pelajaran", value: subjectCount, icon: BookOpen, color: "sky" as const },
          { title: "Ujian Aktif", value: examCount, icon: ClipboardList, color: "amber" as const },
        ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow-lg shadow-indigo-200 lg:p-8">
        <p className="text-sm text-indigo-200">Selamat datang kembali,</p>
        <h2 className="mt-1 text-2xl font-bold lg:text-3xl">{session.name}</h2>
        <p className="mt-2 max-w-xl text-indigo-100">
          {session.role === "admin" && "Kelola seluruh data sekolah, ujian CBT, rapor, dan e-learning dari satu dashboard."}
          {session.role === "guru" && "Siapkan materi, tugas, dan ujian untuk siswa Anda hari ini."}
          {session.role === "siswa" && "Akses materi pembelajaran, kerjakan tugas, dan ikuti ujian CBT Anda."}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-indigo-600" />
              Jadwal Ujian Terdekat
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingExams.map((exam) => (
              <div
                key={exam.id}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-3"
              >
                <div>
                  <p className="font-medium text-slate-900">{exam.title}</p>
                  <p className="text-xs text-slate-500">
                    {exam.subject.name} • {exam.examType.name}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-700">{formatShortDate(exam.date)}</p>
                  <Badge variant={exam.status === "active" ? "success" : "warning"}>{exam.status}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-indigo-600" />
              Pengumuman Terbaru
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {announcements.map((item) => (
              <div key={item.id} className="rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium text-slate-900">{item.title}</p>
                  <Badge variant="info">{item.target}</Badge>
                </div>
                <p className="mt-1 text-sm text-slate-500 line-clamp-2">{item.content}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}