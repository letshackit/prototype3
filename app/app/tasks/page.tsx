import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import TasksClient from "./TasksClient";

export default async function TasksPage() {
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
        <h1 className="text-3xl font-bold">Tasks</h1>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600">No workspace found. Please complete onboarding.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const tasks = await prisma.task.findMany({
    where: { workspaceId: workspace.id },
    include: {
      entity: true,
      checklist: true,
    },
    orderBy: [
      { dueDate: "asc" },
      { priority: "desc" },
    ],
  });

  const tasksByStatus = {
    TODO: tasks.filter((t) => t.status === "TODO").map(t => ({
      id: t.id,
      title: t.title,
      dueDate: t.dueDate?.toISOString() || null,
      priority: t.priority,
      entity: t.entity ? { name: t.entity.name } : null,
    })),
    IN_PROGRESS: tasks.filter((t) => t.status === "IN_PROGRESS").map(t => ({
      id: t.id,
      title: t.title,
      dueDate: t.dueDate?.toISOString() || null,
      priority: t.priority,
      entity: t.entity ? { name: t.entity.name } : null,
    })),
    REVIEW: tasks.filter((t) => t.status === "REVIEW").map(t => ({
      id: t.id,
      title: t.title,
      dueDate: t.dueDate?.toISOString() || null,
      priority: t.priority,
      entity: t.entity ? { name: t.entity.name } : null,
    })),
    DONE: tasks.filter((t) => t.status === "DONE").map(t => ({
      id: t.id,
      title: t.title,
      dueDate: t.dueDate?.toISOString() || null,
      priority: t.priority,
      entity: t.entity ? { name: t.entity.name } : null,
    })),
  };

  return <TasksClient tasksByStatus={tasksByStatus} />;
}
