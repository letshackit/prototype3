import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-600">ComplyWise AI</div>
          <nav className="flex gap-6">
            <Link href="/product" className="text-gray-700 hover:text-blue-600">Product</Link>
            <Link href="/use-cases" className="text-gray-700 hover:text-blue-600">Use Cases</Link>
            <Link href="/pricing" className="text-gray-700 hover:text-blue-600">Pricing</Link>
            <Link href="/resources" className="text-gray-700 hover:text-blue-600">Resources</Link>
            <Link href="/auth/login" className="text-gray-700 hover:text-blue-600">Login</Link>
            <Link href="/auth/register">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          AI-Powered Compliance Copilot
          <br />
          <span className="text-blue-600">for India & GCC</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Stay compliant with automated reminders, AI-powered analysis, and intelligent document management.
          Built for businesses in India, UAE, and Saudi Arabia.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/auth/register">
            <Button size="lg">Start Free Trial</Button>
          </Link>
          <Link href="/product">
            <Button size="lg" variant="outline">Learn More</Button>
          </Link>
        </div>
        <p className="text-sm text-gray-500 mt-4">Demo guidance only. Not legal/tax advice.</p>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose ComplyWise AI?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>AI-Powered Insights</CardTitle>
              <CardDescription>
                Get intelligent analysis of notices, documents, and compliance requirements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Our AI copilot helps you understand complex compliance requirements and suggests actions.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Automated Reminders</CardTitle>
              <CardDescription>
                Never miss a deadline with smart calendar and task management
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Get notified about upcoming deadlines, overdue items, and important compliance dates.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Multi-Entity Support</CardTitle>
              <CardDescription>
                Manage compliance for multiple business entities in one workspace
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Track compliance across different entities, countries, and business types.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Simplify Compliance?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join businesses across India and GCC who trust ComplyWise AI
          </p>
          <Link href="/auth/register">
            <Button size="lg" variant="secondary">Get Started Free</Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/product" className="hover:text-blue-600">Features</Link></li>
                <li><Link href="/pricing" className="hover:text-blue-600">Pricing</Link></li>
                <li><Link href="/use-cases" className="hover:text-blue-600">Use Cases</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/resources" className="hover:text-blue-600">Guides</Link></li>
                <li><Link href="/security" className="hover:text-blue-600">Security</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/contact" className="hover:text-blue-600">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Legal</h3>
              <p className="text-xs text-gray-500">
                Demo guidance only. Not legal/tax advice. Always consult qualified professionals.
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-gray-500">
            © 2024 ComplyWise AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
