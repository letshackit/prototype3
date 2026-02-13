import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getAIProvider } from "@/services/ai";
import { checkFeatureGate, incrementUsage } from "@/services/gates";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { message, workspaceId, entityId } = await request.json();

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    // Get user's workspace
    const userId = (session.user as any).id;
    let workspace;

    if (workspaceId) {
      workspace = await prisma.workspace.findFirst({
        where: {
          id: workspaceId,
          OR: [
            { ownerRelation: { userId } },
            { members: { some: { userId } } },
          ],
        },
      });
    } else {
      workspace = await prisma.workspace.findFirst({
        where: {
          OR: [
            { ownerRelation: { userId } },
            { members: { some: { userId } } },
          ],
        },
      });
    }

    if (!workspace) {
      return NextResponse.json({ error: "Workspace not found" }, { status: 404 });
    }

    // Check feature gate
    const gate = await checkFeatureGate(workspace.id, "aiMessagesPerMonth");
    if (!gate.allowed) {
      return NextResponse.json(
        {
          error: gate.reason || "AI message limit reached",
          requiresUpgrade: true,
          message: gate.reason,
        },
        { status: 403 }
      );
    }

    // Call AI provider
    const aiProvider = getAIProvider();
    const response = await aiProvider.chat({
      workspaceId: workspace.id,
      entityId,
      message,
    });

    // Increment usage
    await incrementUsage(workspace.id, "aiMessages", 1);

    return NextResponse.json(response);
  } catch (error: any) {
    console.error("AI chat error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
