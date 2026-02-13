import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function UseCasesPage() {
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
          <h1 className="text-4xl font-bold mb-4">Use Cases</h1>
          <p className="text-xl text-gray-600">
            How businesses use ComplyWise AI
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Small Businesses</CardTitle>
              <CardDescription>Startup and small business compliance</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>• Track GST/VAT filing deadlines</li>
                <li>• Manage payroll compliance (PF/ESI/GOSI)</li>
                <li>• Get AI guidance on compliance requirements</li>
                <li>• Organize compliance documents</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Growing Companies</CardTitle>
              <CardDescription>Scale compliance as you grow</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>• Manage multiple entities and countries</li>
                <li>• Team collaboration on compliance tasks</li>
                <li>• Advanced reporting and analytics</li>
                <li>• Integration with accounting systems</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Accountants & Consultants</CardTitle>
              <CardDescription>Manage client compliance</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>• Multiple client workspaces</li>
                <li>• Notice analysis and response drafting</li>
                <li>• Filing pack generation</li>
                <li>• Compliance health monitoring</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Enterprises</CardTitle>
              <CardDescription>Enterprise-grade compliance management</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>• Unlimited entities and countries</li>
                <li>• Advanced team management</li>
                <li>• Custom integrations</li>
                <li>• Dedicated support</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
