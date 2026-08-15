import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";
import path from "path";

const dbPath = path.join(__dirname, "..", "dev.db");
const adapter = new PrismaBetterSqlite3({ url: `file:${dbPath}` });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.examResult.deleteMany();
  await prisma.examSchedule.deleteMany();
  await prisma.question.deleteMany();
  await prisma.assignment.deleteMany();
  await prisma.material.deleteMany();
  await prisma.announcement.deleteMany();
  await prisma.student.deleteMany();
  await prisma.teacher.deleteMany();
  await prisma.class.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.major.deleteMany();
  await prisma.examType.deleteMany();
  await prisma.academicYear.deleteMany();
  await prisma.user.deleteMany();
  await prisma.school.deleteMany();

  const school = await prisma.school.create({
    data: {
      name: "SMA Optima Nusantara",
      npsn: "20328471",
      address: "Jl. Pendidikan No. 45, Jakarta Selatan",
      phone: "(021) 7654321",
      email: "info@optimaschool.sch.id",
      principal: "Dr. Siti Rahmawati, M.Pd",
    },
  });

  const tahun = await prisma.academicYear.create({
    data: { year: "2025/2026", semester: 2, isActive: true },
  });

  const jurusanIPA = await prisma.major.create({ data: { name: "IPA", code: "IPA" } });
  const jurusanIPS = await prisma.major.create({ data: { name: "IPS", code: "IPS" } });

  const mapelMatematika = await prisma.subject.create({ data: { name: "Matematika", code: "MTK", level: "SMA" } });
  const mapelBIndo = await prisma.subject.create({ data: { name: "Bahasa Indonesia", code: "BIN", level: "SMA" } });
  const mapelBIng = await prisma.subject.create({ data: { name: "Bahasa Inggris", code: "BIG", level: "SMA" } });
  const mapelFisika = await prisma.subject.create({ data: { name: "Fisika", code: "FIS", level: "SMA" } });

  const kelas10A = await prisma.class.create({
    data: { name: "X IPA 1", grade: 10, academicYearId: tahun.id, majorId: jurusanIPA.id },
  });
  const kelas11A = await prisma.class.create({
    data: { name: "XI IPA 1", grade: 11, academicYearId: tahun.id, majorId: jurusanIPA.id },
  });
  const kelas12A = await prisma.class.create({
    data: { name: "XII IPA 1", grade: 12, academicYearId: tahun.id, majorId: jurusanIPA.id },
  });

  const admin = await prisma.user.create({
    data: { username: "admin", password: "admin123", name: "Administrator", role: "admin", email: "admin@optimaschool.sch.id" },
  });

  const guruUser = await prisma.user.create({
    data: { username: "guru", password: "guru123", name: "Budi Santoso, S.Pd", role: "guru", email: "budi@optimaschool.sch.id" },
  });

  await prisma.teacher.create({
    data: { nip: "198501152010011001", name: "Budi Santoso, S.Pd", gender: "L", subject: "Matematika", userId: guruUser.id },
  });

  const siswaUser = await prisma.user.create({
    data: { username: "siswa", password: "siswa123", name: "Andi Pratama", role: "siswa", email: "andi@optimaschool.sch.id" },
  });

  const siswa1 = await prisma.student.create({
    data: { nis: "2025001", nisn: "0051234567", name: "Andi Pratama", gender: "L", birthDate: "2008-03-15", classId: kelas12A.id, userId: siswaUser.id },
  });

  await prisma.student.createMany({
    data: [
      { nis: "2025002", nisn: "0051234568", name: "Siti Nurhaliza", gender: "P", birthDate: "2008-07-22", classId: kelas12A.id },
      { nis: "2025003", nisn: "0051234569", name: "Rizky Fadillah", gender: "L", birthDate: "2008-01-10", classId: kelas11A.id },
      { nis: "2025004", nisn: "0051234570", name: "Dewi Lestari", gender: "P", birthDate: "2009-05-18", classId: kelas10A.id },
      { nis: "2025005", nisn: "0051234571", name: "Fajar Nugroho", gender: "L", birthDate: "2008-11-30", classId: kelas12A.id },
    ],
  });

  await prisma.material.createMany({
    data: [
      { title: "Integral Tak Tentu", description: "Materi dasar integral", subjectId: mapelMatematika.id, classGrade: 12, content: "Pembahasan lengkap tentang integral tak tentu dan aplikasinya." },
      { title: "Teks Eksposisi", description: "Struktur dan ciri teks eksposisi", subjectId: mapelBIndo.id, classGrade: 12, content: "Materi tentang struktur paragraf dan contoh teks eksposisi." },
      { title: "Present Perfect Tense", description: "Grammar Bahasa Inggris", subjectId: mapelBIng.id, classGrade: 11, content: "Penjelasan present perfect tense dengan contoh kalimat." },
    ],
  });

  await prisma.assignment.createMany({
    data: [
      { title: "Latihan Soal Integral", description: "Kerjakan 10 soal integral", subjectId: mapelMatematika.id, classGrade: 12, dueDate: new Date("2026-07-15"), maxScore: 100 },
      { title: "Essay Teks Eksposisi", description: "Buat teks eksposisi 500 kata", subjectId: mapelBIndo.id, classGrade: 12, dueDate: new Date("2026-07-20"), maxScore: 100 },
      { title: "Vocabulary Quiz", description: "Kuis kosakata minggu ini", subjectId: mapelBIng.id, classGrade: 11, dueDate: new Date("2026-07-12"), maxScore: 50 },
    ],
  });

  const uts = await prisma.examType.create({ data: { name: "UTS" } });
  const uas = await prisma.examType.create({ data: { name: "UAS" } });
  const tryout = await prisma.examType.create({ data: { name: "Try Out" } });

  await prisma.question.createMany({
    data: [
      { subjectId: mapelMatematika.id, type: "pg", question: "Hasil dari ∫ 2x dx adalah...", options: JSON.stringify(["x² + C", "2x² + C", "x + C", "2x + C"]), answer: "x² + C", score: 1 },
      { subjectId: mapelMatematika.id, type: "pg", question: "Nilai dari ∫₀¹ x² dx adalah...", options: JSON.stringify(["1/2", "1/3", "1/4", "2/3"]), answer: "1/3", score: 1 },
      { subjectId: mapelFisika.id, type: "pg", question: "Hukum Newton I menyatakan...", options: JSON.stringify(["F = ma", "Aksi = reaksi", "Benda diam tetap diam", "Energi kekal"]), answer: "Benda diam tetap diam", score: 1 },
      { subjectId: mapelBIndo.id, type: "essay", question: "Jelaskan perbedaan teks eksposisi dan teks argumentasi!", options: null, answer: "Eksposisi menjelaskan, argumentasi meyakinkan", score: 5 },
    ],
  });

  const jadwalUjian = await prisma.examSchedule.create({
    data: {
      title: "UTS Matematika XII",
      subjectId: mapelMatematika.id,
      examTypeId: uts.id,
      classGrade: 12,
      date: new Date("2026-07-10"),
      startTime: "08:00",
      endTime: "10:00",
      duration: 90,
      token: "MTK2026",
      status: "active",
    },
  });

  await prisma.examSchedule.createMany({
    data: [
      { title: "UTS Bahasa Indonesia XII", subjectId: mapelBIndo.id, examTypeId: uts.id, classGrade: 12, date: new Date("2026-07-12"), startTime: "08:00", endTime: "09:30", duration: 90, token: "BIN2026", status: "draft" },
      { title: "Try Out Matematika XII", subjectId: mapelMatematika.id, examTypeId: tryout.id, classGrade: 12, date: new Date("2026-07-25"), startTime: "07:30", endTime: "10:30", duration: 180, token: "TRY2026", status: "draft" },
      { title: "UAS Fisika XII", subjectId: mapelFisika.id, examTypeId: uas.id, classGrade: 12, date: new Date("2026-06-20"), startTime: "08:00", endTime: "10:00", duration: 120, token: "FIS2026", status: "finished" },
    ],
  });

  await prisma.examResult.create({
    data: { studentId: siswa1.id, examScheduleId: jadwalUjian.id, score: 85, status: "completed" },
  });

  await prisma.announcement.createMany({
    data: [
      { title: "Jadwal UTS Semester 2", content: "UTS akan dilaksanakan mulai 10 Juli 2026. Harap siswa mempersiapkan diri.", target: "all" },
      { title: "Pembaruan Token Ujian", content: "Token ujian Matematika telah diperbarui. Silakan hubungi wali kelas.", target: "siswa" },
      { title: "Rapat Koordinasi Guru", content: "Rapat koordinasi guru akan dilaksanakan hari Jumat pukul 13.00 di ruang guru.", target: "guru" },
    ],
  });

  console.log("Seed completed!");
  console.log(`School: ${school.name}`);
  console.log(`Admin login: admin / admin123`);
  console.log(`Guru login: guru / guru123`);
  console.log(`Siswa login: siswa / siswa123`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());