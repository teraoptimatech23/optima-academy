import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { Settings } from "lucide-react";

const settings = [
  { title: "Format Rapor", description: "K13 / Kurikulum Merdeka", value: "Kurikulum Merdeka" },
  { title: "Predikat Nilai", description: "A (90-100), B (80-89), C (70-79), D (<70)", value: "Standar" },
  { title: "Komponen Nilai", description: "UH, UTS, UAS, Tugas, Praktik", value: "5 komponen" },
  { title: "Tanda Tangan", description: "Kepala Sekolah & Wali Kelas", value: "Aktif" },
];

export default function SettingRaporPage() {
  return (
    <div>
      <PageHeader title="Setting Rapor" description="Konfigurasi format dan komponen nilai rapor" actionLabel="Simpan Perubahan" />
      <div className="grid gap-4 sm:grid-cols-2">
        {settings.map((s) => (
          <Card key={s.title}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <Settings className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle>{s.title}</CardTitle>
                  <p className="text-sm text-slate-500">{s.description}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}