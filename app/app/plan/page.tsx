import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, CheckCircle, XCircle, HelpCircle } from "lucide-react";

export default async function PlanPage() {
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
      entities: {
        include: {
          requirements: {
            include: {
              catalogItem: true,
            },
          },
        },
      },
    },
  });

  if (!workspace || workspace.entities.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">My Compliance Plan</h1>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600">No entity found. Please complete onboarding.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const entity = workspace.entities[0];
  const requirements = entity.requirements;

  const active = requirements.filter((r) => r.status === "ACTIVE");
  const maybe = requirements.filter((r) => r.status === "MAYBE");
  const notApplicable = requirements.filter((r) => r.status === "NOT_APPLICABLE");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Compliance Plan</h1>
        <p className="text-gray-600 mt-1">Compliance requirements for {entity.name}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Applicability Map
          </CardTitle>
          <CardDescription>Overview of compliance requirements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 border rounded-lg bg-green-50">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="font-semibold">Active</span>
              </div>
              <div className="text-3xl font-bold text-green-600">{active.length}</div>
              <p className="text-sm text-gray-600">Requirements that apply</p>
            </div>
            <div className="p-4 border rounded-lg bg-yellow-50">
              <div className="flex items-center gap-2 mb-2">
                <HelpCircle className="h-5 w-5 text-yellow-600" />
                <span className="font-semibold">Maybe</span>
              </div>
              <div className="text-3xl font-bold text-yellow-600">{maybe.length}</div>
              <p className="text-sm text-gray-600">Requires review</p>
            </div>
            <div className="p-4 border rounded-lg bg-gray-50">
              <div className="flex items-center gap-2 mb-2">
                <XCircle className="h-5 w-5 text-gray-600" />
                <span className="font-semibold">Not Applicable</span>
              </div>
              <div className="text-3xl font-bold text-gray-600">{notApplicable.length}</div>
              <p className="text-sm text-gray-600">Does not apply</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Active Requirements</h3>
              <div className="space-y-2">
                {active.map((req) => (
                  <div key={req.id} className="p-3 border rounded-lg">
                    <p className="font-medium">{req.catalogItem.title}</p>
                    <p className="text-sm text-gray-600 mt-1">{req.catalogItem.plainSummary}</p>
                    {req.aiReasoning && (
                      <p className="text-xs text-gray-500 mt-2">
                        <strong>Why this applies:</strong> {req.aiReasoning}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
