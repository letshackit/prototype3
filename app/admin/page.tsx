import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Shield, FileText, TrendingUp, CreditCard } from "lucide-react";

export default async function AdminPage() {
  const session = await auth();
  if (!session) redirect("/auth/login");

  const user = session.user as any;
  if (user.role !== "ADMIN") {
    redirect("/app/overview");
  }

  const stats = {
    users: await prisma.user.count(),
    workspaces: await prisma.workspace.count(),
    entities: await prisma.businessEntity.count(),
    catalogItems: await prisma.complianceCatalogItem.count(),
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/app/overview" className="text-2xl font-bold text-blue-600">
              ComplyWise AI
            </Link>
            <span className="text-sm text-gray-500">Admin Panel</span>
          </div>
          <Link href="/app/overview">
            <Button variant="outline">Back to App</Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage the compliance catalog and system</p>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.users}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Workspaces</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.workspaces}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Entities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.entities}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Catalog Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.catalogItems}</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/admin/catalog">
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <FileText className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Compliance Catalog</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Manage compliance catalog items, edit rules, and update citations.
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/updates">
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Regulatory Updates</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Create and publish regulatory updates. AI will analyze impact for all entities.
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/plans">
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CreditCard className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Plan Configuration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  View and edit subscription plan limits and features.
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
