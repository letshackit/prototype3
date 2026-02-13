import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Upload, ArrowLeft, Sparkles, AlertTriangle } from "lucide-react";

export default async function UploadNoticePage() {
  const session = await auth();
  if (!session) redirect("/auth/login");

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center gap-4">
        <Link href="/app/notices">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Upload className="h-8 w-8" />
            Upload notice
          </h1>
          <p className="text-gray-600 text-sm">
            Upload a notice from tax or other authorities — we’ll summarize it and suggest next steps.
          </p>
        </div>
      </div>

      <Card className="border-blue-200 bg-blue-50/30">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-600" />
            How it works
          </CardTitle>
          <CardDescription>
            AI makes notices easy to understand, even if you’re new to compliance.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-gray-700 space-y-2">
          <p>1. Upload the notice (PDF or image).</p>
          <p>2. We’ll read it and give you a plain-language summary.</p>
          <p>3. We’ll show risk level and due date, and what happens if you don’t respond.</p>
          <p>4. Use AI Copilot to draft a reply if you need one.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Upload file</CardTitle>
          <CardDescription>
            Supported: PDF, JPG, PNG. Max 10 MB.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center text-gray-500">
            <Upload className="h-12 w-12 mx-auto mb-2 text-gray-400" />
            <p className="text-sm">Demo: Upload is not implemented. Use Documents to upload files.</p>
            <Link href="/app/documents" className="mt-4 inline-block">
              <Button variant="outline" className="mt-2">Go to Documents</Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-2">
        <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />
        <p className="text-sm text-amber-800">
          Notices from authorities often have strict due dates. Responding on time can avoid penalties and escalation.
        </p>
      </div>
    </div>
  );
}
