"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";

export default function OnboardingPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    country: "",
    region: "",
    entityType: "",
    industry: "",
    revenueBand: "",
    employeeCount: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Onboarding failed");
      }

      toast({
        title: "Success",
        description: "Your compliance plan is ready!",
      });

      router.push("/app/overview");
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Welcome to ComplyWise AI</h1>
        <p className="text-gray-600 mt-1">Let's set up your business profile</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Step {step} of 2</CardTitle>
          <CardDescription>Business Information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {step === 1 && (
            <>
              <div>
                <Label htmlFor="name">Business Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Company Name"
                />
              </div>
              <div>
                <Label htmlFor="country">Country</Label>
                <select
                  id="country"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="">Select country</option>
                  <option value="INDIA">India</option>
                  <option value="UAE">UAE</option>
                  <option value="KSA">Saudi Arabia</option>
                </select>
              </div>
              <div>
                <Label htmlFor="region">Region/State</Label>
                <Input
                  id="region"
                  value={formData.region}
                  onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                  placeholder="Maharashtra, Dubai, etc."
                />
              </div>
              <div>
                <Label htmlFor="entityType">Entity Type</Label>
                <select
                  id="entityType"
                  value={formData.entityType}
                  onChange={(e) => setFormData({ ...formData, entityType: e.target.value })}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="">Select entity type</option>
                  <option value="PVT_LTD">Private Limited</option>
                  <option value="LLP">LLP</option>
                  <option value="SOLE_PROP">Sole Proprietorship</option>
                  <option value="LLC">LLC</option>
                  <option value="PARTNERSHIP">Partnership</option>
                </select>
              </div>
              <Button onClick={() => setStep(2)} className="w-full" disabled={!formData.name || !formData.country}>
                Next
              </Button>
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <Label htmlFor="industry">Industry</Label>
                <Input
                  id="industry"
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  placeholder="E-commerce, Retail, etc."
                />
              </div>
              <div>
                <Label htmlFor="revenueBand">Revenue Band</Label>
                <Input
                  id="revenueBand"
                  value={formData.revenueBand}
                  onChange={(e) => setFormData({ ...formData, revenueBand: e.target.value })}
                  placeholder="₹3Cr–₹5Cr or AED 5M–AED 8M"
                />
              </div>
              <div>
                <Label htmlFor="employeeCount">Number of Employees</Label>
                <Input
                  id="employeeCount"
                  type="number"
                  value={formData.employeeCount}
                  onChange={(e) => setFormData({ ...formData, employeeCount: e.target.value })}
                  placeholder="12"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                  Back
                </Button>
                <Button onClick={handleSubmit} className="flex-1" disabled={loading}>
                  {loading ? "Creating..." : "Complete Setup"}
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
