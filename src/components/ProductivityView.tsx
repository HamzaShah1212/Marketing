"use client";

import { AlertTriangle, CheckCircle2, Clock3, ListChecks } from "lucide-react";
import type { TaskDTO, UserDTO } from "@/lib/types";

interface ProductivityViewProps {
  users: UserDTO[];
  tasks: TaskDTO[];
}

function isComplete(task: TaskDTO) {
  return task.status === "Completed" || task.status === "Approved";
}

function dateOnly(value: string | null) {
  return value ? value.slice(0, 10) : null;
}

export default function ProductivityView({
  users,
  tasks,
}: ProductivityViewProps) {
  const today = new Date().toISOString().slice(0, 10);
  const employees = users
    .filter((user) => user.role === "Employee")
    .map((user) => {
      const assigned = tasks.filter((task) => task.assigned_to === user.id);
      const completed = assigned.filter(isComplete);
      const trackedCompletions = completed.filter(
        (task) => task.deadline && task.completed_at
      );
      const onTime = trackedCompletions.filter((task) => {
        const completedDate = dateOnly(task.completed_at);
        const deadlineDate = dateOnly(task.deadline);
        return completedDate && deadlineDate && completedDate <= deadlineDate;
      }).length;

      return {
        user,
        assigned: assigned.length,
        completed: completed.length,
        trackedCompletions: trackedCompletions.length,
        onTime,
        onTimeRate: trackedCompletions.length
          ? Math.round((onTime / trackedCompletions.length) * 100)
          : null,
        pending: assigned.filter(
          (task) =>
            task.status === "Pending" ||
            task.status === "In Progress" ||
            task.status === "Paused"
        ).length,
        overdue: assigned.filter(
          (task) =>
            task.deadline &&
            task.deadline < today &&
            !isComplete(task)
        ).length,
      };
    })
    .sort(
      (a, b) =>
        b.completed - a.completed ||
        (b.onTimeRate ?? -1) - (a.onTimeRate ?? -1) ||
        a.user.name.localeCompare(b.user.name)
    );

  const assignedTotal = employees.reduce((sum, item) => sum + item.assigned, 0);
  const completedTotal = employees.reduce((sum, item) => sum + item.completed, 0);
  const overdueTotal = employees.reduce((sum, item) => sum + item.overdue, 0);
  const trackedTotal = employees.reduce(
    (sum, item) => sum + item.trackedCompletions,
    0
  );
  const onTimeTotal = employees.reduce((sum, item) => sum + item.onTime, 0);
  const overallOnTimeRate = trackedTotal
    ? Math.round((onTimeTotal / trackedTotal) * 100)
    : null;

  const summaryCards = [
    {
      label: "Assigned Tasks",
      value: assignedTotal,
      icon: <ListChecks className="h-5 w-5 text-sky-600" />,
      color: "border-l-sky-500",
    },
    {
      label: "Completed Tasks",
      value: completedTotal,
      icon: <CheckCircle2 className="h-5 w-5 text-emerald-600" />,
      color: "border-l-emerald-500",
    },
    {
      label: "On-Time Completion",
      value: overallOnTimeRate === null ? "—" : `${overallOnTimeRate}%`,
      icon: <Clock3 className="h-5 w-5 text-indigo-600" />,
      color: "border-l-indigo-500",
    },
    {
      label: "Overdue Tasks",
      value: overdueTotal,
      icon: <AlertTriangle className="h-5 w-5 text-rose-600" />,
      color: "border-l-rose-500",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white px-5 py-4">
        <h2 className="text-lg font-bold text-slate-900">
          Employee Productivity
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          All-time task completion and deadline performance by employee.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <div
            key={card.label}
            className={`rounded-xl border border-slate-200 border-l-4 ${card.color} bg-white p-4`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                {card.label}
              </span>
              {card.icon}
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {card.value}
            </p>
            {card.label === "On-Time Completion" && (
              <p className="mt-1 text-[11px] text-slate-400">
                Based on {trackedTotal} completed tasks with a deadline and
                recorded completion date
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-4">
          <h3 className="font-bold text-slate-900">Employee Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="bg-[#0263b7] font-bold uppercase tracking-wider text-white">
                <th className="px-4 py-3">Employee</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Assigned</th>
                <th className="px-4 py-3">Completed</th>
                <th className="px-4 py-3">On-Time</th>
                <th className="px-4 py-3">Pending</th>
                <th className="px-4 py-3">Overdue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {employees.length ? (
                employees.map((item) => (
                  <tr key={item.user.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {item.user.name}
                      {item.user.status === "Inactive" && (
                        <span className="ml-2 font-normal text-slate-400">
                          Inactive
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {item.user.department || "—"}
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {item.assigned}
                    </td>
                    <td className="px-4 py-3 font-semibold text-emerald-700">
                      {item.completed}
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {item.onTimeRate === null
                        ? "—"
                        : `${item.onTimeRate}% (${item.onTime}/${item.trackedCompletions})`}
                    </td>
                    <td className="px-4 py-3 text-amber-700">{item.pending}</td>
                    <td className="px-4 py-3 text-rose-700">{item.overdue}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-8 text-center text-slate-500"
                  >
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="border-t border-slate-100 px-5 py-3 text-[11px] text-slate-400">
          Completion dates are recorded from this update onward. Older completed
          tasks without a recorded date are excluded from the on-time percentage.
        </p>
      </div>
    </div>
  );
}
