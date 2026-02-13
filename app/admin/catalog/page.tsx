import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FileText, Plus } from "lucide-react";

export default async function AdminCatalogPage() {
  const session = await auth();
  if (!session) redirect("/auth/login");

  const user = session.user as any;
  if (user.role !== "ADMIN") {
    redirect("/app/overview");
  }

  const catalogItems = await prisma.complianceCatalogItem.findMany({
    orderBy: { createdAt: "desc" },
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
              <FileText className="h-8 w-8" />
              Compliance Catalog
            </h1>
            <p className="text-gray-600 mt-1">Manage compliance catalog items</p>
          </div>
          <Link href="/admin/catalog/new">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Item
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Catalog Items ({catalogItems.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {catalogItems.map((item: { id: string; title: string; country: string; category: string; frequency: string; lastUpdatedAt: Date }) => (
                <Link
                  key={item.id}
                  href={`/admin/catalog/${item.id}`}
                  className="block p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        {item.country} • {item.category} • {item.frequency}
                      </p>
                    </div>
                    <span className="text-xs text-gray-500">
                      Updated {new Date(item.lastUpdatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
