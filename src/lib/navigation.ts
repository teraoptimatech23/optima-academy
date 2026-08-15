import {
  BookOpen,
  Calendar,
  ClipboardList,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Megaphone,
  School,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  title: string;
  href?: string;
  icon: LucideIcon;
  children?: { title: string; href: string }[];
};

export const adminNavigation: NavItem[] = [
  { title: "Beranda", href: "/dashboard", icon: LayoutDashboard },
  {
    title: "Data Master",
    icon: School,
    children: [
      { title: "Tahun Pelajaran", href: "/dashboard/master/tahun" },
      { title: "Jurusan", href: "/dashboard/master/jurusan" },
      { title: "Mata Pelajaran", href: "/dashboard/master/mapel" },
      { title: "Siswa", href: "/dashboard/master/siswa" },
      { title: "Kelas / Rombel", href: "/dashboard/master/kelas" },
      { title: "Guru", href: "/dashboard/master/guru" },
    ],
  },
  {
    title: "E-Learning",
    icon: BookOpen,
    children: [
      { title: "Jadwal Pelajaran", href: "/dashboard/elearning/jadwal" },
      { title: "Materi", href: "/dashboard/elearning/materi" },
      { title: "Tugas", href: "/dashboard/elearning/tugas" },
    ],
  },
  {
    title: "Ujian CBT",
    icon: ClipboardList,
    children: [
      { title: "Jenis Ujian", href: "/dashboard/ujian/jenis" },
      { title: "Bank Soal", href: "/dashboard/ujian/bank-soal" },
      { title: "Jadwal Ujian", href: "/dashboard/ujian/jadwal" },
      { title: "Hasil Ujian", href: "/dashboard/ujian/hasil" },
    ],
  },
  {
    title: "Rapor",
    icon: FileText,
    children: [
      { title: "Setting Rapor", href: "/dashboard/rapor/setting" },
      { title: "Kumpulan Nilai", href: "/dashboard/rapor/nilai" },
    ],
  },
  { title: "Pengumuman", href: "/dashboard/pengumuman", icon: Megaphone },
  { title: "Pengaturan", href: "/dashboard/pengaturan", icon: Settings },
];

export const guruNavigation: NavItem[] = [
  { title: "Beranda", href: "/dashboard", icon: LayoutDashboard },
  { title: "Materi", href: "/dashboard/elearning/materi", icon: BookOpen },
  { title: "Tugas", href: "/dashboard/elearning/tugas", icon: ClipboardList },
  { title: "Bank Soal", href: "/dashboard/ujian/bank-soal", icon: FileText },
  { title: "Jadwal Ujian", href: "/dashboard/ujian/jadwal", icon: Calendar },
  { title: "Hasil Ujian", href: "/dashboard/ujian/hasil", icon: GraduationCap },
  { title: "Siswa", href: "/dashboard/master/siswa", icon: Users },
];

export const siswaNavigation: NavItem[] = [
  { title: "Beranda", href: "/dashboard", icon: LayoutDashboard },
  { title: "Materi", href: "/dashboard/elearning/materi", icon: BookOpen },
  { title: "Tugas", href: "/dashboard/elearning/tugas", icon: ClipboardList },
  { title: "Ujian Saya", href: "/dashboard/ujian/saya", icon: FileText },
  { title: "Nilai Rapor", href: "/dashboard/rapor/nilai", icon: GraduationCap },
];

export function getNavigation(role: string): NavItem[] {
  if (role === "guru") return guruNavigation;
  if (role === "siswa") return siswaNavigation;
  return adminNavigation;
}