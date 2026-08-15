import { createSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { username, password } = await request.json();

  const user = await prisma.user.findUnique({ where: { username } });

  if (!user || user.password !== password) {
    return NextResponse.json({ error: "Username atau password salah" }, { status: 401 });
  }

  await createSession(user.id);

  return NextResponse.json({
    success: true,
    user: { name: user.name, role: user.role },
  });
}