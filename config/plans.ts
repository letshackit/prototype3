export type PlanType = "FREE" | "STARTER" | "GROWTH" | "PRO";

export interface PlanLimits {
  maxEntities: number;
  maxCountries: number;
  maxTeamMembers: number;
  aiMessagesPerMonth: number;
  noticesAnalyzedPerMonth: number;
  maxStorageBytes: number;
  integrationsAllowed: boolean;
  filingsWorkspace: boolean;
}

export const PLANS: Record<PlanType, PlanLimits> = {
  FREE: {
    maxEntities: 1,
    maxCountries: 1,
    maxTeamMembers: 1,
    aiMessagesPerMonth: 10,
    noticesAnalyzedPerMonth: 1,
    maxStorageBytes: 100 * 1024 * 1024, // 100MB
    integrationsAllowed: false,
    filingsWorkspace: false,
  },
  STARTER: {
    maxEntities: 1,
    maxCountries: 1,
    maxTeamMembers: 2,
    aiMessagesPerMonth: 200,
    noticesAnalyzedPerMonth: 5,
    maxStorageBytes: 2 * 1024 * 1024 * 1024, // 2GB
    integrationsAllowed: true,
    filingsWorkspace: true,
  },
  GROWTH: {
    maxEntities: 3,
    maxCountries: 2,
    maxTeamMembers: 5,
    aiMessagesPerMonth: 1000,
    noticesAnalyzedPerMonth: 20,
    maxStorageBytes: 10 * 1024 * 1024 * 1024, // 10GB
    integrationsAllowed: true,
    filingsWorkspace: true,
  },
  PRO: {
    maxEntities: 999,
    maxCountries: 999,
    maxTeamMembers: 20,
    aiMessagesPerMonth: 999999,
    noticesAnalyzedPerMonth: 999999,
    maxStorageBytes: 100 * 1024 * 1024 * 1024, // 100GB
    integrationsAllowed: true,
    filingsWorkspace: true,
  },
};

export function getPlanLimits(plan: PlanType): PlanLimits {
  return PLANS[plan];
}
