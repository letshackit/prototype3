import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Plus } from "lucide-react";
import Link from "next/link";

export default async function TeamPage() {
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
    include: {
      members: {
        include: {
          user: true,
        },
      },
    },
  });

  if (!workspace) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Team</h1>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600">No workspace found.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { getPlanLimits } = await import("@/config/plans");
  const limits = getPlanLimits(workspace.plan as any);
  const { checkTeamMemberLimit } = await import("@/services/gates");
  const limitCheck = await checkTeamMemberLimit(workspace.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Users className="h-8 w-8" />
            Team
          </h1>
          <p className="text-gray-600 mt-1">Manage team members and permissions</p>
        </div>
        {limitCheck.allowed ? (
          <Link href="/app/team/invite">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Invite Member
            </Button>
          </Link>
        ) : (
          <div className="text-sm text-gray-600">
            <p>Team limit reached ({limitCheck.current}/{limitCheck.limit})</p>
            <Link href="/app/billing" className="text-blue-600 hover:underline">
              Upgrade to add more
            </Link>
          </div>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Team Members ({workspace.members.length} / {limits.maxTeamMembers})</CardTitle>
          <CardDescription>People who have access to this workspace</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {workspace.members.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">{member.user.name}</p>
                  <p className="text-sm text-gray-500">{member.user.email}</p>
                </div>
                <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                  {member.memberRole}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
