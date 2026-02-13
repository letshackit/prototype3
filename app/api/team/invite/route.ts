import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { z } from "zod";

const inviteSchema = z.object({
  email: z.string().email("Valid email required"),
  memberRole: z.enum(["OWNER", "ACCOUNTANT", "HR", "VIEWER"]),
});

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as { id?: string }).id;
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const workspace = await prisma.workspace.findFirst({
      where: {
        OR: [
          { ownerRelation: { userId } },
          { members: { some: { userId } } },
        ],
      },
    });

    if (!workspace) {
      return NextResponse.json({ error: "No workspace found" }, { status: 400 });
    }

    const { checkTeamMemberLimit } = await import("@/services/gates");
    const limitCheck = await checkTeamMemberLimit(workspace.id);
    if (!limitCheck.allowed) {
      return NextResponse.json(
        { error: "Team member limit reached. Upgrade to add more." },
        { status: 400 }
      );
    }

    const body = await req.json();
    const parsed = inviteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { email, memberRole } = parsed.data;

    const existingMember = await prisma.workspaceMember.findFirst({
      where: { workspaceId: workspace.id, user: { email } },
    });
    if (existingMember) {
      return NextResponse.json(
        { error: "This person is already in your team." },
        { status: 400 }
      );
    }

    const invitedUser = await prisma.user.findUnique({
      where: { email },
    });

    if (invitedUser) {
      await prisma.workspaceMember.create({
        data: {
          workspaceId: workspace.id,
          userId: invitedUser.id,
          memberRole,
        },
      });
      return NextResponse.json({
        success: true,
        message: `${email} has been added to your team.`,
      });
    }

    return NextResponse.json({
      success: true,
      message: `Invite will be sent to ${email}. They’ll need to sign up for ComplyWise to join. (Demo: no email sent.)`,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to send invite" },
      { status: 500 }
    );
  }
}
