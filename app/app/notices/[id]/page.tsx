import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect, notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  AlertCircle,
  Sparkles,
  AlertTriangle,
  MessageSquare,
  ArrowLeft,
  Calendar,
  Building2,
} from "lucide-react";
import { formatDate } from "@/lib/utils";

export default async function NoticeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session) redirect("/auth/login");

  const userId = (session.user as { id?: string }).id;
  const { id } = await params;

  const workspace = await prisma.workspace.findFirst({
    where: {
      OR: [
        { ownerRelation: { userId } },
        { members: { some: { userId } } },
      ],
    },
  });

  if (!workspace) redirect("/app/onboarding");

  const notice = await prisma.notice.findFirst({
    where: { id, workspaceId: workspace.id },
    include: { entity: true },
  });

  if (!notice) notFound();

  const riskColor =
    notice.aiRiskLevel === "HIGH"
      ? "bg-red-100 text-red-800 border-red-200"
      : notice.aiRiskLevel === "MEDIUM"
        ? "bg-amber-100 text-amber-800 border-amber-200"
        : "bg-green-100 text-green-800 border-green-200";

  let actionPlan: string[] = [];
  try {
    const parsed = JSON.parse(notice.aiActionPlan || "[]");
    actionPlan = Array.isArray(parsed) ? parsed : [];
  } catch {
    actionPlan = notice.aiSummary
      ? ["Review the notice summary below", "Gather supporting documents", "Draft reply using AI Copilot", "Submit before due date"]
      : [];
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-4">
        <Link href="/app/notices">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <AlertCircle className="h-8 w-8" />
            {notice.title}
          </h1>
          <p className="text-gray-600 text-sm flex items-center gap-2 mt-1">
            <Building2 className="h-4 w-4" />
            {notice.authorityDemo}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${riskColor}`}
        >
          {notice.aiRiskLevel ?? "—"} risk
        </span>
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700">
          {notice.status}
        </span>
        {notice.entity && (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-50 text-blue-700">
            {notice.entity.name}
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar className="h-4 w-4" />
          Received: {formatDate(notice.receivedDate)}
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar className="h-4 w-4" />
          Response due: {formatDate(notice.responseDueDateDemo)}
        </div>
      </div>

      {/* AI summary */}
      {notice.aiSummary && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-blue-600" />
              AI summary
            </CardTitle>
            <CardDescription>Plain-language summary so you know what the notice is about.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 whitespace-pre-wrap">{notice.aiSummary}</p>
          </CardContent>
        </Card>
      )}

      {/* What happens if you don't respond */}
      <Card className="border-amber-200 bg-amber-50/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            What happens if I don’t respond on time?
          </CardTitle>
          <CardDescription>
            Authorities expect a reply by the due date. Ignoring notices can lead to:
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-gray-700">
          <ul className="list-disc list-inside space-y-1">
            <li>Higher penalties, interest, or additional tax demands.</li>
            <li>Escalation (e.g. from notice to assessment to recovery).</li>
            <li>Legal action or prosecution in serious cases.</li>
            <li>Impact on your business reputation and compliance record.</li>
          </ul>
          <p className="pt-2 font-medium">
            Responding on time — even with a request for more time or clarification — is usually better than no response.
          </p>
        </CardContent>
      </Card>

      {/* AI action plan */}
      {actionPlan.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Suggested next steps</CardTitle>
            <CardDescription>Use these steps to respond. Need help? Ask AI Copilot.</CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
              {actionPlan.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </CardContent>
        </Card>
      )}

      {/* Draft reply with AI */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Draft your reply with AI
          </CardTitle>
          <CardDescription>
            Not sure what to write? Open AI Copilot and ask: “Draft a reply to this notice” — we’ll help in simple language.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/app/copilot">
            <Button>
              <MessageSquare className="h-4 w-4 mr-2" />
              Open AI Copilot to draft reply
            </Button>
          </Link>
        </CardContent>
      </Card>

      <Link href="/app/notices">
        <Button variant="outline">Back to Notices</Button>
      </Link>
    </div>
  );
}
