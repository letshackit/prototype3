import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { z } from "zod";

const createTaskSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  entityId: z.string().min(1, "Select an entity"),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]).default("MEDIUM"),
  dueDate: z.string().optional(),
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

    const body = await req.json();
    const parsed = createTaskSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { title, description, entityId, priority, dueDate } = parsed.data;

    const entity = await prisma.businessEntity.findFirst({
      where: { id: entityId, workspaceId: workspace.id },
    });
    if (!entity) {
      return NextResponse.json({ error: "Invalid entity" }, { status: 400 });
    }

    const task = await prisma.task.create({
      data: {
        workspaceId: workspace.id,
        entityId,
        title,
        description: description ?? null,
        priority,
        dueDate: dueDate ? new Date(dueDate) : null,
        status: "TODO",
      },
    });

    return NextResponse.json({ task, redirect: `/app/tasks` });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to create task" },
      { status: 500 }
    );
  }
}
