import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Lock } from "lucide-react";
import Link from "next/link";

export default async function FilingsPage() {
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
        <h1 className="text-3xl font-bold">Filings</h1>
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

  if (!limits.filingsWorkspace) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <FileText className="h-8 w-8" />
            Filings Workspace
          </h1>
          <p className="text-gray-600 mt-1">Generate filing packs for compliance submissions</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Feature Not Available
            </CardTitle>
            <CardDescription>Filing workspace is not available in your current plan</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Upgrade to STARTER, GROWTH, or PRO plan to access the filing workspace.
            </p>
            <Link href="/app/billing">
              <Button>Upgrade Plan</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const filingTypes = [
    { id: "gst-return", name: "GST Return Pack", country: "INDIA" },
    { id: "vat-return", name: "VAT Return Pack", country: "UAE" },
    { id: "payroll-compliance", name: "Payroll Compliance Pack", country: "ALL" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <FileText className="h-8 w-8" />
          Filings Workspace
        </h1>
        <p className="text-gray-600 mt-1">Generate filing packs for compliance submissions</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Available Filing Types</CardTitle>
          <CardDescription>Select a filing type to generate a filing pack</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filingTypes.map((type) => (
              <Link
                key={type.id}
                href={`/app/filings/${type.id}`}
                className="block p-4 border rounded-lg hover:bg-gray-50"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{type.name}</p>
                    <p className="text-sm text-gray-500">{type.country}</p>
                  </div>
                  <Button variant="outline">Generate Pack</Button>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-sm text-yellow-800">
          <strong>DEMO:</strong> Filing packs generated here are for demonstration purposes only. 
          Do not use for actual tax filing or compliance submissions.
        </p>
      </div>
    </div>
  );
}
