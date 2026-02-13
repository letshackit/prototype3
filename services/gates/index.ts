import { prisma } from "@/lib/prisma";
import { getPlanLimits, type PlanType } from "@/config/plans";

export async function checkFeatureGate(
  workspaceId: string,
  feature: keyof ReturnType<typeof getPlanLimits>
): Promise<{ allowed: boolean; reason?: string }> {
  const workspace = await prisma.workspace.findUnique({
    where: { id: workspaceId },
  });

  if (!workspace) {
    return { allowed: false, reason: "Workspace not found" };
  }

  const limits = getPlanLimits(workspace.plan as PlanType);
  const limit = limits[feature];

  if (typeof limit === "boolean") {
    return { allowed: limit, reason: limit ? undefined : "Feature not available in your plan" };
  }

  // For numeric limits, check usage
  if (typeof limit === "number") {
    const currentPeriod = new Date().toISOString().slice(0, 7); // YYYY-MM
    const usage = await prisma.usageCounter.findUnique({
      where: {
        workspaceId_period: {
          workspaceId,
          period: currentPeriod,
        },
      },
    });

    if (feature === "aiMessagesPerMonth") {
      const used = usage?.aiMessagesUsed || 0;
      return {
        allowed: used < limit,
        reason: used >= limit ? `AI message limit (${limit}/month) reached` : undefined,
      };
    }

    if (feature === "noticesAnalyzedPerMonth") {
      const used = usage?.noticesAnalyzedUsed || 0;
      return {
        allowed: used < limit,
        reason: used >= limit ? `Notice analysis limit (${limit}/month) reached` : undefined,
      };
    }

    if (feature === "maxStorageBytes") {
      const used = Number(usage?.documentsStoredBytesUsed || 0);
      return {
        allowed: used < limit,
        reason: used >= limit ? `Storage limit (${(limit / 1024 / 1024).toFixed(0)}MB) reached` : undefined,
      };
    }
  }

  return { allowed: true };
}

export async function checkEntityLimit(workspaceId: string): Promise<{
  allowed: boolean;
  reason?: string;
  current: number;
  limit: number;
}> {
  const workspace = await prisma.workspace.findUnique({
    where: { id: workspaceId },
  });

  if (!workspace) {
    return { allowed: false, reason: "Workspace not found", current: 0, limit: 0 };
  }

  const limits = getPlanLimits(workspace.plan as PlanType);
  const current = await prisma.businessEntity.count({
    where: { workspaceId },
  });

  return {
    allowed: current < limits.maxEntities,
    reason:
      current >= limits.maxEntities
        ? `Entity limit (${limits.maxEntities}) reached. Upgrade to add more entities.`
        : undefined,
    current,
    limit: limits.maxEntities,
  };
}

export async function checkTeamMemberLimit(workspaceId: string): Promise<{
  allowed: boolean;
  reason?: string;
  current: number;
  limit: number;
}> {
  const workspace = await prisma.workspace.findUnique({
    where: { id: workspaceId },
  });

  if (!workspace) {
    return { allowed: false, reason: "Workspace not found", current: 0, limit: 0 };
  }

  const limits = getPlanLimits(workspace.plan as PlanType);
  const current = await prisma.workspaceMember.count({
    where: { workspaceId },
  });

  return {
    allowed: current < limits.maxTeamMembers,
    reason:
      current >= limits.maxTeamMembers
        ? `Team member limit (${limits.maxTeamMembers}) reached. Upgrade to add more members.`
        : undefined,
    current,
    limit: limits.maxTeamMembers,
  };
}

export async function incrementUsage(
  workspaceId: string,
  type: "aiMessages" | "noticesAnalyzed" | "storage",
  amount: number = 1
): Promise<void> {
  const currentPeriod = new Date().toISOString().slice(0, 7);

  await prisma.usageCounter.upsert({
    where: {
      workspaceId_period: {
        workspaceId,
        period: currentPeriod,
      },
    },
    create: {
      workspaceId,
      period: currentPeriod,
      aiMessagesUsed: type === "aiMessages" ? amount : 0,
      noticesAnalyzedUsed: type === "noticesAnalyzed" ? amount : 0,
      documentsStoredBytesUsed: type === "storage" ? BigInt(amount) : BigInt(0),
    },
    update: {
      ...(type === "aiMessages" && {
        aiMessagesUsed: { increment: amount },
      }),
      ...(type === "noticesAnalyzed" && {
        noticesAnalyzedUsed: { increment: amount },
      }),
      ...(type === "storage" && {
        documentsStoredBytesUsed: { increment: BigInt(amount) },
      }),
    },
  });
}
