import { getPlanLimits } from "@/config/plans";

describe("Plan Gating", () => {
  it("should return correct limits for FREE plan", () => {
    const limits = getPlanLimits("FREE");
    expect(limits.maxEntities).toBe(1);
    expect(limits.maxTeamMembers).toBe(1);
    expect(limits.aiMessagesPerMonth).toBe(10);
    expect(limits.integrationsAllowed).toBe(false);
  });

  it("should return correct limits for STARTER plan", () => {
    const limits = getPlanLimits("STARTER");
    expect(limits.maxEntities).toBe(1);
    expect(limits.maxTeamMembers).toBe(2);
    expect(limits.aiMessagesPerMonth).toBe(200);
    expect(limits.integrationsAllowed).toBe(true);
  });

  it("should return correct limits for GROWTH plan", () => {
    const limits = getPlanLimits("GROWTH");
    expect(limits.maxEntities).toBe(3);
    expect(limits.maxTeamMembers).toBe(5);
    expect(limits.aiMessagesPerMonth).toBe(1000);
  });

  it("should return correct limits for PRO plan", () => {
    const limits = getPlanLimits("PRO");
    expect(limits.maxEntities).toBe(999);
    expect(limits.maxTeamMembers).toBe(20);
    expect(limits.aiMessagesPerMonth).toBe(999999);
  });
});
