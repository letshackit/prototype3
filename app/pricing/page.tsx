import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

export default function PricingPage() {
  const plans = [
    {
      name: "FREE",
      price: "$0",
      description: "Perfect for trying out ComplyWise AI",
      features: [
        "1 Business Entity",
        "1 Country",
        "1 Team Member",
        "10 AI Messages/month",
        "1 Notice Analysis/month",
        "100MB Storage",
        "No Integrations",
        "No Filing Workspace",
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "STARTER",
      price: "$49",
      description: "For small businesses getting started",
      features: [
        "1 Business Entity",
        "1 Country",
        "2 Team Members",
        "200 AI Messages/month",
        "5 Notice Analyses/month",
        "2GB Storage",
        "Limited Integrations",
        "Basic Filing Workspace",
      ],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "GROWTH",
      price: "$149",
      description: "For growing businesses",
      features: [
        "3 Business Entities",
        "2 Countries",
        "5 Team Members",
        "1,000 AI Messages/month",
        "20 Notice Analyses/month",
        "10GB Storage",
        "All Integrations",
        "Full Filing Workspace",
      ],
      cta: "Start Free Trial",
      popular: false,
    },
    {
      name: "PRO",
      price: "$499",
      description: "For enterprises",
      features: [
        "Unlimited Entities",
        "Unlimited Countries",
        "20 Team Members",
        "Unlimited AI Messages",
        "Unlimited Notice Analyses",
        "100GB Storage",
        "All Integrations",
        "Full Filing Workspace",
      ],
      cta: "Contact Sales",
      popular: false,
    },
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
          <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-xl text-gray-600">
            Choose the plan that fits your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={plan.popular ? "border-blue-500 border-2" : ""}
            >
              {plan.popular && (
                <div className="bg-blue-500 text-white text-center py-1 text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <div className="text-3xl font-bold mt-2">{plan.price}<span className="text-lg font-normal text-gray-500">/month</span></div>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/auth/register" className="block">
                  <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                    {plan.cta}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            All plans include: Compliance calendar, task management, document storage, AI copilot chat
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Demo guidance only. Not legal/tax advice.
          </p>
        </div>
      </div>
    </div>
  );
}
