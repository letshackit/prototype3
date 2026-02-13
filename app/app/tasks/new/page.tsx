import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import NewTaskForm from "./NewTaskForm";

export default async function NewTaskPage() {
  const session = await auth();
  if (!session) redirect("/auth/login");

  const userId = (session.user as { id?: string }).id;
  if (!userId) redirect("/auth/login");

  const workspace = await prisma.workspace.findFirst({
    where: {
      OR: [
        { ownerRelation: { userId } },
        { members: { some: { userId } } },
      ],
    },
  });

  if (!workspace) {
    redirect("/app/onboarding");
  }

  const entities = await prisma.businessEntity.findMany({
    where: { workspaceId: workspace.id },
    select: { id: true, name: true, country: true },
  });

  return <NewTaskForm entities={entities} />;
}
