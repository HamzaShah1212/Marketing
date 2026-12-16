"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  LayoutGrid,
  List,
  Search,
  Target,
  Users,
} from "lucide-react";
import type { ProjectDTO, TaskDTO, UserDTO } from "@/lib/types";

interface ProductivityViewProps {
  users: UserDTO[];
  tasks: TaskDTO[];
  projects: ProjectDTO[];
}

type Period = 7 | 30 | 90;
type DisplayMode = "cards" | "list";

const DAY_MS = 24 * 60 * 60 * 1000;

function isComplete(task: TaskDTO) {
  return task.status === "Completed" || task.status === "Approved";
}

function dateValue(value: string | null | undefined) {
  if (!value) return null;
  const date = new Date(`${value.slice(0, 10)}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function withinRange(value: string | null | undefined, start: number, end: number) {
  const date = dateValue(value);
  return date !== null && date.getTime() >= start && date.getTime() <= end;
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function productivityTone(rate: number | null) {
  if (rate === null) return { text: "Not enough data", color: "text-slate-500", ring: "text-slate-300" };
  if (rate >= 80) return { text: "Excellent", color: "text-emerald-700", ring: "text-emerald-500" };
  if (rate >= 60) return { text: "On track", color: "text-amber-700", ring: "text-amber-500" };
  return { text: "Needs focus", color: "text-rose-700", ring: "text-rose-500" };
}

export default function ProductivityView({
  users,
  tasks,
  projects,
}: ProductivityViewProps) {
  const [period, setPeriod] = useState<Period>(30);
  const [projectId, setProjectId] = useState("All");
  const [managerId, setManagerId] = useState("All");
  const [search, setSearch] = useState("");
  const [displayMode, setDisplayMode] = useState<DisplayMode>("cards");
  const [expandedProjectLists, setExpandedProjectLists] = useState<
    Record<number, boolean>
  >({});

  const today = new Date();
  const todayStart = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const rangeStart = todayStart - (period - 1) * DAY_MS;
  const previousStart = rangeStart - period * DAY_MS;
  const previousEnd = rangeStart - DAY_MS;

  const socialMediaManagers = users.filter((user) => user.role === "Social Media Manager");
  const selectedManager = socialMediaManagers.find((user) => String(user.id) === managerId);
  const managerProjectIds = selectedManager?.project_ids || [];
  const visibleProjects = selectedManager
    ? projects.filter((project) => managerProjectIds.includes(project.id))
    : projects;
  const scopedTasks = tasks.filter((task) => {
    const inManagerScope = !selectedManager || managerProjectIds.includes(task.project_id || -1);
    const inProjectScope = projectId === "All" || String(task.project_id) === projectId;
    return inManagerScope && inProjectScope;
  });
  const scopedAssigneeIds = new Set(
    scopedTasks.map((task) => task.assigned_to).filter((id): id is number => id !== null)
  );

  const employeeStats = (() => {
    const nowDate = new Date(todayStart).toISOString().slice(0, 10);
    return users
      .filter(
        (user) =>
          (user.role === "Employee" || user.role === "Social Media Manager") &&
          (!selectedManager || user.id === selectedManager.id || scopedAssigneeIds.has(user.id))
      )
      .map((user) => {
        const allAssigned = scopedTasks.filter(
          (task) => task.assigned_to === user.id
        );
        const periodAssigned = allAssigned.filter((task) =>
          withinRange(task.created_at, rangeStart, todayStart)
        );
        const periodCompleted = periodAssigned.filter(isComplete);
        const trackedCompletions = periodCompleted.filter(
          (task) =>
            task.deadline &&
            withinRange(task.completed_at, rangeStart, todayStart)
        );
        const onTime = trackedCompletions.filter((task) => {
          const completedDate = dateValue(task.completed_at);
          const deadlineDate = dateValue(task.deadline);
          return (
            completedDate !== null &&
            deadlineDate !== null &&
            completedDate.getTime() <= deadlineDate.getTime()
          );
        }).length;
        const activeTasks = allAssigned.filter((task) => !isComplete(task));
        const statusCounts = {
          pending: periodAssigned.filter((task) => task.status === "Pending")
            .length,
          inProgress: periodAssigned.filter(
            (task) => task.status === "In Progress"
          ).length,
          paused: periodAssigned.filter((task) => task.status === "Paused")
            .length,
          completed: periodAssigned.filter((task) => task.status === "Completed")
            .length,
          approved: periodAssigned.filter((task) => task.status === "Approved")
            .length,
        };
        const projectTaskCounts = new Map<number | null, number>();
        for (const task of periodAssigned) {
          const taskProjectId = task.project_id;
          projectTaskCounts.set(
            taskProjectId,
            (projectTaskCounts.get(taskProjectId) ?? 0) + 1
          );
        }
        const projectWork = [...projectTaskCounts.entries()]
          .map(([taskProjectId, count]) => ({
            id: taskProjectId,
            name:
              projects.find((project) => project.id === taskProjectId)?.name ??
              "General / No Project",
            count,
          }))
          .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

        return {
          user,
          assigned: periodAssigned.length,
          completed: periodCompleted.length,
          projectWork,
          statusCounts,
          trackedCompletions: trackedCompletions.length,
          onTime,
          onTimeRate: trackedCompletions.length
            ? Math.round((onTime / trackedCompletions.length) * 100)
            : null,
          rate: periodAssigned.length
            ? Math.round((periodCompleted.length / periodAssigned.length) * 100)
            : null,
          pending: activeTasks.filter(
            (task) =>
              task.status === "Pending" ||
              task.status === "In Progress" ||
              task.status === "Paused"
          ).length,
          overdue: activeTasks.filter(
            (task) => task.deadline && task.deadline < nowDate
          ).length,
          previousAssigned: allAssigned.filter((task) =>
            withinRange(task.created_at, previousStart, previousEnd)
          ).length,
          previousCompleted: allAssigned.filter(
            (task) =>
              withinRange(task.created_at, previousStart, previousEnd) &&
              isComplete(task)
          ).length,
        };
      });
  })();

  const periodTasks = scopedTasks.filter((task) =>
    withinRange(task.created_at, rangeStart, todayStart)
  );
  const completedFromPeriodAssignments = periodTasks.filter(isComplete);
  const trackedPeriodCompletions = scopedTasks.filter(
    (task) =>
      withinRange(task.completed_at, rangeStart, todayStart) &&
      task.deadline &&
      task.completed_at
  );
  const onTimeTotal = trackedPeriodCompletions.filter((task) => {
    const completedDate = dateValue(task.completed_at);
    const deadlineDate = dateValue(task.deadline);
    return (
      completedDate !== null &&
      deadlineDate !== null &&
      completedDate.getTime() <= deadlineDate.getTime()
    );
  }).length;
  const onTimeRate = trackedPeriodCompletions.length
    ? Math.round((onTimeTotal / trackedPeriodCompletions.length) * 100)
    : null;
  const completionRate = periodTasks.length
    ? Math.round(
        (completedFromPeriodAssignments.length / periodTasks.length) * 100
      )
    : null;

  const previousAssigned = scopedTasks.filter((task) =>
    withinRange(task.created_at, previousStart, previousEnd)
  ).length;
  const previousCompleted = scopedTasks.filter((task) =>
    withinRange(task.created_at, previousStart, previousEnd) && isComplete(task)
  ).length;
  const previousTracked = scopedTasks.filter(
    (task) =>
      withinRange(task.completed_at, previousStart, previousEnd) &&
      task.deadline &&
      task.completed_at
  );
  const previousOnTime = previousTracked.filter((task) => {
    const completedDate = dateValue(task.completed_at);
    const deadlineDate = dateValue(task.deadline);
    return (
      completedDate !== null &&
      deadlineDate !== null &&
      completedDate.getTime() <= deadlineDate.getTime()
    );
  }).length;
  const previousRate = previousTracked.length
    ? Math.round((previousOnTime / previousTracked.length) * 100)
    : null;
  const previousCompletionRate = previousAssigned
    ? Math.round((previousCompleted / previousAssigned) * 100)
    : null;
  const activeOverdue = scopedTasks.filter(
    (task) =>
      task.deadline &&
      task.deadline < today.toISOString().slice(0, 10) &&
      !isComplete(task)
  ).length;
  const activePending = scopedTasks.filter(
    (task) =>
      task.status === "Pending" ||
      task.status === "In Progress" ||
      task.status === "Paused"
  ).length;

  const chart = (() => {
    const bucketCount = period === 7 ? 7 : period === 30 ? 10 : 12;
    const bucketSize = Math.ceil(period / bucketCount);
    const assigned = Array<number>(bucketCount).fill(0);
    const completed = Array<number>(bucketCount).fill(0);
    for (const task of scopedTasks) {
      const created = dateValue(task.created_at)?.getTime();
      const done = dateValue(task.completed_at)?.getTime();
      if (created !== undefined && created !== null && created >= rangeStart) {
        const idx = Math.min(
          bucketCount - 1,
          Math.floor((created - rangeStart) / (DAY_MS * bucketSize))
        );
        assigned[idx] += 1;
      }
      if (done !== undefined && done !== null && done >= rangeStart) {
        const idx = Math.min(
          bucketCount - 1,
          Math.floor((done - rangeStart) / (DAY_MS * bucketSize))
        );
        completed[idx] += 1;
      }
    }

    const max = Math.max(1, ...assigned, ...completed);
    const pointString = (values: number[]) =>
      values
        .map((value, index) => {
          const x = 20 + (index * 560) / Math.max(1, bucketCount - 1);
          const y = 154 - (value / max) * 128;
          return `${x},${y}`;
        })
        .join(" ");
    return {
      assigned: pointString(assigned),
      completed: pointString(completed),
      assignedValues: assigned,
      completedValues: completed,
    };
  })();

  const leaderboard = [...employeeStats]
    .filter((item) => item.completed > 0)
    .sort(
      (a, b) =>
        (b.rate ?? -1) - (a.rate ?? -1) ||
        b.completed - a.completed ||
        a.user.name.localeCompare(b.user.name)
    )
    .slice(0, 5);

  const visibleEmployees = [...employeeStats]
    .filter((item) =>
      `${item.user.name} ${item.user.department || ""}`
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    )
    .sort(
      (a, b) =>
        b.completed - a.completed ||
        (b.rate ?? -1) - (a.rate ?? -1) ||
        a.user.name.localeCompare(b.user.name)
    );

  const summaryCards = [
    {
      label: "Avg Productivity",
      value: completionRate === null ? "—" : `${completionRate}%`,
      change:
        completionRate === null || previousCompletionRate === null
          ? "Not enough history"
          : `${completionRate - previousCompletionRate >= 0 ? "+" : ""}${completionRate - previousCompletionRate}% vs previous period`,
      positive:
        completionRate !== null &&
        previousCompletionRate !== null &&
        completionRate >= previousCompletionRate,
      detail:
        onTimeRate === null
          ? "On-time rate unavailable"
          : `On time: ${onTimeRate}%${previousRate === null ? "" : ` (previous ${previousRate}%)`}`,
      values: chart.completedValues,
      color: "#2563eb",
      icon: <Target className="h-4 w-4" />,
    },
    {
      label: "Tasks Completed",
      value: completedFromPeriodAssignments.length,
      change:
        previousCompleted === 0 && completedFromPeriodAssignments.length === 0
          ? "No completions yet"
          : `${completedFromPeriodAssignments.length - previousCompleted >= 0 ? "+" : ""}${completedFromPeriodAssignments.length - previousCompleted} vs previous period`,
      positive: completedFromPeriodAssignments.length >= previousCompleted,
      detail: "Tasks assigned in this period, now completed",
      values: chart.completedValues,
      color: "#16a34a",
      icon: <CheckCircle2 className="h-4 w-4" />,
    },
    {
      label: "Overdue Tasks",
      value: activeOverdue,
      change: "Currently past deadline",
      positive: activeOverdue === 0,
      detail: "Active tasks only",
      values: chart.assignedValues,
      color: "#ef4444",
      icon: <AlertTriangle className="h-4 w-4" />,
    },
    {
      label: "Pending Tasks",
      value: activePending,
      change: "Currently in progress or pending",
      positive: true,
      detail: "Active workload",
      values: chart.assignedValues,
      color: "#f59e0b",
      icon: <Clock3 className="h-4 w-4" />,
    },
  ];

  return (
    <div className="space-y-4">
      <header className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Productivity</h2>
          <p className="mt-1 text-xs text-slate-500">
            Team performance overview — task delivery and deadline results.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {socialMediaManagers.length > 0 && (
            <select
              value={managerId}
              onChange={(event) => {
                setManagerId(event.target.value);
                setProjectId("All");
              }}
              aria-label="Filter productivity by social media manager"
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
            >
              <option value="All">All Projects (all social media managers)</option>
              {socialMediaManagers.map((manager) => (
                <option key={manager.id} value={manager.id}>
                  {manager.name} — assigned projects
                </option>
              ))}
            </select>
          )}
          <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            {([7, 30, 90] as const).map((days) => (
              <button
                key={days}
                onClick={() => setPeriod(days)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                  period === days
                    ? "bg-[#0263b7] text-white shadow-sm"
                    : "text-slate-600 hover:bg-white"
                }`}
              >
                {days}D
              </button>
            ))}
          </div>
          <select
            value={projectId}
            onChange={(event) => setProjectId(event.target.value)}
            aria-label="Filter productivity by project"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
          >
            <option value="All">All Projects</option>
            {visibleProjects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <article
            key={card.label}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>{card.label}</span>
              <span style={{ color: card.color }}>{card.icon}</span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <p className="text-3xl font-bold text-slate-900">{card.value}</p>
              <svg viewBox="0 0 100 32" className="h-8 w-24" aria-hidden="true">
                <polyline
                  points={card.values
                    .map(
                      (value, index) =>
                        `${(index / Math.max(1, card.values.length - 1)) * 100},${30 - (value / Math.max(1, ...card.values)) * 25}`
                    )
                    .join(" ")}
                  fill="none"
                  stroke={card.color}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <p
              className={`mt-2 text-[11px] font-medium ${
                card.positive ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {card.change}
            </p>
            <p className="mt-1 text-[10px] text-slate-400">{card.detail}</p>
          </article>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="font-bold text-slate-900">Team Output</h3>
          <p className="mt-1 text-xs text-slate-500">
            Tasks assigned during this period vs completions recorded in this period.
          </p>
          <div className="mt-4 flex gap-4 text-[11px] text-slate-500">
            <span className="flex items-center gap-1.5">
              <i className="h-2.5 w-2.5 rounded-sm bg-slate-400" /> Assigned
            </span>
            <span className="flex items-center gap-1.5">
              <i className="h-2.5 w-2.5 rounded-sm bg-[#0263b7]" /> Completed
            </span>
          </div>
          <div className="mt-2 overflow-hidden">
            <svg
              viewBox="0 0 600 180"
              className="h-52 w-full"
              role="img"
              aria-label={`${period}-day team task output chart`}
            >
              {[28, 70, 112, 154].map((y) => (
                <line
                  key={y}
                  x1="20"
                  x2="580"
                  y1={y}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeDasharray="4 5"
                />
              ))}
              <polyline
                points={chart.assigned}
                fill="none"
                stroke="#64748b"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                points={chart.completed}
                fill="none"
                stroke="#0263b7"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex justify-between px-3 text-[10px] text-slate-400">
            <span>{period} days ago</span>
            <span>Today</span>
          </div>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2">
            <span aria-hidden="true">🏆</span>
            <h3 className="font-bold text-slate-900">Leaderboard</h3>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Top performers for this period
          </p>
          <div className="mt-3 divide-y divide-slate-100">
            {leaderboard.length ? (
              leaderboard.map((item, index) => (
                <div
                  key={item.user.id}
                  className="flex items-center gap-3 py-3"
                >
                  <span className="w-6 text-center text-sm font-bold text-amber-500">
                    {index < 3 ? ["🥇", "🥈", "🥉"][index] : index + 1}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-[#0263b7]">
                    {initials(item.user.name)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-800">
                      {item.user.name}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {item.completed} completed
                    </p>
                  </div>
                  <span className="font-bold text-emerald-600">
                    {item.rate === null ? "—" : `${item.rate}%`}
                  </span>
                </div>
              ))
            ) : (
              <p className="py-8 text-center text-xs text-slate-500">
                No completed tasks in this period yet.
              </p>
            )}
          </div>
        </article>
      </section>

      <section className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-bold text-slate-900">
              Team Members ({visibleEmployees.length})
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Completion and overdue workload by employee and social media manager.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search team members..."
                aria-label="Search team members"
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs sm:w-56"
              />
            </div>
            <div className="flex rounded-lg border border-slate-200 bg-white p-1">
              <button
                onClick={() => setDisplayMode("cards")}
                aria-label="Show employee cards"
                aria-pressed={displayMode === "cards"}
                className={`rounded-md p-1.5 ${
                  displayMode === "cards"
                    ? "bg-blue-50 text-[#0263b7]"
                    : "text-slate-500 hover:bg-slate-50"
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setDisplayMode("list")}
                aria-label="Show employee list"
                aria-pressed={displayMode === "list"}
                className={`rounded-md p-1.5 ${
                  displayMode === "list"
                    ? "bg-blue-50 text-[#0263b7]"
                    : "text-slate-500 hover:bg-slate-50"
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {displayMode === "cards" ? (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 2xl:grid-cols-3">
            {visibleEmployees.map((item) => {
              const tone = productivityTone(item.rate);
              const circumference = 2 * Math.PI * 34;
              const strokeDashoffset =
                item.rate === null
                  ? circumference
                  : circumference * (1 - item.rate / 100);
              return (
                <article
                  key={item.user.id}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0263b7] text-sm font-bold text-white">
                      {initials(item.user.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {item.user.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {item.user.department || "Employee"}
                      </p>
                    </div>
                    {item.user.status === "Inactive" && (
                      <span className="ml-auto rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-500">
                        Inactive
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="relative h-[82px] w-[82px] shrink-0">
                      <svg viewBox="0 0 80 80" className="-rotate-90">
                        <circle
                          cx="40"
                          cy="40"
                          r="34"
                          fill="none"
                          stroke="#e2e8f0"
                          strokeWidth="8"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r="34"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          strokeDashoffset={strokeDashoffset}
                          className={tone.ring}
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-slate-800">
                        {item.rate === null ? "—" : `${item.rate}%`}
                      </span>
                    </div>
                    <div className="grid flex-1 grid-cols-2 gap-2">
                      <div className="rounded-lg bg-slate-50 p-2.5">
                        <p className="font-bold text-slate-800">
                          {item.completed}/{item.assigned}
                        </p>
                        <p className="text-[10px] text-slate-500">
                          Completed / assigned
                        </p>
                      </div>
                      <div className="rounded-lg bg-rose-50 p-2.5">
                        <p className="font-bold text-rose-600">{item.overdue}</p>
                        <p className="text-[10px] text-slate-500">Overdue</p>
                      </div>
                      <div className="rounded-lg bg-indigo-50 p-2.5">
                        <p className="font-bold text-indigo-700">
                          {item.trackedCompletions}
                        </p>
                        <p className="text-[10px] text-slate-500">
                          On-time eligible
                        </p>
                      </div>
                      <div className="rounded-lg bg-amber-50 p-2.5">
                        <p className="font-bold text-amber-700">{item.pending}</p>
                        <p className="text-[10px] text-slate-500">
                          Active workload
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-5 gap-1.5">
                    {(
                      [
                        ["Pending", item.statusCounts.pending, "text-amber-700"],
                        [
                          "In Progress",
                          item.statusCounts.inProgress,
                          "text-blue-700",
                        ],
                        ["Paused", item.statusCounts.paused, "text-slate-600"],
                        [
                          "Completed",
                          item.statusCounts.completed,
                          "text-purple-700",
                        ],
                        [
                          "Approved",
                          item.statusCounts.approved,
                          "text-emerald-700",
                        ],
                      ] as const
                    ).map(([label, count, color]) => (
                      <div
                        key={label}
                        className="rounded-md border border-slate-100 bg-white px-1.5 py-2 text-center"
                        title={`${count} ${label} tasks in selected period`}
                      >
                        <p className={`text-xs font-bold ${color}`}>{count}</p>
                        <p className="mt-0.5 truncate text-[9px] text-slate-500">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 border-t border-slate-100 pt-3">
                    <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                      Project workload
                    </p>
                    {item.projectWork.length ? (
                      <div className="flex flex-wrap gap-1.5">
                        {item.projectWork
                          .slice(
                            0,
                            expandedProjectLists[item.user.id]
                              ? undefined
                              : 4
                          )
                          .map((project) => (
                          <span
                            key={project.id ?? "general"}
                            className="max-w-full truncate rounded-full bg-blue-50 px-2.5 py-1 text-[10px] text-blue-800"
                            title={`${project.name}: ${project.count} task${project.count === 1 ? "" : "s"}`}
                          >
                            {project.name} · {project.count}
                          </span>
                          ))}
                        {item.projectWork.length > 4 && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedProjectLists((current) => ({
                                ...current,
                                [item.user.id]: !current[item.user.id],
                              }))
                            }
                            aria-expanded={Boolean(
                              expandedProjectLists[item.user.id]
                            )}
                            className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-700 hover:bg-slate-200"
                          >
                            {expandedProjectLists[item.user.id]
                              ? "Show less"
                              : `+${item.projectWork.length - 4} more`}
                          </button>
                        )}
                      </div>
                    ) : (
                      <p className="text-[10px] text-slate-400">
                        No tasks assigned in this period.
                      </p>
                    )}
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span
                      className={`rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold ${tone.color}`}
                    >
                      {tone.text}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {item.onTime}/{item.trackedCompletions} on time
                    </span>
                  </div>
                </article>
              );
            })}
            {visibleEmployees.length === 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-500 md:col-span-2 2xl:col-span-3">
                <Users className="mx-auto mb-2 h-5 w-5 text-slate-400" />
                No employees match your search.
              </div>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="bg-[#0263b7] font-bold uppercase tracking-wider text-white">
                  <th className="px-4 py-3">Employee</th>
                  <th className="px-4 py-3">Department</th>
                  <th className="px-4 py-3">Projects · Tasks</th>
                  <th className="px-4 py-3">Completed / Assigned</th>
                  <th className="px-4 py-3">Pending</th>
                  <th className="px-4 py-3">In Progress</th>
                  <th className="px-4 py-3">Paused</th>
                  <th className="px-4 py-3">Completed</th>
                  <th className="px-4 py-3">Approved</th>
                  <th className="px-4 py-3">On-Time</th>
                  <th className="px-4 py-3">Active</th>
                  <th className="px-4 py-3">Overdue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleEmployees.map((item) => (
                  <tr key={item.user.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {item.user.name}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {item.user.department || "—"}
                    </td>
                    <td className="max-w-sm px-4 py-3 text-slate-700">
                      {item.projectWork.length
                        ? item.projectWork
                            .map(
                              (project) => `${project.name} (${project.count})`
                            )
                            .join(", ")
                        : "—"}
                    </td>
                    <td className="px-4 py-3">
                      {item.completed} / {item.assigned}
                    </td>
                    <td className="px-4 py-3 text-amber-700">
                      {item.statusCounts.pending}
                    </td>
                    <td className="px-4 py-3 text-blue-700">
                      {item.statusCounts.inProgress}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {item.statusCounts.paused}
                    </td>
                    <td className="px-4 py-3 text-purple-700">
                      {item.statusCounts.completed}
                    </td>
                    <td className="px-4 py-3 text-emerald-700">
                      {item.statusCounts.approved}
                    </td>
                    <td className="px-4 py-3">
                      {item.rate === null ? "—" : `${item.rate}%`}
                    </td>
                    <td className="px-4 py-3 text-amber-700">{item.pending}</td>
                    <td className="px-4 py-3 text-rose-700">{item.overdue}</td>
                  </tr>
                ))}
                {visibleEmployees.length === 0 && (
                  <tr>
                    <td
                      colSpan={12}
                      className="px-4 py-8 text-center text-slate-500"
                    >
                      No employees match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        <p className="text-[11px] text-slate-400">
          Period metrics use task assignment and completion dates. On-time rate
          includes only completed tasks with a deadline and recorded completion
          date; previous-period comparison is shown where history exists. Hours
          are not shown because the app does not track work time.
        </p>
      </section>
    </div>
  );
}
