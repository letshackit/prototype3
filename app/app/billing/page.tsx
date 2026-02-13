import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getPlanLimits } from "@/config/plans";
import { formatBytes } from "@/lib/utils";
import { CreditCard, Check } from "lucide-react";

export default async function BillingPage() {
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
        <h1 className="text-3xl font-bold">Billing</h1>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600">No workspace found.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const limits = getPlanLimits(workspace.plan as any);
  const currentPeriod = new Date().toISOString().slice(0, 7);
  const usage = await prisma.usageCounter.findUnique({
    where: {
      workspaceId_period: {
        workspaceId: workspace.id,
        period: currentPeriod,
      },
    },
  });

  const plans = ["FREE", "STARTER", "GROWTH", "PRO"] as const;
  const currentPlanIndex = plans.indexOf(workspace.plan as any);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <CreditCard className="h-8 w-8" />
          Billing & Usage
        </h1>
        <p className="text-gray-600 mt-1">Manage your subscription and view usage</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Current Plan: {workspace.plan}</CardTitle>
          <CardDescription>Your subscription details and limits</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium mb-2">Plan Limits</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  {limits.maxEntities} Business Entity{limits.maxEntities !== 1 ? "ies" : ""}
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  {limits.maxCountries} Countr{limits.maxCountries !== 1 ? "ies" : "y"}
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  {limits.maxTeamMembers} Team Member{limits.maxTeamMembers !== 1 ? "s" : ""}
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  {limits.aiMessagesPerMonth === 999999 ? "Unlimited" : limits.aiMessagesPerMonth} AI Messages/month
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  {limits.noticesAnalyzedPerMonth === 999999 ? "Unlimited" : limits.noticesAnalyzedPerMonth} Notice Analyses/month
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  {formatBytes(limits.maxStorageBytes)} Storage
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  {limits.integrationsAllowed ? "Integrations Enabled" : "No Integrations"}
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  {limits.filingsWorkspace ? "Filing Workspace Enabled" : "No Filing Workspace"}
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Current Usage (Period: {currentPeriod})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>AI Messages</span>
                <span>{usage?.aiMessagesUsed || 0} / {limits.aiMessagesPerMonth === 999999 ? "∞" : limits.aiMessagesPerMonth}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{
                    width: `${Math.min(100, ((usage?.aiMessagesUsed || 0) / (limits.aiMessagesPerMonth === 999999 ? 1 : limits.aiMessagesPerMonth)) * 100)}%`,
                  }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Notice Analyses</span>
                <span>{usage?.noticesAnalyzedUsed || 0} / {limits.noticesAnalyzedPerMonth === 999999 ? "∞" : limits.noticesAnalyzedPerMonth}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{
                    width: `${Math.min(100, ((usage?.noticesAnalyzedUsed || 0) / (limits.noticesAnalyzedPerMonth === 999999 ? 1 : limits.noticesAnalyzedPerMonth)) * 100)}%`,
                  }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Storage</span>
                <span>{formatBytes(Number(usage?.documentsStoredBytesUsed || 0))} / {formatBytes(limits.maxStorageBytes)}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{
                    width: `${Math.min(100, (Number(usage?.documentsStoredBytesUsed || 0) / limits.maxStorageBytes) * 100)}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {currentPlanIndex < plans.length - 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Upgrade Plan</CardTitle>
            <CardDescription>Unlock more features with a higher plan</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Upgrade to {plans[currentPlanIndex + 1]} to get more features and higher limits.
            </p>
            <form action="/api/billing/upgrade" method="POST">
              <input type="hidden" name="workspaceId" value={workspace.id} />
              <input type="hidden" name="newPlan" value={plans[currentPlanIndex + 1]} />
              <Button type="submit">Upgrade to {plans[currentPlanIndex + 1]}</Button>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
