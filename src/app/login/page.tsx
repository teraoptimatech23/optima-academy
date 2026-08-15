"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GraduationCap, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const demoAccounts = [
  { role: "Admin", username: "admin", password: "admin123", color: "bg-indigo-500" },
  { role: "Guru", username: "guru", password: "guru123", color: "bg-emerald-500" },
  { role: "Siswa", username: "siswa", password: "siswa123", color: "bg-amber-500" },
];

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Login gagal");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Terjadi kesalahan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  function fillDemo(account: (typeof demoAccounts)[0]) {
    setUsername(account.username);
    setPassword(account.password);
    setError("");
  }

  return (
    <div className="flex min-h-screen">
      <div className="hidden flex-1 flex-col justify-between bg-gradient-to-br from-indigo-600 via-violet-600 to-indigo-800 p-12 text-white lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
            <GraduationCap className="h-7 w-7" />
          </div>
          <div>
            <p className="text-xl font-bold">Optima School</p>
            <p className="text-sm text-indigo-200">Platform Sekolah Modern</p>
          </div>
        </div>

        <div>
          <h2 className="text-4xl font-bold leading-tight">
            Satu Platform untuk
            <br />
            Seluruh Kebutuhan Sekolah
          </h2>
          <p className="mt-4 max-w-md text-indigo-100">
            Ujian CBT, rapor digital, e-learning, dan manajemen data — semua dalam antarmuka yang responsif dan cepat.
          </p>
        </div>

        <p className="text-sm text-indigo-200">© 2026 Optima School</p>
      </div>

      <div className="flex flex-1 items-center justify-center bg-slate-50 p-6">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <p className="text-xl font-bold text-slate-900">Optima School</p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50">
            <h1 className="text-2xl font-bold text-slate-900">Masuk</h1>
            <p className="mt-1 text-sm text-slate-500">Masukkan kredensial akun Anda</p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Username</label>
                <Input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username"
                  required
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  required
                />
              </div>

              {error && (
                <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-600">{error}</div>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {loading ? "Memproses..." : "Masuk"}
              </Button>
            </form>

            <div className="mt-6">
              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-400">Akun Demo</p>
              <div className="grid grid-cols-3 gap-2">
                {demoAccounts.map((account) => (
                  <button
                    key={account.role}
                    type="button"
                    onClick={() => fillDemo(account)}
                    className="rounded-xl border border-slate-200 p-3 text-center transition hover:border-indigo-300 hover:bg-indigo-50"
                  >
                    <div className={`mx-auto mb-1.5 h-2 w-2 rounded-full ${account.color}`} />
                    <p className="text-xs font-semibold text-slate-700">{account.role}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            <Link href="/" className="text-indigo-600 hover:underline">
              ← Kembali ke beranda
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}