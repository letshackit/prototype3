/**
 * MockAIProvider tests - mock Prisma so tests run without database.
 */
jest.mock("@/lib/prisma", () => ({
  prisma: {
    complianceCatalogItem: {
      findMany: jest.fn().mockResolvedValue([]),
    },
    businessEntity: {
      findUnique: jest.fn().mockResolvedValue(null),
    },
  },
}));

import { MockAIProvider } from "@/services/ai/MockAIProvider";

describe("MockAIProvider Citations", () => {
  it("should generate citations for GST queries", async () => {
    const provider = new MockAIProvider();
    const response = await provider.chat({
      workspaceId: "test-workspace",
      message: "What is GST?",
    });

    expect(response.reply).toContain("GST");
    expect(Array.isArray(response.citations)).toBe(true);
  });

  it("should include suggested actions", async () => {
    const provider = new MockAIProvider();
    const response = await provider.chat({
      workspaceId: "test-workspace",
      message: "What is due next?",
    });

    expect(Array.isArray(response.suggestedActions)).toBe(true);
  });
});
