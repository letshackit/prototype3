import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import { Calendar as CalendarIcon } from "lucide-react";

export default async function CalendarPage() {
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
        <h1 className="text-3xl font-bold">Calendar</h1>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600">No workspace found.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const events = await prisma.calendarEvent.findMany({
    where: { workspaceId: workspace.id },
    include: { entity: true },
    orderBy: { dueDate: "asc" },
  });

  const upcoming = events.filter((e) => e.status === "UPCOMING");
  const overdue = events.filter((e) => e.status === "OVERDUE");
  const done = events.filter((e) => e.status === "DONE");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <CalendarIcon className="h-8 w-8" />
          Calendar
        </h1>
        <p className="text-gray-600 mt-1">Upcoming deadlines and events</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Upcoming ({upcoming.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {upcoming.slice(0, 5).map((event) => (
                <div key={event.id} className="p-3 border rounded-lg">
                  <p className="font-medium">{event.title}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Due {formatDate(event.dueDate)}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-red-600">Overdue ({overdue.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {overdue.slice(0, 5).map((event) => (
                <div key={event.id} className="p-3 border border-red-200 rounded-lg bg-red-50">
                  <p className="font-medium">{event.title}</p>
                  <p className="text-sm text-red-600 mt-1">
                    Due {formatDate(event.dueDate)}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-green-600">Completed ({done.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {done.slice(0, 5).map((event) => (
                <div key={event.id} className="p-3 border rounded-lg opacity-60">
                  <p className="font-medium line-through">{event.title}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Completed {formatDate(event.dueDate)}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
