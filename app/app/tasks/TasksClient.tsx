"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus, CheckSquare, Clock, AlertTriangle } from "lucide-react";
import { formatDate } from "@/lib/utils";

type Task = {
  id: string;
  title: string;
  dueDate: string | null;
  priority: string;
  entity: { name: string } | null;
};

type TasksByStatus = {
  TODO: Task[];
  IN_PROGRESS: Task[];
  REVIEW: Task[];
  DONE: Task[];
};

const STATUS_CONFIG = {
  TODO: {
    title: "To Do",
    color: "from-gray-500 to-gray-600",
    icon: Clock,
  },
  IN_PROGRESS: {
    title: "In Progress",
    color: "from-blue-500 to-blue-600",
    icon: CheckSquare,
  },
  REVIEW: {
    title: "Review",
    color: "from-amber-500 to-amber-600",
    icon: AlertTriangle,
  },
  DONE: {
    title: "Done",
    color: "from-success to-emerald-600",
    icon: CheckSquare,
  },
};

export default function TasksClient({ tasksByStatus }: { tasksByStatus: TasksByStatus }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-4xl font-heading font-bold text-gradient mb-2">
            Tasks
          </h1>
          <p className="text-lg text-muted-foreground">
            Manage your compliance tasks across all statuses
          </p>
        </div>
        <Link href="/app/tasks/new">
          <Button size="lg" className="rounded-xl shadow-lg hover:shadow-xl transition-all group">
            <Plus className="h-5 w-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
            New Task
          </Button>
        </Link>
      </motion.div>

      {/* Kanban Board */}
      <div className="grid lg:grid-cols-4 gap-6">
        {(Object.keys(STATUS_CONFIG) as Array<keyof typeof STATUS_CONFIG>).map((status, colIndex) => {
          const config = STATUS_CONFIG[status];
          const tasks = tasksByStatus[status];
          const Icon = config.icon;

          return (
            <motion.div
              key={status}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + colIndex * 0.1 }}
            >
              <Card className="card-elevated h-full flex flex-col">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${config.color} shadow-lg`}>
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                    <span>{config.title}</span>
                    <span className="ml-auto text-sm font-normal text-muted-foreground">
                      ({tasks.length})
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 space-y-3">
                  {tasks.length > 0 ? (
                    tasks.slice(0, 8).map((task, taskIndex) => (
                      <motion.div
                        key={task.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.2 + taskIndex * 0.05 }}
                      >
                        <Link
                          href={`/app/tasks/${task.id}`}
                          className="block p-4 border border-border rounded-xl hover:border-primary/50 hover:shadow-md hover:scale-[1.02] transition-all duration-200 bg-card"
                        >
                          <p className="font-medium text-sm mb-2 line-clamp-2">
                            {task.title}
                          </p>
                          {task.entity && (
                            <p className="text-xs text-muted-foreground mb-2">
                              {task.entity.name}
                            </p>
                          )}
                          {task.dueDate && (
                            <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Due {formatDate(task.dueDate)}
                            </p>
                          )}
                          <span
                            className={`inline-block text-xs font-medium px-2 py-1 rounded-full ${
                              task.priority === "HIGH"
                                ? "bg-destructive/10 text-destructive"
                                : task.priority === "MEDIUM"
                                  ? "bg-warning/10 text-warning"
                                  : "bg-secondary text-foreground"
                            }`}
                          >
                            {task.priority}
                          </span>
                        </Link>
                      </motion.div>
                    ))
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                      <CheckSquare className="h-12 w-12 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">No tasks</p>
                    </div>
                  )}
                  {tasks.length > 8 && (
                    <p className="text-xs text-center text-muted-foreground pt-2">
                      +{tasks.length - 8} more
                    </p>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
