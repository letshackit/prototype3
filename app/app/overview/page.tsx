import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Calendar, AlertCircle, CheckSquare, TrendingUp, Sparkles, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import OverviewClient from "./OverviewClient";

export default async function OverviewPage() {
  const session = await auth();
  if (!session) redirect("/auth/login");

  const userId = (session.user as any).id;

  const workspaces = await prisma.workspace.findMany({
    where: {
      OR: [
        { ownerRelation: { userId } },
        { members: { some: { userId } } },
      ],
    },
    include: {
      entities: true,
      _count: {
        select: {
          tasks: true,
          notices: true,
          events: true,
        },
      },
    },
  });

  if (workspaces.length === 0) {
    return (
      <div className="space-y-6 max-w-2xl mx-auto text-center py-12 animate-fade-in">
        <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center shadow-xl">
          <Sparkles className="h-10 w-10 text-white" />
        </div>
        <h1 className="text-4xl font-heading font-bold text-gradient">
          Welcome to ComplyWise AI
        </h1>
        <p className="text-lg text-muted-foreground">
          Let's set up your workspace and get you started with smarter compliance.
        </p>
        <Link href="/app/onboarding">
          <Button size="lg" className="rounded-xl shadow-lg hover:shadow-xl transition-all">
            Start Onboarding
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    );
  }

  const workspace = workspaces[0];
  const entity = workspace.entities[0];

  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);
  const upcomingTasks = await prisma.task.findMany({
    where: {
      workspaceId: workspace.id,
      dueDate: {
        lte: nextWeek,
        gte: new Date(),
      },
      status: { not: "DONE" },
    },
    take: 5,
    orderBy: { dueDate: "asc" },
  });

  const overdueTasks = await prisma.task.count({
    where: {
      workspaceId: workspace.id,
      dueDate: { lt: new Date() },
      status: { not: "DONE" },
    },
  });

  const overdueEvents = await prisma.calendarEvent.count({
    where: {
      workspaceId: workspace.id,
      dueDate: { lt: new Date() },
      status: { not: "DONE" },
    },
  });

  const openNotices = await prisma.notice.count({
    where: {
      workspaceId: workspace.id,
      status: "OPEN",
    },
  });

  const totalOverdue = overdueTasks + overdueEvents;
  const totalOpen = openNotices;
  const healthScore = Math.max(0, 100 - (totalOverdue * 10) - (totalOpen * 5));

  const recentUpdates = await prisma.updateImpact.findMany({
    where: {
      entityId: entity?.id,
      affects: "YES",
    },
    include: {
      update: true,
    },
    take: 3,
    orderBy: { createdAt: "desc" },
  });

  return (
    <OverviewClient
      userName={session.user?.name || ""}
      healthScore={healthScore}
      totalOverdue={totalOverdue}
      totalOpen={totalOpen}
      upcomingTasksCount={upcomingTasks.length}
      openNoticesCount={openNotices}
      recentUpdatesCount={recentUpdates.length}
      upcomingTasks={upcomingTasks.map(t => ({
        id: t.id,
        title: t.title,
        dueDate: t.dueDate?.toISOString() || null,
        priority: t.priority,
      }))}
      recentUpdates={recentUpdates.map(i => ({
        id: i.id,
        title: i.update.title,
        summary: i.update.summaryPlain,
      }))}
    />
  );
}
