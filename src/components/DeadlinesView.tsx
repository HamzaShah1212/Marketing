"use client";

import { AlertTriangle, Calendar, Clock } from "lucide-react";
import type { TaskDTO } from "@/lib/types";
import { StatusBadge } from "./badges";

interface DeadlinesViewProps {
  tasks: TaskDTO[];
  onOpenTask: (taskId: number) => void;
}

export default function DeadlinesView({
  tasks,
  onOpenTask,
}: DeadlinesViewProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tasksWithDeadline = tasks
    .filter((t) => Boolean(t.deadline))
    .map((t) => {
      const due = new Date(`${t.deadline}T00:00:00`);
      const diffDays = Math.round(
        (today.getTime() - due.getTime()) / (1000 * 60 * 60 * 24)
      );
      return { ...t, diffDays };
    });

  const overdueTasks = tasksWithDeadline
    .filter(
      (t) =>
        t.diffDays > 0 && t.status !== "Approved" && t.status !== "Completed"
    )
    .sort((a, b) => b.diffDays - a.diffDays);

  const upcomingTasks = tasksWithDeadline
    .filter(
      (t) =>
        t.diffDays <= 0 && t.status !== "Approved" && t.status !== "Completed"
    )
    .sort((a, b) => b.diffDays - a.diffDays);

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-slate-200 px-5 py-4 flex items-center gap-2.5">
        <Calendar className="w-5 h-5 text-[#0263b7]" />
        <h2 className="text-lg font-bold text-slate-900">Task Deadlines</h2>
      </div>

      {/* Overdue Tasks Section (matching screenshot 1) */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="bg-rose-50 border-b border-rose-200 px-5 py-3 flex items-center gap-2 text-rose-700 font-bold text-sm">
          <AlertTriangle className="w-4 h-4" />
          Overdue Tasks ({overdueTasks.length})
        </div>

        {overdueTasks.length === 0 ? (
          <p className="p-6 text-center text-xs text-slate-500">
            No overdue tasks right now.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 p-4 space-y-2.5">
            {overdueTasks.map((t) => (
              <div
                key={t.id}
                onClick={() => onOpenTask(t.id)}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-[#0263b7] hover:bg-slate-50/70 transition cursor-pointer"
              >
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-900">
                    {t.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>Project: {t.project_name || "General"}</span>
                    <span>|</span>
                    <span>Assigned to: {t.assignee_name || "Unassigned"}</span>
                    <span>|</span>
                    <span>Status:</span>
                    <StatusBadge status={t.status} />
                  </div>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold shrink-0">
                  {t.diffDays} {t.diffDays === 1 ? "day" : "days"} overdue
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upcoming Deadlines Section */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="bg-blue-50 border-b border-blue-200 px-5 py-3 flex items-center gap-2 text-[#0263b7] font-bold text-sm">
          <Clock className="w-4 h-4" />
          Upcoming Deadlines ({upcomingTasks.length})
        </div>

        {upcomingTasks.length === 0 ? (
          <p className="p-6 text-center text-xs text-slate-500">
            No upcoming deadlines scheduled.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 p-4 space-y-2.5">
            {upcomingTasks.map((t) => {
              const daysLeft = Math.abs(t.diffDays);
              return (
                <div
                  key={t.id}
                  onClick={() => onOpenTask(t.id)}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-[#0263b7] hover:bg-slate-50/70 transition cursor-pointer"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-900">
                      {t.title}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span>Project: {t.project_name || "General"}</span>
                      <span>|</span>
                      <span>
                        Assigned to: {t.assignee_name || "Unassigned"}
                      </span>
                      <span>|</span>
                      <span>Status:</span>
                      <StatusBadge status={t.status} />
                    </div>
                  </div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-[#0263b7] text-xs font-bold shrink-0">
                    {daysLeft === 0
                      ? "Due today"
                      : `${daysLeft} ${daysLeft === 1 ? "day" : "days"} left`}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
