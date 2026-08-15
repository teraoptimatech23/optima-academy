import { Button } from "@/components/ui/button";
import {
  BookOpen,
  ClipboardCheck,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Shield,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: ClipboardCheck,
    title: "Ujian CBT",
    description: "Pelaksanaan ujian online dengan bank soal, token, jadwal, dan analisis hasil ujian secara real-time.",
  },
  {
    icon: FileText,
    title: "Rapor Digital",
    description: "Penyusunan nilai rapor terstruktur dengan import Excel dan cetak rapor otomatis.",
  },
  {
    icon: BookOpen,
    title: "E-Learning",
    description: "Distribusi materi, tugas, dan jadwal pelajaran dalam satu platform terintegrasi.",
  },
  {
    icon: Users,
    title: "Data Master",
    description: "Kelola siswa, guru, kelas, mata pelajaran, dan tahun pelajaran dengan mudah.",
  },
];

const stats = [
  { label: "Modul Terintegrasi", value: "15+" },
  { label: "Performa Cepat", value: "< 1s" },
  { label: "Role Pengguna", value: "3" },
  { label: "Responsive", value: "100%" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute right-0 top-32 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-sky-600/10 blur-3xl" />
      </div>

      <header className="relative z-10 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/30">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="text-lg font-bold">Optima School</p>
              <p className="text-xs text-slate-400">Ujian • Rapor • E-Learning</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-slate-300 hover:bg-white/10 hover:text-white">
                Masuk
              </Button>
            </Link>
            <Link href="/login">
              <Button>Mulai Sekarang</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-300">
                <Sparkles className="h-4 w-4" />
                Sistem Manajemen Sekolah Modern
              </div>
              <h1 className="text-4xl font-bold leading-tight tracking-tight lg:text-6xl">
                Kelola Sekolah Lebih
                <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent"> Cepat & Efisien</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-slate-400">
                Optima School menggabungkan ujian CBT, rapor digital, dan e-learning dalam satu platform
                responsif dengan performa tinggi — terinspirasi dari GarudaCBT, dibangun dengan teknologi modern.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/login">
                  <Button size="lg">
                    <LayoutDashboard className="h-5 w-5" />
                    Buka Dashboard
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10">
                  <Zap className="h-5 w-5" />
                  Lihat Fitur
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
                      <p className="text-3xl font-bold text-indigo-400">{stat.value}</p>
                      <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-emerald-400" />
                    <div>
                      <p className="text-sm font-semibold text-emerald-300">Next.js + TypeScript + SQLite</p>
                      <p className="text-xs text-emerald-400/80">Stack modern untuk performa maksimal</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-slate-900/50 py-20">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold">Fitur Lengkap untuk Sekolah</h2>
              <p className="mt-3 text-slate-400">Semua kebutuhan administrasi dan akademik dalam satu aplikasi</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-indigo-500/30 hover:bg-white/10"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-400 transition group-hover:bg-indigo-500 group-hover:text-white">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
            <h2 className="text-3xl font-bold">Siap Menggunakan Optima School?</h2>
            <p className="mt-4 text-slate-400">
              Login dengan akun demo: admin/admin123, guru/guru123, atau siswa/siswa123
            </p>
            <Link href="/login" className="mt-8 inline-block">
              <Button size="lg">Masuk ke Aplikasi</Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8 text-center text-sm text-slate-500">
        © 2026 Optima School. Dibangun dengan Next.js, TypeScript & Prisma.
      </footer>
    </div>
  );
}