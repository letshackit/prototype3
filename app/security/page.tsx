import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Lock, Eye, Server } from "lucide-react";

export default function SecurityPage() {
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
          <h1 className="text-4xl font-bold mb-4">Security & Privacy</h1>
          <p className="text-xl text-gray-600">
            How we protect your data
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card>
            <CardHeader>
              <Lock className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>Data Encryption</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                All data is encrypted in transit and at rest using industry-standard encryption protocols.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>Access Control</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Role-based access control ensures team members only see what they need to.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Eye className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>Privacy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                We never share your data with third parties. Your compliance data stays private.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Server className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>Infrastructure</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Secure cloud infrastructure with regular backups and monitoring.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-yellow-50 border-yellow-200">
          <CardHeader>
            <CardTitle>Demo Disclaimer</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-700">
              <strong>Important:</strong> This is a prototype/demo application. 
              Security measures described here are for demonstration purposes. 
              In a production system, additional security measures would be implemented.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
