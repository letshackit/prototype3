import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ResourcesPage() {
  const guides = [
    { slug: "getting-started", title: "Getting Started with ComplyWise AI", description: "Learn the basics" },
    { slug: "gst-basics", title: "GST Basics for Indian Businesses", description: "Understanding GST compliance" },
    { slug: "vat-guide", title: "VAT Guide for GCC Businesses", description: "VAT compliance in UAE and KSA" },
    { slug: "payroll-compliance", title: "Payroll Compliance Guide", description: "PF, ESI, and GOSI compliance" },
    { slug: "notice-response", title: "How to Respond to Notices", description: "Best practices for notice responses" },
  ];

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

      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Resources</h1>
          <p className="text-xl text-gray-600">
            Guides and documentation to help you get the most out of ComplyWise AI
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide) => (
            <Link key={guide.slug} href={`/resources/guides/${guide.slug}`}>
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>{guide.title}</CardTitle>
                  <CardDescription>{guide.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline">Read Guide</Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
