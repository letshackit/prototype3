import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PLANS, type PlanType } from "@/config/plans";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const formData = await request.formData();
    const workspaceId = formData.get("workspaceId") as string;
    const newPlan = formData.get("newPlan") as PlanType;

    if (!workspaceId || !newPlan) {
      return NextResponse.json(
        { error: "Missing workspaceId or newPlan" },
        { status: 400 }
      );
    }

    if (!Object.keys(PLANS).includes(newPlan)) {
      return NextResponse.json(
        { error: "Invalid plan" },
        { status: 400 }
      );
    }

    // Verify user owns the workspace
    const workspace = await prisma.workspace.findFirst({
      where: {
        id: workspaceId,
        ownerRelation: { userId },
      },
    });

    if (!workspace) {
      return NextResponse.json(
        { error: "Workspace not found or access denied" },
        { status: 403 }
      );
    }

    // Update plan
    await prisma.workspace.update({
      where: { id: workspaceId },
      data: { plan: newPlan },
    });

    return NextResponse.json({ success: true, plan: newPlan });
  } catch (error: any) {
    console.error("Billing upgrade error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
