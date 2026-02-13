import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getAIProvider } from "@/services/ai";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const data = await request.json();

    // Get or create workspace
    let workspace = await prisma.workspace.findFirst({
      where: {
        OR: [
          { ownerRelation: { userId } },
          { members: { some: { userId } } },
        ],
      },
    });

    if (!workspace) {
      workspace = await prisma.workspace.create({
        data: {
          name: `${data.name} Workspace`,
          plan: "FREE",
        },
      });
      await prisma.workspaceOwner.create({
        data: { workspaceId: workspace.id, userId },
      });
      await prisma.workspaceMember.create({
        data: {
          workspaceId: workspace.id,
          userId,
          memberRole: "OWNER",
        },
      });
    }

    // Create business entity
    const entity = await prisma.businessEntity.create({
      data: {
        workspaceId: workspace.id,
        name: data.name,
        country: data.country,
        region: data.region,
        entityType: data.entityType,
        industry: data.industry,
        revenueBand: data.revenueBand,
        employeeCount: parseInt(data.employeeCount) || 0,
        taxIds: JSON.stringify({}),
        simpleMode: true,
      },
    });

    // Generate compliance plan using AI
    const aiProvider = getAIProvider();
    const plan = await aiProvider.generateCompliancePlan(entity.id);

    // Create entity requirements
    for (const req of plan.requirements) {
      await prisma.entityRequirement.create({
        data: {
          entityId: entity.id,
          catalogItemId: req.catalogItemId,
          status: req.status,
          aiReasoning: req.reasoning,
        },
      });
    }

    // Create calendar events for active requirements
    const activeRequirements = await prisma.entityRequirement.findMany({
      where: {
        entityId: entity.id,
        status: "ACTIVE",
      },
      include: {
        catalogItem: true,
      },
    });

    for (const req of activeRequirements) {
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 30); // Demo: 30 days from now

      await prisma.calendarEvent.create({
        data: {
          workspaceId: workspace.id,
          entityId: entity.id,
          title: `DEMO: ${req.catalogItem.title}`,
          description: req.catalogItem.plainSummary,
          startDate: new Date(),
          dueDate,
          status: "UPCOMING",
          sourceType: "REQUIREMENT",
          sourceId: req.id,
        },
      });
    }

    return NextResponse.json({ success: true, entityId: entity.id });
  } catch (error: any) {
    console.error("Onboarding error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
