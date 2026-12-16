"use client";

import { CheckCircle2, Clock3, ListTodo, PauseCircle, X, Zap } from "lucide-react";
import type { ProjectDTO, TaskDTO } from "@/lib/types";
import { StatusBadge } from "./badges";

const statusCards = [
  { status: "Pending", label: "Pending", description: "Waiting to start", color: "border-amber-400", icon: <Clock3 className="h-4 w-4 text-amber-600" /> },
  { status: "In Progress", label: "In Progress", description: "Currently active", color: "border-indigo-500", icon: <Zap className="h-4 w-4 text-indigo-600" /> },
  { status: "Completed", label: "Completed", description: "Awaiting team review", color: "border-fuchsia-500", icon: <CheckCircle2 className="h-4 w-4 text-fuchsia-600" /> },
  { status: "Approved", label: "Approved", description: "Finished tasks", color: "border-emerald-500", icon: <CheckCircle2 className="h-4 w-4 text-emerald-600" /> },
  { status: "Paused", label: "Paused", description: "Temporarily paused", color: "border-orange-500", icon: <PauseCircle className="h-4 w-4 text-orange-600" /> },
] as const;

export default function ClientLoginOverviewModal({
  clientName,
  tasks,
  projects,
  onClose,
  onViewTasks,
}: {
  clientName: string;
  tasks: TaskDTO[];
  projects: ProjectDTO[];
  onClose: () => void;
  onViewTasks: () => void;
}) {
  const projectNames = new Map(projects.map((project) => [project.id, project.name]));

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-sm sm:p-6">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="client-login-overview-title"
        className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <header className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <h2 id="client-login-overview-title" className="text-lg font-bold text-slate-900 sm:text-xl">
              Welcome back, {clientName}
            </h2>
            <p className="mt-1 text-xs text-slate-500">Here is the latest progress across your projects.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close overview" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {statusCards.map((card) => (
              <article key={card.status} className={`rounded-xl border border-slate-200 border-l-4 ${card.color} bg-white p-3 sm:p-4`}>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-600">{card.label}</p>
                  {card.icon}
                </div>
                <p className="mt-2 text-2xl font-bold text-slate-900">{tasks.filter((task) => task.status === card.status).length}</p>
                <p className="mt-1 text-[10px] text-slate-500">{card.description}</p>
              </article>
            ))}
            <article className="rounded-xl border border-slate-200 border-l-4 border-sky-500 bg-white p-3 sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-600">Total Tasks</p>
                <ListTodo className="h-4 w-4 text-sky-600" />
              </div>
              <p className="mt-2 text-2xl font-bold text-slate-900">{tasks.length}</p>
              <p className="mt-1 text-[10px] text-slate-500">Across your projects</p>
            </article>
          </div>

          <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Your Tasks</h3>
                <p className="mt-0.5 text-[11px] text-slate-500">{tasks.length} task{tasks.length === 1 ? "" : "s"} across assigned projects</p>
              </div>
              <button type="button" onClick={onViewTasks} className="text-xs font-semibold text-[#0263b7] hover:underline">Open task list</button>
            </div>
            <div className="max-h-72 overflow-auto">
              {tasks.length ? (
                <table className="w-full min-w-[600px] text-left text-xs">
                  <thead className="sticky top-0 bg-slate-50 text-[10px] uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-4 py-2.5">Task</th>
                      <th className="px-4 py-2.5">Project</th>
                      <th className="px-4 py-2.5">Status</th>
                      <th className="px-4 py-2.5">Deadline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {tasks.map((task) => (
                      <tr key={task.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3 font-semibold text-slate-800">{task.title}</td>
                        <td className="px-4 py-3 text-slate-600">{task.project_name || projectNames.get(task.project_id || -1) || "General"}</td>
                        <td className="px-4 py-3"><StatusBadge status={task.status} /></td>
                        <td className="px-4 py-3 whitespace-nowrap text-slate-600">{task.deadline || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="px-4 py-10 text-center text-sm text-slate-500">No tasks are available for your projects yet.</p>
              )}
            </div>
          </div>
        </div>

        <footer className="flex justify-end border-t border-slate-200 px-5 py-3 sm:px-6">
          <button type="button" onClick={onClose} className="rounded-lg bg-[#0263b7] px-4 py-2 text-sm font-semibold text-white hover:bg-[#025197]">Close overview</button>
        </footer>
      </section>
    </div>
  );
}
