# Optima Academy

Sistem manajemen sekolah modern untuk **ujian CBT**, **rapor digital**, dan **e-learning**. Dibangun dengan Next.js, TypeScript, Prisma, dan SQLite.

## Fitur

- Ujian CBT (bank soal, token, jadwal, hasil)
- Rapor digital
- E-learning (materi, tugas, jadwal)
- Data master: siswa, guru, kelas, mapel, jurusan, tahun ajaran
- Role: admin, guru, siswa
- Dashboard responsif

## Akun demo

| Role  | Username | Password  |
| ----- | -------- | --------- |
| Admin | `admin`  | `admin123` |
| Guru  | `guru`   | `guru123`  |
| Siswa | `siswa`  | `siswa123` |

## Pengembangan lokal

```bash
cp .env.example .env
npm install
npx prisma migrate dev
npm run db:seed
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Deploy (Vercel)

1. Import repositori ini di [Vercel](https://vercel.com/new).
2. Set environment variable `DATABASE_URL` ke `file:./dev.db`.
3. Deploy. Data demo di-bootstrap dari `data/demo.db` ke `/tmp` (ephemeral di serverless).

```bash
npx vercel --prod
```

## Stack

- Next.js 16 + React 19 + TypeScript
- Tailwind CSS v4
- Prisma 7 + SQLite (`better-sqlite3`)
