import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-blue-600">ComplyWise AI</Link>
          <Link href="/auth/login">
            <Button variant="outline">Login</Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-16 max-w-3xl">
        <Link href="/resources" className="text-blue-600 hover:underline mb-4 inline-block">
          ← Back to Resources
        </Link>
        <h1 className="text-4xl font-bold mb-4">Guide: {slug}</h1>
        <div className="prose max-w-none">
          <p className="text-gray-600">
            This is a demo guide page. In a production system, this would contain detailed content
            about the topic, formatted as markdown or rich text.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            <strong>Note:</strong> Demo content only. Not legal/tax advice.
          </p>
        </div>
      </div>
    </div>
  );
}
