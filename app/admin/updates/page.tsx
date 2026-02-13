import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { TrendingUp, Plus } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default async function AdminUpdatesPage() {
  const session = await auth();
  if (!session) redirect("/auth/login");

  const user = session.user as any;
  if (user.role !== "ADMIN") {
    redirect("/app/overview");
  }

  const updates = await prisma.regUpdate.findMany({
    orderBy: { publishedAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/admin" className="text-2xl font-bold text-blue-600">
            ComplyWise AI Admin
          </Link>
          <Link href="/admin">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <TrendingUp className="h-8 w-8" />
              Regulatory Updates
            </h1>
            <p className="text-gray-600 mt-1">Create and publish regulatory updates</p>
          </div>
          <Link href="/admin/updates/new">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Update
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Published Updates ({updates.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {updates.map((update: { id: string; title: string; summaryPlain: string; country: string; publishedAt: Date; effectiveDateDemo: Date; sourceUrlDemo: string | null }) => (
                <div key={update.id} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium">{update.title}</p>
                      <p className="text-sm text-gray-500 mt-1">{update.summaryPlain}</p>
                      <div className="flex gap-4 mt-2 text-xs text-gray-500">
                        <span>{update.country}</span>
                        <span>Published: {formatDate(update.publishedAt)}</span>
                        <span>Effective: {formatDate(update.effectiveDateDemo)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
