"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckSquare, TrendingUp, Sparkles, AlertTriangle, Bell, Calendar, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";

type Task = {
  id: string;
  title: string;
  dueDate: string | null;
  priority: string;
};

type Update = {
  id: string;
  title: string;
  summary: string;
};

type Props = {
  userName: string;
  healthScore: number;
  totalOverdue: number;
  totalOpen: number;
  upcomingTasksCount: number;
  openNoticesCount: number;
  recentUpdatesCount: number;
  upcomingTasks: Task[];
  recentUpdates: Update[];
};

export default function OverviewClient({
  userName,
  healthScore,
  totalOverdue,
  totalOpen,
  upcomingTasksCount,
  openNoticesCount,
  recentUpdatesCount,
  upcomingTasks,
  recentUpdates,
}: Props) {
  const getHealthColor = () => {
    if (healthScore >= 80) return "from-success to-emerald-600";
    if (healthScore >= 50) return "from-warning to-amber-600";
    return "from-destructive to-red-600";
  };

  const stats = [
    {
      label: "Upcoming Tasks",
      value: upcomingTasksCount,
      subtext: "Next 7 days",
      icon: Calendar,
      color: "from-blue-500 to-blue-600",
    },
    {
      label: "Overdue Items",
      value: totalOverdue,
      subtext: "Requires attention",
      icon: AlertTriangle,
      color: "from-destructive to-red-600",
      highlight: totalOverdue > 0,
    },
    {
      label: "Open Notices",
      value: openNoticesCount,
      subtext: "Pending response",
      icon: Bell,
      color: "from-amber-500 to-amber-600",
      highlight: openNoticesCount > 0,
    },
    {
      label: "Recent Updates",
      value: recentUpdatesCount,
      subtext: "Affecting you",
      icon: TrendingUp,
      color: "from-primary to-teal-600",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-4xl font-heading font-bold text-gradient mb-2">
          Dashboard Overview
        </h1>
        <p className="text-lg text-muted-foreground">Welcome back, {userName} 👋</p>
      </motion.div>

      {/* Compliance Health Score */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <Card className="card-elevated border-2 overflow-hidden relative">
          <div className={`absolute inset-0 bg-gradient-to-br ${getHealthColor()} opacity-5`} />
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Sparkles className="h-5 w-5 text-primary" />
              Compliance Health Score
            </CardTitle>
            <CardDescription>Your overall compliance status at a glance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
                className="relative"
              >
                <div className={`text-7xl font-heading font-bold bg-gradient-to-br ${getHealthColor()} bg-clip-text text-transparent`}>
                  {healthScore}
                </div>
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-teal-600/20 blur-2xl -z-10" />
              </motion.div>
              <div className="flex-1 space-y-3">
                <div className="relative w-full bg-secondary rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${healthScore}%` }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className={`h-full bg-gradient-to-r ${getHealthColor()} rounded-full shadow-lg`}
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  {totalOverdue > 0 && (
                    <span className="text-destructive font-medium">{totalOverdue} overdue items</span>
                  )}
                  {totalOverdue > 0 && totalOpen > 0 && " • "}
                  {totalOpen > 0 && (
                    <span className="text-warning font-medium">{totalOpen} open notices</span>
                  )}
                  {totalOverdue === 0 && totalOpen === 0 && (
                    <span className="text-success font-medium">✨ All good! No urgent items.</span>
                  )}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 + i * 0.1 }}
          >
            <Card className={`card-elevated group hover:shadow-2xl transition-all duration-300 ${stat.highlight ? 'border-2 border-destructive/20 animate-pulse' : ''}`}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.3 + i * 0.1, type: "spring" }}
                      className="text-3xl font-heading font-bold mt-2"
                    >
                      {stat.value}
                    </motion.div>
                    <p className="text-xs text-muted-foreground mt-1">{stat.subtext}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className="h-5 w-5 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Next 7 Days Tasks */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      >
        <Card className="card-elevated">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl">Next 7 Days</CardTitle>
                <CardDescription>Upcoming tasks and deadlines</CardDescription>
              </div>
              <Link href="/app/tasks">
                <Button variant="outline" className="rounded-xl">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {upcomingTasks.length > 0 ? (
              <ul className="space-y-2">
                {upcomingTasks.map((task, i) => (
                  <motion.li
                    key={task.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.6 + i * 0.05 }}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-secondary/50 transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <CheckSquare className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{task.title}</p>
                        <p className="text-sm text-muted-foreground">
                          Due {task.dueDate ? formatDate(task.dueDate) : "No due date"}
                        </p>
                      </div>
                    </div>
                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                      task.priority === "HIGH" ? "bg-destructive/10 text-destructive" :
                      task.priority === "MEDIUM" ? "bg-warning/10 text-warning" :
                      "bg-secondary text-foreground"
                    }`}>
                      {task.priority}
                    </span>
                  </motion.li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-8">
                <CheckSquare className="h-12 w-12 mx-auto text-muted-foreground/30 mb-3" />
                <p className="text-muted-foreground">No upcoming tasks in the next 7 days</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Updates */}
      {recentUpdates.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          <Card className="card-elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl">Recent Regulatory Updates</CardTitle>
                  <CardDescription>Updates affecting your business</CardDescription>
                </div>
                <Link href="/app/updates">
                  <Button variant="outline" className="rounded-xl">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {recentUpdates.map((impact, i) => (
                  <motion.li
                    key={impact.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.7 + i * 0.05 }}
                    className="p-4 border border-border rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-all duration-200"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <p className="font-medium mb-1">{impact.title}</p>
                        <p className="text-sm text-muted-foreground line-clamp-2">{impact.summary}</p>
                      </div>
                      <span className="text-xs font-medium bg-success/10 text-success px-3 py-1 rounded-full whitespace-nowrap">
                        Affects You
                      </span>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.7 }}
      >
        <Card className="card-elevated bg-gradient-to-br from-primary/5 to-teal-50/50 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <Link href="/app/copilot">
                <Button className="w-full h-full py-4 rounded-xl shadow-lg hover:shadow-xl transition-all group" size="lg">
                  <Sparkles className="h-5 w-5 mr-2 group-hover:rotate-12 transition-transform" />
                  Ask AI what I should do next
                </Button>
              </Link>
              {upcomingTasks.length > 0 && (
                <Link href={`/app/tasks`}>
                  <Button variant="outline" className="w-full h-full py-4 rounded-xl hover:bg-primary hover:text-white transition-all group" size="lg">
                    <CheckSquare className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                    Start next task
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
