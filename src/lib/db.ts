import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@/generated/prisma/client";
import fs from "fs";
import path from "path";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

function resolveDbPath() {
  const envUrl = process.env.DATABASE_URL?.replace(/^file:/, "");

  if (process.env.NODE_ENV === "production") {
    const tmpPath = "/tmp/optima-academy.db";
    if (!fs.existsSync(tmpPath)) {
      const demoPath = path.join(process.cwd(), "data", "demo.db");
      if (fs.existsSync(demoPath)) {
        fs.copyFileSync(demoPath, tmpPath);
      }
    }
    return tmpPath;
  }

  if (envUrl) {
    return path.isAbsolute(envUrl) ? envUrl : path.join(process.cwd(), envUrl);
  }

  return path.join(process.cwd(), "dev.db");
}

function createPrismaClient() {
  const dbPath = resolveDbPath();
  const adapter = new PrismaBetterSqlite3({ url: `file:${dbPath}` });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;