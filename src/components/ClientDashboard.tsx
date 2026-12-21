"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Clock3, FileImage, FolderKanban, ListTodo, PauseCircle, Plus, Send } from "lucide-react";
import type { ProjectDTO, TaskDTO, TaskStatus } from "@/lib/types";
import { StatusBadge } from "./badges";

export default function ClientDashboard({
  clientName,
  organizationName,
  logoUrl,
  projects,
  tasks,
  onNavigate,
  onOpenTask,
  onOpenStatusTasks,
}: {
  clientName: string;
  organizationName: string;
  logoUrl: string | null;
  projects: ProjectDTO[];
  tasks: TaskDTO[];
  onNavigate: (tab: "tasks" | "task_requests" | "project_files") => void;
  onOpenTask: (taskId: number) => void;
  onOpenStatusTasks: (status: TaskStatus | "All") => void;
}) {
  const [openRequests, setOpenRequests] = useState(0);
  const stats = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter((task) => task.status === "Pending").length,
    inProgress: tasks.filter((task) => task.status === "In Progress").length,
    completed: tasks.filter((task) => task.status === "Completed").length,
    approved: tasks.filter((task) => task.status === "Approved").length,
    paused: tasks.filter((task) => task.status === "Paused").length,
  }), [tasks]);

  useEffect(() => {
    let active = true;
    fetch("/api/client-task-requests")
      .then(async (response) => response.ok ? response.json() : { requests: [] })
      .then((data) => {
        if (active) setOpenRequests((data.requests || []).filter((request: { status: string }) => request.status === "Pending").length);
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  const statusCards = [
    { label: "Pending", status: "Pending" as const, count: stats.pending, note: "Waiting to start", color: "border-l-amber-400", icon: <Clock3 className="h-4 w-4 text-amber-500" /> },
    { label: "In Progress", status: "In Progress" as const, count: stats.inProgress, note: "Currently active", color: "border-l-blue-500", icon: <ListTodo className="h-4 w-4 text-blue-500" /> },
    { label: "Completed", status: "Completed" as const, count: stats.completed, note: "Awaiting team review", color: "border-l-violet-500", icon: <CheckCircle2 className="h-4 w-4 text-violet-500" /> },
    { label: "Approved", status: "Approved" as const, count: stats.approved, note: "Finished tasks", color: "border-l-emerald-500", icon: <CheckCircle2 className="h-4 w-4 text-emerald-500" /> },
    { label: "Paused", status: "Paused" as const, count: stats.paused, note: "Temporarily paused", color: "border-l-orange-400", icon: <PauseCircle className="h-4 w-4 text-orange-500" /> },
    { label: "Total Tasks", status: "All" as const, count: stats.total, note: "Across your projects", color: "border-l-sky-500", icon: <FolderKanban className="h-4 w-4 text-sky-500" /> },
  ];

  const statusRows = [
    { label: "Pending", count: stats.pending, color: "bg-amber-400" },
    { label: "In Progress", count: stats.inProgress, color: "bg-blue-500" },
    { label: "Completed", count: stats.completed, color: "bg-violet-500" },
    { label: "Approved", count: stats.approved, color: "bg-emerald-500" },
    { label: "Paused", count: stats.paused, color: "bg-orange-400" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex min-h-32 flex-col items-center justify-center rounded-xl bg-gradient-to-r from-[#0277bd] to-[#0099e5] px-6 py-5 text-center text-white shadow-sm">
        {logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logoUrl} alt="" className="mb-2 h-11 w-11 rounded-xl bg-white object-cover p-0.5" />
        ) : <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15"><FolderKanban className="h-5 w-5" /></div>}
        <h1 className="text-xl font-bold">{organizationName} Client Dashboard</h1>
        <p className="mt-1 text-xs text-blue-100">Your projects, task progress, requests, and shared files</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Welcome, {clientName}!</h2>
          <p className="mt-0.5 text-xs text-slate-500">Here is the latest activity across your projects.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => onNavigate("task_requests")} className="inline-flex items-center gap-1.5 rounded-lg bg-[#0263b7] px-3 py-2 text-xs font-semibold text-white hover:bg-[#025197]"><Plus className="h-3.5 w-3.5" />Request a Task</button>
          <button onClick={() => onNavigate("project_files")} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"><FileImage className="h-3.5 w-3.5" />Share Files</button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {statusCards.map((card) => (
          <button key={card.label} onClick={() => onOpenStatusTasks(card.status)} className={`rounded-xl border border-slate-200 border-l-4 ${card.color} bg-white p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md`}>
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500"><span>{card.label}</span>{card.icon}</div>
            <p className="mt-2 text-2xl font-bold text-slate-900">{card.count}</p>
            <p className="mt-1 text-[11px] text-slate-400">{card.note}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Tasks by Status</h3>
            <button onClick={() => onNavigate("tasks")} className="text-xs font-semibold text-[#0263b7] hover:underline">View tasks</button>
          </div>
          {statusRows.map((row) => (
            <div key={row.label} className="space-y-1">
              <div className="flex justify-between text-xs"><span className="text-slate-600">{row.label}</span><span className="font-bold text-slate-800">{row.count}</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${row.color}`} style={{ width: `${stats.total ? Math.round(row.count / stats.total * 100) : 0}%` }} /></div>
            </div>
          ))}
          <button onClick={() => onNavigate("task_requests")} className="mt-2 flex w-full items-center justify-between rounded-lg border border-blue-100 bg-blue-50 px-3 py-2.5 text-left text-xs font-semibold text-[#0263b7]">
            <span className="inline-flex items-center gap-2"><Send className="h-3.5 w-3.5" />Open task requests</span><span>{openRequests} pending <ArrowRight className="ml-1 inline h-3 w-3" /></span>
          </button>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-slate-900">Recent Tasks</h3>
            <button onClick={() => onNavigate("tasks")} className="text-xs font-semibold text-[#0263b7] hover:underline">View all tasks →</button>
          </div>
          {tasks.length ? <div className="divide-y divide-slate-100">
            {tasks.slice(0, 6).map((task) => (
              <div key={task.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <button onClick={() => onOpenTask(task.id)} className="block max-w-full truncate text-left text-sm font-semibold text-slate-800 hover:text-[#0263b7]">{task.title}</button>
                  <p className="mt-0.5 truncate text-xs text-slate-400">{task.project_name || "Project"}{task.deadline ? ` · Due ${task.deadline}` : ""}</p>
                </div>
                <StatusBadge status={task.status} />
              </div>
            ))}
          </div> : <p className="rounded-lg bg-slate-50 p-6 text-center text-sm text-slate-500">No tasks are available for your projects yet.</p>}
        </section>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div><h3 className="text-sm font-bold text-slate-900">Your Projects</h3><p className="mt-0.5 text-xs text-slate-500">Only projects assigned to your client account are shown.</p></div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{projects.length} {projects.length === 1 ? "project" : "projects"}</span>
        </div>
        {projects.length ? <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => {
            const projectTasks = tasks.filter((task) => task.project_id === project.id);
            const complete = projectTasks.filter((task) => task.status === "Approved").length;
            return <button key={project.id} onClick={() => onNavigate("tasks")} className="rounded-xl border border-slate-200 p-4 text-left hover:border-blue-200 hover:bg-blue-50/30">
              <div className="flex items-start justify-between gap-2"><span className="font-semibold text-slate-900">{project.name}</span><ArrowRight className="h-4 w-4 shrink-0 text-slate-400" /></div>
              <p className="mt-2 line-clamp-2 text-xs text-slate-500">{project.description || "Project task updates and shared files"}</p>
              <p className="mt-3 text-xs font-medium text-slate-600">{projectTasks.length} tasks · {complete} approved</p>
            </button>;
          })}
        </div> : <p className="py-6 text-center text-sm text-slate-500">No projects have been assigned to your account yet.</p>}
      </section>
    </div>
  );
}
