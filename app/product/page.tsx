import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Calendar, FileText, Shield, TrendingUp } from "lucide-react";

export default function ProductPage() {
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
          <h1 className="text-4xl font-bold mb-4">AI-Powered Compliance Management</h1>
          <p className="text-xl text-gray-600">
            Simplify compliance for businesses in India and GCC
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader>
              <Sparkles className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>AI Copilot</CardTitle>
              <CardDescription>Get intelligent answers to compliance questions</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Ask questions about GST, VAT, labor laws, and more. Get AI-powered guidance with citations from our compliance catalog.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Calendar className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>Smart Calendar</CardTitle>
              <CardDescription>Never miss a deadline</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Automated calendar with upcoming deadlines, overdue alerts, and event management for all your compliance requirements.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <FileText className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>Document Management</CardTitle>
              <CardDescription>Organize and analyze documents</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Upload, store, and analyze compliance documents. AI-powered summarization and extraction.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>Compliance Plan</CardTitle>
              <CardDescription>Personalized compliance roadmap</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                AI-generated compliance plan based on your business profile. See what applies and why.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <TrendingUp className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>Regulatory Updates</CardTitle>
              <CardDescription>Stay informed</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Get notified about regulatory changes that affect your business with AI-powered impact analysis.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Link href="/auth/register">
            <Button size="lg">Get Started Free</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
