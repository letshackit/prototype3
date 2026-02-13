"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Calendar,
  CheckSquare,
  FileText,
  Upload,
  AlertCircle,
  TrendingUp,
  Building2,
  Shield,
  Sparkles,
  Users,
  BarChart3,
  Settings,
  CreditCard,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Overview", href: "/app/overview", icon: LayoutDashboard },
  { name: "My Plan", href: "/app/plan", icon: Shield },
  { name: "Calendar", href: "/app/calendar", icon: Calendar },
  { name: "Tasks", href: "/app/tasks", icon: CheckSquare },
  { name: "AI Copilot", href: "/app/copilot", icon: Sparkles, highlight: true },
  { name: "Updates", href: "/app/updates", icon: TrendingUp },
  { name: "Filings", href: "/app/filings", icon: FileText },
  { name: "Documents", href: "/app/documents", icon: Upload },
  { name: "Notices", href: "/app/notices", icon: AlertCircle },
  { name: "Integrations", href: "/app/integrations", icon: Building2 },
  { name: "Team", href: "/app/team", icon: Users },
  { name: "Reports", href: "/app/reports", icon: BarChart3 },
  { name: "Settings", href: "/app/settings", icon: Settings },
  { name: "Billing", href: "/app/billing", icon: CreditCard },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-teal-50/30">
      {/* Disclaimer Banner */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100 border-b border-amber-200 px-4 py-2.5 text-center text-sm font-medium text-amber-900 shadow-sm"
      >
        <span className="inline-flex items-center gap-2">
          <span className="text-amber-600">⚠️</span>
          Demo guidance only. Not legal/tax advice. Always consult qualified professionals.
        </span>
      </motion.div>

      {/* Top Bar */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="glass sticky top-0 z-40 border-b"
      >
        <div className="flex h-16 items-center justify-between px-6">
          <Link
            href="/app/overview"
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-heading font-bold bg-gradient-to-r from-primary via-teal-600 to-teal-700 bg-clip-text text-transparent">
              ComplyWise AI
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-secondary/50">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center text-white text-sm font-bold">
                {session?.user?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="text-sm">
                <p className="font-medium text-foreground">
                  {session?.user?.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {(session?.user as { role?: string })?.role}
                </p>
              </div>
            </div>
            <Button
              onClick={() => signOut({ callbackUrl: "/auth/login" })}
              variant="ghost"
              size="icon"
              className="rounded-xl hover:bg-destructive/10 hover:text-destructive transition-colors"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </motion.header>

      <div className="flex">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="w-72 min-h-[calc(100vh-8.5rem)] sticky top-[4.5rem] p-4"
        >
          <nav className="space-y-1">
            {navigation.map((item, index) => {
              const isActive = pathname === item.href;
              return (
                <motion.div
                  key={item.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.05 * index }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "group flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 relative overflow-hidden",
                      isActive
                        ? "bg-gradient-to-r from-primary to-teal-600 text-white shadow-lg shadow-primary/20"
                        : item.highlight
                          ? "bg-gradient-to-r from-accent/10 to-amber-50 text-accent-foreground hover:from-accent/20 hover:to-amber-100"
                          : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 bg-gradient-to-r from-primary to-teal-600"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <item.icon
                      className={cn(
                        "h-5 w-5 relative z-10 transition-transform duration-200 group-hover:scale-110",
                        isActive && "drop-shadow-lg"
                      )}
                    />
                    <span className="relative z-10 flex-1">{item.name}</span>
                    {isActive && (
                      <ChevronRight className="h-4 w-4 relative z-10" />
                    )}
                    {item.highlight && !isActive && (
                      <span className="relative z-10 text-xs px-2 py-0.5 rounded-full bg-accent text-white font-bold">
                        AI
                      </span>
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </nav>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
