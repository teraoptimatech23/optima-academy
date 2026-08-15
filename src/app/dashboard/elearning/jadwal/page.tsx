import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { Clock } from "lucide-react";

const schedule = [
  { day: "Senin", items: [{ time: "07:30 - 09:00", subject: "Matematika", class: "XII IPA 1" }, { time: "09:30 - 11:00", subject: "Fisika", class: "XII IPA 1" }] },
  { day: "Selasa", items: [{ time: "07:30 - 09:00", subject: "Bahasa Indonesia", class: "XII IPA 1" }, { time: "09:30 - 11:00", subject: "Bahasa Inggris", class: "XI IPA 1" }] },
  { day: "Rabu", items: [{ time: "07:30 - 09:00", subject: "Matematika", class: "XI IPA 1" }, { time: "09:30 - 11:00", subject: "Kimia", class: "XII IPA 1" }] },
  { day: "Kamis", items: [{ time: "07:30 - 09:00", subject: "Biologi", class: "XII IPA 1" }] },
  { day: "Jumat", items: [{ time: "07:30 - 09:00", subject: "PKN", class: "XII IPA 1" }, { time: "09:30 - 10:30", subject: "Olahraga", class: "Semua Kelas" }] },
];

export default function JadwalPage() {
  return (
    <div>
      <PageHeader title="Jadwal Pelajaran" description="Jadwal pembelajaran mingguan" actionLabel="Atur Jadwal" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {schedule.map((day) => (
          <Card key={day.day}>
            <CardHeader>
              <CardTitle>{day.day}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {day.items.map((item) => (
                <div key={item.time + item.subject} className="rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-3">
                  <div className="flex items-center gap-2 text-xs text-indigo-600">
                    <Clock className="h-3.5 w-3.5" />
                    {item.time}
                  </div>
                  <p className="mt-1 font-medium text-slate-900">{item.subject}</p>
                  <p className="text-xs text-slate-500">{item.class}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}