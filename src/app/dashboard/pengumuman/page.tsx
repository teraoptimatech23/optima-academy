import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { prisma } from "@/lib/db";
import { formatShortDate } from "@/lib/utils";
import { Megaphone } from "lucide-react";

export default async function PengumumanPage() {
  const announcements = await prisma.announcement.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <PageHeader title="Pengumuman" description="Informasi dan pengumuman sekolah" actionLabel="Buat Pengumuman" />
      <div className="space-y-4">
        {announcements.map((a) => (
          <Card key={a.id}>
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <Megaphone className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle>{a.title}</CardTitle>
                    <p className="text-xs text-slate-400">{formatShortDate(a.createdAt)}</p>
                  </div>
                </div>
                <Badge variant="info">{a.target}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">{a.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}