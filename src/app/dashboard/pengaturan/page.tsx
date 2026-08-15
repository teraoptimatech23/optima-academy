import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { prisma } from "@/lib/db";
import { Building2, Mail, MapPin, Phone, User } from "lucide-react";

export default async function PengaturanPage() {
  const school = await prisma.school.findFirst();
  const userCount = await prisma.user.count();

  if (!school) return <p>Data sekolah belum tersedia.</p>;

  return (
    <div>
      <PageHeader title="Pengaturan" description="Profil sekolah dan konfigurasi sistem" actionLabel="Edit Profil" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-indigo-600" />
              Profil Sekolah
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-2xl font-bold text-slate-900">{school.name}</p>
              <p className="text-sm text-slate-500">NPSN: {school.npsn}</p>
            </div>
            <div className="space-y-3 text-sm text-slate-600">
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-slate-400" />{school.address}</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-slate-400" />{school.phone}</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-slate-400" />{school.email}</p>
              <p className="flex items-center gap-2"><User className="h-4 w-4 text-slate-400" />Kepala Sekolah: {school.principal}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Informasi Sistem</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Nama Aplikasi", value: "Optima School v1.0" },
              { label: "Framework", value: "Next.js 16 + TypeScript" },
              { label: "Database", value: "SQLite (Prisma ORM)" },
              { label: "Total Pengguna", value: `${userCount} akun` },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                <span className="text-sm text-slate-500">{item.label}</span>
                <span className="text-sm font-medium text-slate-900">{item.value}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}