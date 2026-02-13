import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect, notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  FileText,
  Sparkles,
  AlertTriangle,
  PiggyBank,
  ArrowLeft,
  Download,
  CheckCircle2,
} from "lucide-react";

const FILING_CONFIG: Record<
  string,
  {
    name: string;
    country: string;
    whatItIs: string;
    ifYouDontFile: string[];
    whatYouSave: string[];
    typicalDue: string;
    demoPackNote: string;
  }
> = {
  "gst-return": {
    name: "GST Return Pack",
    country: "India",
    whatItIs:
      "Monthly or quarterly summary of sales, purchases, and tax you owe. Filing on time keeps you compliant with GST law.",
    ifYouDontFile: [
      "Late fee: ₹50/day (nil return) or ₹200/day (with tax), capped at specified limits.",
      "Interest: 18% per annum on tax paid late.",
      "Penalties and possible prosecution for repeated non-filing.",
      "Input tax credit (ITC) can be blocked or delayed, hurting cash flow.",
    ],
    whatYouSave: [
      "Avoid late fees and interest — often thousands of rupees per return.",
      "Keep ITC flowing so you don’t pay tax from your own pocket.",
      "Stay audit-ready and avoid notices from the tax department.",
    ],
    typicalDue: "20th of next month (GSTR-3B); other returns vary.",
    demoPackNote: "GSTR-3B summary, GSTR-1 reconciliation, and payment worksheet.",
  },
  "vat-return": {
    name: "VAT Return Pack",
    country: "UAE",
    whatItIs:
      "VAT return summarizing output tax, input tax, and net VAT due. Required for businesses registered for VAT in the UAE.",
    ifYouDontFile: [
      "Late filing penalty: AED 1,000 for first offence, AED 2,000 for repeat within 24 months.",
      "Late payment penalty: 2% of unpaid tax on day 1, then 4% monthly (capped).",
      "Risk of audit and additional penalties for errors or non-compliance.",
    ],
    whatYouSave: [
      "Avoid AED 1,000+ in late fees per return.",
      "No interest or escalation from the Federal Tax Authority.",
      "Smooth refund process when you have excess input VAT.",
    ],
    typicalDue: "28th day after the end of the tax period (monthly or quarterly).",
    demoPackNote: "VAT return summary, sales/purchase summary, and payment checklist.",
  },
  "payroll-compliance": {
    name: "Payroll Compliance Pack",
    country: "All regions",
    whatItIs:
      "Checklist and documents for payroll taxes, PF/ESI (India), gratuity, and local labour law filings so you pay people correctly and file on time.",
    ifYouDontFile: [
      "Late PF/ESI: interest, penalties, and in some cases prosecution.",
      "Wrong or late payroll tax: employee disputes, tax notices, and reputational risk.",
      "Missing labour filings: fines and legal exposure depending on jurisdiction.",
    ],
    whatYouSave: [
      "Avoid penalties and interest on statutory deductions.",
      "Keep employee trust and avoid disputes.",
      "One place to see what’s due and when — no last-minute rush.",
    ],
    typicalDue: "Varies by country (e.g. PF: 15th; ESI: 15th; payroll tax as per local rules).",
    demoPackNote: "Payroll checklist, PF/ESI summary, and statutory due dates.",
  },
};

export default async function FilingSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const session = await auth();
  if (!session) redirect("/auth/login");

  const { slug } = await params;
  const config = FILING_CONFIG[slug];
  if (!config) notFound();

  const userId = (session.user as { id?: string }).id;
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

  const entityForCountry =
    config.country === "All regions"
      ? entities[0]
      : entities.find((e) => e.country === config.country) ?? entities[0];

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-4">
        <Link href="/app/filings">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <FileText className="h-8 w-8" />
            {config.name}
          </h1>
          <p className="text-gray-600 text-sm">{config.country}</p>
        </div>
      </div>

      {/* What it is — simple explanation */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-600" />
            What is this?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700">{config.whatItIs}</p>
          <p className="text-sm text-gray-500 mt-2">Typical due: {config.typicalDue}</p>
        </CardContent>
      </Card>

      {/* What happens if you don't file / don't comply */}
      <Card className="border-amber-200 bg-amber-50/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            What happens if I don’t file or pay on time?
          </CardTitle>
          <CardDescription>
            Real consequences so you know why staying on time matters.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-gray-700 list-disc list-inside">
            {config.ifYouDontFile.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* What you save by complying */}
      <Card className="border-green-200 bg-green-50/30">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <PiggyBank className="h-4 w-4 text-green-600" />
            What I save by filing on time
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-gray-700">
            {config.whatYouSave.map((item, i) => (
              <li key={i} className="flex gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Generate pack (demo) */}
      <Card>
        <CardHeader>
          <CardTitle>Generate your filing pack</CardTitle>
          <CardDescription>
            We’ll prepare a pack based on your entity and due dates. Use AI Copilot for questions.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {entityForCountry && (
            <p className="text-sm text-gray-600">
              Entity: <strong>{entityForCountry.name}</strong>
            </p>
          )}
          <div className="flex gap-2">
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Generate pack (demo)
            </Button>
            <Link href="/app/copilot">
              <Button variant="outline">Ask AI Copilot</Button>
            </Link>
          </div>
          <p className="text-xs text-gray-500">{config.demoPackNote}</p>
        </CardContent>
      </Card>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-sm text-yellow-800">
          <strong>Demo only.</strong> This pack is for guidance. Do not use for actual filing without
          consulting a qualified professional.
        </p>
      </div>
    </div>
  );
}
