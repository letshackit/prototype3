import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Users, ArrowLeft, Sparkles } from "lucide-react";
import TeamInviteForm from "./TeamInviteForm";

export default async function TeamInvitePage() {
  const session = await auth();
  if (!session) redirect("/auth/login");

  const userId = (session.user as { id?: string }).id;
  const workspace = await prisma.workspace.findFirst({
    where: {
      OR: [
        { ownerRelation: { userId } },
        { members: { some: { userId } } },
      ],
    },
    include: {
      members: { include: { user: true } },
      ownerRelation: true,
    },
  });

  if (!workspace) redirect("/app/onboarding");

  const { getPlanLimits } = await import("@/config/plans");
  const limits = getPlanLimits(workspace.plan as "FREE" | "STARTER" | "GROWTH" | "PRO");
  const { checkTeamMemberLimit } = await import("@/services/gates");
  const limitCheck = await checkTeamMemberLimit(workspace.id);

  if (!limitCheck.allowed) {
    return (
      <div className="space-y-6 max-w-2xl">
        <div className="flex items-center gap-4">
          <Link href="/app/team">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Invite member</h1>
            <p className="text-gray-600 text-sm">Team limit reached</p>
          </div>
        </div>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600 mb-4">
              You’ve reached the limit of {limitCheck.limit} team members on your current plan.
            </p>
            <Link href="/app/billing">
              <Button>Upgrade plan</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const existingEmails = new Set(workspace.members.map((m) => m.user.email));

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center gap-4">
        <Link href="/app/team">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Users className="h-8 w-8" />
            Invite team member
          </h1>
          <p className="text-gray-600 text-sm">
            Add someone to <strong>{workspace.name}</strong> ({workspace.members.length} / {limits.maxTeamMembers})
          </p>
        </div>
      </div>

      {/* AI tip: why roles matter for compliance */}
      <Card className="border-blue-200 bg-blue-50/30">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-600" />
            Why roles matter
          </CardTitle>
          <CardDescription>
            Giving the right access keeps compliance simple and secure.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-gray-700 space-y-2">
          <p>
            <strong>Viewer</strong> — Can see tasks and reports; good for advisors who don’t need to edit.
          </p>
          <p>
            <strong>HR / Accountant</strong> — Can manage tasks and filings for their area; limit who can submit to authorities.
          </p>
          <p>
            <strong>Owner</strong> — Full access; only give to people you fully trust with tax and compliance.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Send invite</CardTitle>
          <CardDescription>
            We’ll send an email with a link to join this workspace. They’ll need a ComplyWise account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <TeamInviteForm
            workspaceId={workspace.id}
            existingEmails={Array.from(existingEmails)}
            maxMembers={limits.maxTeamMembers}
            currentCount={workspace.members.length}
          />
        </CardContent>
      </Card>
    </div>
  );
}
