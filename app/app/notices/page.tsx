import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AlertCircle, Upload } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default async function NoticesPage() {
  const session = await auth();
  if (!session) redirect("/auth/login");

  const userId = (session.user as any).id;

  const workspace = await prisma.workspace.findFirst({
    where: {
      OR: [
        { ownerRelation: { userId } },
        { members: { some: { userId } } },
      ],
    },
  });

  if (!workspace) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Notices</h1>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600">No workspace found.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const notices = await prisma.notice.findMany({
    where: { workspaceId: workspace.id },
    include: { entity: true },
    orderBy: { receivedDate: "desc" },
  });

  const open = notices.filter((n) => n.status === "OPEN");
  const inProgress = notices.filter((n) => n.status === "IN_PROGRESS");
  const closed = notices.filter((n) => n.status === "CLOSED");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <AlertCircle className="h-8 w-8" />
            Notices
          </h1>
          <p className="text-gray-600 mt-1">Manage notices from authorities</p>
        </div>
        <Link href="/app/notices/upload">
          <Button>
            <Upload className="h-4 w-4 mr-2" />
            Upload Notice
          </Button>
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Open ({open.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {open.map((notice) => (
                <Link
                  key={notice.id}
                  href={`/app/notices/${notice.id}`}
                  className="block p-3 border rounded-lg hover:bg-gray-50"
                >
                  <p className="font-medium">{notice.title}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {notice.authorityDemo} • Due {formatDate(notice.responseDueDateDemo)}
                  </p>
                  {notice.aiRiskLevel && (
                    <span className={`inline-block mt-2 text-xs px-2 py-1 rounded ${
                      notice.aiRiskLevel === "HIGH" ? "bg-red-100 text-red-700" :
                      notice.aiRiskLevel === "MEDIUM" ? "bg-yellow-100 text-yellow-700" :
                      "bg-green-100 text-green-700"
                    }`}>
                      {notice.aiRiskLevel} Risk
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">In Progress ({inProgress.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {inProgress.map((notice) => (
                <Link
                  key={notice.id}
                  href={`/app/notices/${notice.id}`}
                  className="block p-3 border rounded-lg hover:bg-gray-50"
                >
                  <p className="font-medium">{notice.title}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {notice.authorityDemo}
                  </p>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Closed ({closed.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {closed.map((notice) => (
                <Link
                  key={notice.id}
                  href={`/app/notices/${notice.id}`}
                  className="block p-3 border rounded-lg opacity-60"
                >
                  <p className="font-medium line-through">{notice.title}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {notice.authorityDemo}
                  </p>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
