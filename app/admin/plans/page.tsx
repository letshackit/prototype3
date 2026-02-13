import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CreditCard } from "lucide-react";
import { PLANS } from "@/config/plans";
import { formatBytes } from "@/lib/utils";

export default async function AdminPlansPage() {
  const session = await auth();
  if (!session) redirect("/auth/login");

  const user = session.user as any;
  if (user.role !== "ADMIN") {
    redirect("/app/overview");
  }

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
        <div className="mb-8">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <CreditCard className="h-8 w-8" />
            Plan Configuration
          </h1>
          <p className="text-gray-600 mt-1">View subscription plan limits and features</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(PLANS).map(([planName, limits]) => (
            <Card key={planName}>
              <CardHeader>
                <CardTitle>{planName}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <p>Entities: {limits.maxEntities === 999 ? "Unlimited" : limits.maxEntities}</p>
                  <p>Countries: {limits.maxCountries === 999 ? "Unlimited" : limits.maxCountries}</p>
                  <p>Team: {limits.maxTeamMembers}</p>
                  <p>AI Messages: {limits.aiMessagesPerMonth === 999999 ? "Unlimited" : limits.aiMessagesPerMonth}/month</p>
                  <p>Notices: {limits.noticesAnalyzedPerMonth === 999999 ? "Unlimited" : limits.noticesAnalyzedPerMonth}/month</p>
                  <p>Storage: {formatBytes(limits.maxStorageBytes)}</p>
                  <p>Integrations: {limits.integrationsAllowed ? "Yes" : "No"}</p>
                  <p>Filings: {limits.filingsWorkspace ? "Yes" : "No"}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
