import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, CheckCircle, XCircle } from "lucide-react";

export default async function IntegrationsPage() {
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
    include: {
      connections: true,
    },
  });

  if (!workspace) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Integrations</h1>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600">No workspace found.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { getPlanLimits } = await import("@/config/plans");
  const limits = getPlanLimits(workspace.plan as any);

  const providers = [
    { id: "ZOHO_BOOKS", name: "Zoho Books", description: "Sync invoices and transactions" },
    { id: "TALLY", name: "Tally", description: "Import accounting data" },
    { id: "QUICKBOOKS", name: "QuickBooks", description: "Sync financial records" },
    { id: "EMAIL_INBOX", name: "Email Inbox", description: "Monitor compliance emails" },
    { id: "GOOGLE_DRIVE", name: "Google Drive", description: "Access documents from Drive" },
    { id: "PAYROLL", name: "Payroll System", description: "Sync payroll data" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Building2 className="h-8 w-8" />
          Integrations
        </h1>
        <p className="text-gray-600 mt-1">Connect your business tools</p>
      </div>

      {!limits.integrationsAllowed && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardHeader>
            <CardTitle>Integrations Not Available</CardTitle>
            <CardDescription>Upgrade your plan to access integrations</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Integrations are available in STARTER, GROWTH, and PRO plans.
            </p>
            <Button asChild>
              <a href="/app/billing">Upgrade Plan</a>
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {providers.map((provider) => {
          const connection = workspace.connections.find((c) => c.provider === provider.id);
          const isConnected = connection?.status === "CONNECTED";

          return (
            <Card key={provider.id}>
              <CardHeader>
                <CardTitle>{provider.name}</CardTitle>
                <CardDescription>{provider.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {isConnected ? (
                      <>
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="text-sm text-green-600">Connected</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-5 w-5 text-gray-400" />
                        <span className="text-sm text-gray-600">Not Connected</span>
                      </>
                    )}
                  </div>
                  <Button variant={isConnected ? "outline" : "default"} disabled={!limits.integrationsAllowed}>
                    {isConnected ? "Disconnect" : "Connect"}
                  </Button>
                </div>
                {isConnected && connection.lastSyncedAt && (
                  <p className="text-xs text-gray-500 mt-2">
                    Last synced: {new Date(connection.lastSyncedAt).toLocaleString()}
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Demo Notice</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600">
            <strong>DEMO:</strong> Integrations are simulated for demonstration purposes. 
            In a production system, these would connect to real APIs and sync actual data.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
