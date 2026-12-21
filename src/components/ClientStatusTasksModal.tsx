"use client";

import { X } from "lucide-react";
import type { TaskDTO, TaskStatus } from "@/lib/types";
import { PriorityBadge, StatusBadge } from "./badges";

type StatusFilter = TaskStatus | "All";

export default function ClientStatusTasksModal({
  status,
  tasks,
  onClose,
  onOpenTask,
  onOpenTasks,
}: {
  status: StatusFilter;
  tasks: TaskDTO[];
  onClose: () => void;
  onOpenTask: (taskId: number) => void;
  onOpenTasks: () => void;
}) {
  const filteredTasks = status === "All"
    ? tasks
    : tasks.filter((task) => task.status === status);
  const title = status === "All" ? "All Tasks" : `${status} Tasks`;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:p-6">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="client-status-modal-title"
        className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <header className="flex items-center justify-between bg-[#0871bd] px-5 py-4 text-white sm:px-6">
          <div>
            <h2 id="client-status-modal-title" className="text-base font-bold">{title}</h2>
            <p className="mt-0.5 text-xs text-blue-100">{filteredTasks.length} task(s) found</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close task list" className="rounded-md p-1.5 hover:bg-white/15">
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-auto p-3 sm:p-4">
          {filteredTasks.length ? (
            <table className="w-full min-w-[760px] table-fixed text-left text-xs">
              <thead className="sticky top-0 z-10 bg-white text-[10px] font-bold uppercase tracking-wide text-slate-500">
                <tr className="border-b border-slate-200">
                  <th className="w-[27%] px-3 py-3">Title</th>
                  <th className="w-[16%] px-3 py-3">Project</th>
                  <th className="w-[13%] px-3 py-3">Assignee</th>
                  <th className="w-[12%] px-3 py-3">Priority</th>
                  <th className="w-[12%] px-3 py-3">Status</th>
                  <th className="w-[12%] px-3 py-3">Deadline</th>
                  <th className="w-[8%] px-3 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTasks.map((task) => (
                  <tr key={task.id} className="odd:bg-white even:bg-slate-50/70 hover:bg-blue-50/50">
                    <td className="px-3 py-3 font-semibold text-slate-800">{task.title}</td>
                    <td className="px-3 py-3 text-slate-600">{task.project_name || "—"}</td>
                    <td className="px-3 py-3 text-slate-600">{task.assignee_name || "—"}</td>
                    <td className="px-3 py-3"><PriorityBadge priority={task.priority} /></td>
                    <td className="px-3 py-3"><StatusBadge status={task.status} /></td>
                    <td className="whitespace-nowrap px-3 py-3 text-slate-600">{task.deadline || "—"}</td>
                    <td className="px-3 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenTask(task.id);
                        }}
                        className="rounded-md bg-[#0871bd] px-3 py-1.5 font-semibold text-white hover:bg-[#055b98]"
                      >
                        Open
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="px-4 py-12 text-center text-sm text-slate-500">No tasks found for this status.</p>
          )}
        </div>

        <footer className="flex items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3">
          <button type="button" onClick={onOpenTasks} className="text-xs font-semibold text-[#0263b7] hover:underline">Open in Tasks Table →</button>
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">Close</button>
        </footer>
      </section>
    </div>
  );
}
