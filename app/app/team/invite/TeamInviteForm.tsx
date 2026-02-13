"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import Link from "next/link";

export default function TeamInviteForm({
  workspaceId,
  existingEmails,
  maxMembers,
  currentCount,
}: {
  workspaceId: string;
  existingEmails: string[];
  maxMembers: number;
  currentCount: number;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [memberRole, setMemberRole] = useState<"VIEWER" | "HR" | "ACCOUNTANT" | "OWNER">("VIEWER");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!trimmed) {
      toast({ title: "Enter an email", variant: "destructive" });
      return;
    }
    if (existingEmails.includes(trimmed)) {
      toast({ title: "This person is already in your team", variant: "destructive" });
      return;
    }
    if (currentCount >= maxMembers) {
      toast({ title: "Team limit reached", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/team/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, memberRole }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast({
          title: "Error",
          description: data.error || "Failed to send invite",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }
      toast({ title: "Success", description: data.message });
      setEmail("");
      router.push("/app/team");
      router.refresh();
    } catch (err: unknown) {
      toast({
        title: "Error",
        description: err instanceof Error ? err.message : "Failed to send invite",
        variant: "destructive",
      });
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="email">Email address</Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="colleague@company.com"
          className="mt-1"
        />
      </div>
      <div>
        <Label htmlFor="role">Role</Label>
        <select
          id="role"
          value={memberRole}
          onChange={(e) => setMemberRole(e.target.value as "VIEWER" | "HR" | "ACCOUNTANT" | "OWNER")}
          className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        >
          <option value="VIEWER">Viewer</option>
          <option value="HR">HR</option>
          <option value="ACCOUNTANT">Accountant</option>
          <option value="OWNER">Owner</option>
        </select>
      </div>
      <div className="flex gap-2 pt-2">
        <Button type="submit" disabled={loading}>
          {loading ? "Sending…" : "Send invite"}
        </Button>
        <Link href="/app/team">
          <Button type="button" variant="outline">Cancel</Button>
        </Link>
      </div>
    </form>
  );
}
