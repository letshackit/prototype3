import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Upload, FileText } from "lucide-react";
import { formatDate, formatBytes } from "@/lib/utils";

export default async function DocumentsPage() {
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
        <h1 className="text-3xl font-bold">Documents</h1>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600">No workspace found.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const documents = await prisma.document.findMany({
    where: { workspaceId: workspace.id },
    include: { entity: true },
    orderBy: { createdAt: "desc" },
  });

  const totalSize = documents.reduce((sum, doc) => sum + doc.sizeBytes, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Documents</h1>
          <p className="text-gray-600 mt-1">Manage your compliance documents</p>
        </div>
        <Link href="/app/documents/upload">
          <Button>
            <Upload className="h-4 w-4 mr-2" />
            Upload Document
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Storage Usage</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600">
            Total: {formatBytes(totalSize)} / {formatBytes(2 * 1024 * 1024 * 1024)} (2GB limit)
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Documents ({documents.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {documents.length > 0 ? (
            <div className="space-y-2">
              {documents.map((doc) => (
                <Link
                  key={doc.id}
                  href={`/app/documents/${doc.id}`}
                  className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50"
                >
                  <FileText className="h-8 w-8 text-blue-600" />
                  <div className="flex-1">
                    <p className="font-medium">{doc.originalName}</p>
                    <p className="text-sm text-gray-500">
                      {doc.docType} • {formatBytes(doc.sizeBytes)} • {formatDate(doc.createdAt)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No documents yet. Upload your first document!</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
