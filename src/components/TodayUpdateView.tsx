"use client";

import { useState, useMemo } from "react";
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Search,
  UserCheck,
  UserX,
  Clock,
} from "lucide-react";
import type { TaskDTO, UserDTO, ProjectDTO } from "@/lib/types";
import { toUtcIsoString } from "@/lib/date-time";
import { StatusBadge, PriorityBadge } from "./badges";

interface TodayUpdateViewProps {
  tasks: TaskDTO[];
  users: UserDTO[];
  projects: ProjectDTO[];
  onOpenTask: (taskId: number) => void;
}

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isCompletedTask(task: TaskDTO) {
  return task.status === "Completed" || task.status === "Approved";
}

function getLocalDateKeyFromTimestamp(value: string | null): string | null {
  if (!value) return null;
  const parsed = new Date(toUtcIsoString(value));
  if (Number.isNaN(parsed.getTime())) {
    return value.slice(0, 10) || null;
  }
  return localDateKey(parsed);
}

function formatLocalDateTime(value: string | null): string {
  if (!value) return "N/A";
  const parsed = new Date(toUtcIsoString(value));
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleString([], {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function isTaskInDateRange(
  dateKey: string | null,
  selectedDate: string,
  rangeMode: "day" | "7days"
) {
  if (!dateKey) return false;
  if (rangeMode === "day") {
    return dateKey === selectedDate;
  }
  const targetDate = new Date(`${selectedDate}T00:00:00`);
  const start = new Date(targetDate);
  start.setDate(start.getDate() - 6);
  const startStr = localDateKey(start);
  return dateKey >= startStr && dateKey <= selectedDate;
}

function isPreviousDayApproval(task: TaskDTO): boolean {
  const compDate = getLocalDateKeyFromTimestamp(task.completed_at);
  const appDate = getLocalDateKeyFromTimestamp(task.approved_at || task.completed_at);
  if (!compDate) return true;
  if (!appDate) return false;
  return compDate < appDate;
}

export default function TodayUpdateView({
  tasks,
  users,
  projects,
  onOpenTask,
}: TodayUpdateViewProps) {
  const todayStr = localDateKey();
  const [activeTab, setActiveTab] = useState<"completed" | "approved">("completed");
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [rangeMode, setRangeMode] = useState<"day" | "7days">("day");
  const [projectFilter, setProjectFilter] = useState("All");
  const [employeeFilter, setEmployeeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState<"All" | "Completed" | "Approved">("All");
  const [approvedOriginFilter, setApprovedOriginFilter] = useState<"All" | "SameDay" | "PreviousDays">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"employee" | "table">("employee");
  const [expandedEmployeeId, setExpandedEmployeeId] = useState<number | null>(null);

  const employees = useMemo(() => {
    return users.filter(
      (u) =>
        u.status === "Active" &&
        u.role !== "SuperAdmin" &&
        u.role !== "Client"
    );
  }, [users]);

  const completedOnDateTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (!isCompletedTask(t)) return false;
      const compDate = getLocalDateKeyFromTimestamp(t.completed_at);
      return isTaskInDateRange(compDate, selectedDate, rangeMode);
    });
  }, [tasks, selectedDate, rangeMode]);

  const approvedOnDateTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (t.status !== "Approved") return false;
      const appDate = getLocalDateKeyFromTimestamp(t.approved_at || t.completed_at);
      return isTaskInDateRange(appDate, selectedDate, rangeMode);
    });
  }, [tasks, selectedDate, rangeMode]);

  const tabTasks = activeTab === "completed" ? completedOnDateTasks : approvedOnDateTasks;

  const filteredTasks = useMemo(() => {
    return tabTasks.filter((t) => {
      if (activeTab === "completed" && statusFilter !== "All" && t.status !== statusFilter) {
        return false;
      }
      if (activeTab === "approved" && approvedOriginFilter !== "All") {
        const isPrev = isPreviousDayApproval(t);
        if (approvedOriginFilter === "SameDay" && isPrev) return false;
        if (approvedOriginFilter === "PreviousDays" && !isPrev) return false;
      }
      if (projectFilter !== "All" && String(t.project_id) !== projectFilter) return false;
      if (employeeFilter !== "All" && String(t.assigned_to) !== employeeFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = t.title.toLowerCase().includes(q);
        const matchProj = t.project_name?.toLowerCase().includes(q) || false;
        const matchAssignee = t.assignee_name?.toLowerCase().includes(q) || false;
        if (!matchTitle && !matchProj && !matchAssignee) return false;
      }
      return true;
    });
  }, [tabTasks, activeTab, statusFilter, approvedOriginFilter, projectFilter, employeeFilter, searchQuery]);

  const sortedFilteredTasks = useMemo(() => {
    return [...filteredTasks].sort((a, b) => {
      const da = activeTab === "approved" ? (a.approved_at || a.completed_at || "") : (a.completed_at || "");
      const db = activeTab === "approved" ? (b.approved_at || b.completed_at || "") : (b.completed_at || "");
      return db.localeCompare(da);
    });
  }, [filteredTasks, activeTab]);

  const totalCompleted = filteredTasks.length;

  const activeEmployeeIds = new Set(
    filteredTasks.map((t) => t.assigned_to).filter((id): id is number => id !== null)
  );
  const activeEmployeesCount = activeEmployeeIds.size;

  const inactiveEmployees = employees.filter((u) => !activeEmployeeIds.has(u.id));
  const inactiveEmployeesCount = inactiveEmployees.length;

  const lateCompletionsCount = filteredTasks.filter((t) => {
    const compDate = getLocalDateKeyFromTimestamp(t.completed_at);
    if (!t.deadline || !compDate) return false;
    return compDate > t.deadline;
  }).length;

  const employeeStats = useMemo(() => {
    return employees.map((emp) => {
      const empTasks = filteredTasks.filter((t) => t.assigned_to === emp.id);
      const lateCount = empTasks.filter((t) => {
        const compDate = getLocalDateKeyFromTimestamp(t.completed_at);
        return Boolean(t.deadline && compDate && compDate > t.deadline);
      }).length;
      return {
        employee: emp,
        tasks: empTasks,
        completedCount: empTasks.length,
        lateCount,
        hasCompleted: empTasks.length > 0,
      };
    });
  }, [employees, filteredTasks]);

  const activeEmployeeStats = employeeStats.filter((s) => s.hasCompleted);
  const zeroTaskEmployees = employeeStats.filter((s) => !s.hasCompleted);

  function handlePrevDay() {
    const d = new Date(`${selectedDate}T00:00:00`);
    d.setDate(d.getDate() - 1);
    setSelectedDate(localDateKey(d));
  }

  function handleNextDay() {
    const d = new Date(`${selectedDate}T00:00:00`);
    d.setDate(d.getDate() + 1);
    setSelectedDate(localDateKey(d));
  }

  function handleToday() {
    setSelectedDate(todayStr);
  }

  function handleExportCSV() {
    const headers = ["Task ID", "Title", "Project", "Assigned To", "Priority", "Status", "Deadline", "Completed At", "Approved At", "Completion Status"];
    const rows = filteredTasks.map((t) => {
      const compDate = getLocalDateKeyFromTimestamp(t.completed_at);
      const isLate = Boolean(t.deadline && compDate && compDate > t.deadline);
      return [
        t.id,
        `"${t.title.replace(/"/g, '""')}"`,
        `"${(t.project_name || "General").replace(/"/g, '""')}"`,
        `"${(t.assignee_name || "Unassigned").replace(/"/g, '""')}"`,
        t.priority,
        t.status,
        t.deadline || "",
        formatLocalDateTime(t.completed_at),
        formatLocalDateTime(t.approved_at),
        isLate ? "Late" : "On Time",
      ];
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${activeTab === "completed" ? "today_completed" : "approved_tasks"}_${selectedDate}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Today Update & Daily Performance</h1>
            <p className="text-xs text-slate-500">Track employee completed tasks and daily productivity.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex rounded-xl border border-slate-200 p-1 bg-slate-50">
              <button
                type="button"
                onClick={() => setRangeMode("day")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${rangeMode === "day" ? "bg-[#0263b7] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"}`}
              >
                Single Day
              </button>
              <button
                type="button"
                onClick={() => setRangeMode("7days")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${rangeMode === "7days" ? "bg-[#0263b7] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"}`}
              >
                Last 7 Days
              </button>
            </div>

            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setActiveTab("completed")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              activeTab === "completed"
                ? "bg-[#0263b7] text-white shadow-xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
            }`}
          >
            <span>Today Completed</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                activeTab === "completed" ? "bg-white/20 text-white" : "bg-white text-slate-700"
              }`}
            >
              {completedOnDateTasks.length}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("approved")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              activeTab === "approved"
                ? "bg-emerald-600 text-white shadow-xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
            }`}
          >
            <span>Approved</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                activeTab === "approved" ? "bg-white/20 text-white" : "bg-white text-slate-700"
              }`}
            >
              {approvedOnDateTasks.length}
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrevDay}
              className="p-2 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition"
              title="Previous Day"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="relative">
              <Calendar className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="rounded-xl border border-slate-300 py-2 pl-9 pr-3 text-xs font-semibold text-slate-700 outline-none focus:border-[#0263b7] bg-white"
              />
            </div>
            <button
              type="button"
              onClick={handleNextDay}
              className="p-2 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition"
              title="Next Day"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleToday}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition"
            >
              Today
            </button>
          </div>

          <div className="text-xs font-medium text-slate-600">
            Showing updates for: <span className="font-bold text-[#0263b7]">{selectedDate}</span> {rangeMode === "7days" && "(Last 7 days)"}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              {activeTab === "completed" ? "Tasks Completed" : "Tasks Approved"}
            </p>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{totalCompleted}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Active Employees</p>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{activeEmployeesCount}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0263b7] flex items-center justify-center">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Zero-Task Employees</p>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{inactiveEmployeesCount}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <UserX className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Late Completions</p>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{lateCompletionsCount}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[280px]">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tasks, projects, employees..."
                className="w-full rounded-xl border border-slate-300 py-2.5 pl-9 pr-3 text-xs outline-none focus:border-[#0263b7]"
              />
            </div>

            <select
              value={projectFilter}
              onChange={(e) => setProjectFilter(e.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2.5 text-xs bg-white font-semibold text-slate-700 outline-none"
            >
              <option value="All">All Projects</option>
              {projects.map((p) => (
                <option key={p.id} value={String(p.id)}>{p.name}</option>
              ))}
            </select>

            <select
              value={employeeFilter}
              onChange={(e) => setEmployeeFilter(e.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2.5 text-xs bg-white font-semibold text-slate-700 outline-none"
            >
              <option value="All">All Employees</option>
              {employees.map((u) => (
                <option key={u.id} value={String(u.id)}>{u.name}</option>
              ))}
            </select>
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 p-1 bg-slate-50">
            <button
              type="button"
              onClick={() => setViewMode("employee")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${viewMode === "employee" ? "bg-[#0263b7] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"}`}
            >
              By Employee
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${viewMode === "table" ? "bg-[#0263b7] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"}`}
            >
              All Tasks Table
            </button>
          </div>
        </div>

        {activeTab === "approved" && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-600 mr-1">Completion Day:</span>
            <button
              type="button"
              onClick={() => setApprovedOriginFilter("All")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${approvedOriginFilter === "All" ? "bg-emerald-600 text-white shadow-xs" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
            >
              All Approved ({approvedOnDateTasks.length})
            </button>
            <button
              type="button"
              onClick={() => setApprovedOriginFilter("SameDay")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${approvedOriginFilter === "SameDay" ? "bg-[#0263b7] text-white shadow-xs" : "bg-blue-50 text-[#0263b7] hover:bg-blue-100"}`}
            >
              Completed Same Day ({approvedOnDateTasks.filter(t => !isPreviousDayApproval(t)).length})
            </button>
            <button
              type="button"
              onClick={() => setApprovedOriginFilter("PreviousDays")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${approvedOriginFilter === "PreviousDays" ? "bg-indigo-600 text-white shadow-xs" : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"}`}
            >
              From Previous Days ({approvedOnDateTasks.filter(t => isPreviousDayApproval(t)).length})
            </button>
          </div>
        )}

        {activeTab === "completed" && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-600 mr-1">Status Filter:</span>
            <button
              type="button"
              onClick={() => setStatusFilter("All")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${statusFilter === "All" ? "bg-[#0263b7] text-white shadow-xs" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
            >
              All ({completedOnDateTasks.length})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter("Completed")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${statusFilter === "Completed" ? "bg-amber-600 text-white shadow-xs" : "bg-amber-50 text-amber-700 hover:bg-amber-100"}`}
            >
              Awaiting Approval ({completedOnDateTasks.filter(t => t.status === "Completed").length})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter("Approved")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${statusFilter === "Approved" ? "bg-emerald-600 text-white shadow-xs" : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"}`}
            >
              Approved ({completedOnDateTasks.filter(t => t.status === "Approved").length})
            </button>
          </div>
        )}
      </div>

      {viewMode === "employee" ? (
        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-600" />
              Active Employees ({activeEmployeeStats.length})
            </h2>

            {activeEmployeeStats.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
                {activeTab === "completed"
                  ? "No tasks completed by any employee on this date/period."
                  : "No tasks approved on this date/period."}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeEmployeeStats.map(({ employee, tasks: empTasks, completedCount, lateCount }) => {
                  const isExpanded = expandedEmployeeId === employee.id;
                  const maxTasks = Math.max(...activeEmployeeStats.map((s) => s.completedCount), 1);
                  const progressPct = Math.min(Math.round((completedCount / maxTasks) * 100), 100);

                  return (
                    <div key={employee.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#0263b7]/10 text-[#0263b7] flex items-center justify-center font-bold text-sm">
                            {employee.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-900 text-sm">{employee.name}</h3>
                            <p className="text-[11px] text-slate-400">{employee.department || employee.role}</p>
                          </div>
                        </div>
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                          {completedCount} {activeTab === "completed" ? "completed" : "approved"}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] text-slate-500">
                          <span>Productivity Share</span>
                          <span className="font-semibold text-slate-700">{progressPct}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full bg-[#0263b7] rounded-full" style={{ width: `${progressPct}%` }} />
                        </div>
                      </div>

                      {lateCount > 0 && (
                        <p className="text-[11px] text-amber-600 font-medium">
                          ⚠️ {lateCount} task{lateCount > 1 ? "s" : ""} completed after deadline.
                        </p>
                      )}

                      <button
                        type="button"
                        onClick={() => setExpandedEmployeeId(isExpanded ? null : employee.id)}
                        className="w-full py-2 px-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs font-semibold hover:bg-slate-100 transition flex items-center justify-center gap-1.5"
                      >
                        {isExpanded
                          ? "Hide Tasks"
                          : `View ${activeTab === "completed" ? "Completed" : "Approved"} Tasks (${empTasks.length})`}
                      </button>

                      {isExpanded && (
                        <div className="pt-3 border-t border-slate-100 space-y-2.5">
                          {empTasks.map((t) => {
                            const compDate = getLocalDateKeyFromTimestamp(t.completed_at);
                            const isLate = Boolean(t.deadline && compDate && compDate > t.deadline);
                            const isPrevDay = activeTab === "approved" && isPreviousDayApproval(t);
                            return (
                              <div
                                key={t.id}
                                onClick={() => onOpenTask(t.id)}
                                className="p-3 rounded-xl border border-slate-200 hover:border-[#0263b7] bg-white transition cursor-pointer space-y-2"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <p className="text-xs font-bold text-slate-900">{t.title}</p>
                                  <div className="flex flex-wrap items-center justify-end gap-1.5 shrink-0">
                                    {isPrevDay && (
                                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700">
                                        {compDate ? `Completed ${compDate}` : "Previous Day"}
                                      </span>
                                    )}
                                    <StatusBadge status={t.status} />
                                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isLate ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>
                                      {isLate ? "Late" : "On Time"}
                                    </span>
                                  </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                                  <span>Project: <strong className="text-slate-700">{t.project_name || "General"}</strong></span>
                                  <span>•</span>
                                  <PriorityBadge priority={t.priority} />
                                  <span>•</span>
                                  <span>Completed: {formatLocalDateTime(t.completed_at)}</span>
                                  {t.approved_at && (
                                    <>
                                      <span>•</span>
                                      <span className="text-emerald-700 font-medium">Approved: {formatLocalDateTime(t.approved_at)}</span>
                                    </>
                                  )}
                                  {t.file_count > 0 && (
                                    <>
                                      <span>•</span>
                                      <span className="text-[#0263b7] font-semibold">{t.file_count} file(s)</span>
                                    </>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {zeroTaskEmployees.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                <UserX className="w-4 h-4 text-rose-600" />
                Employees with No Completed Tasks ({zeroTaskEmployees.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {zeroTaskEmployees.map(({ employee }) => (
                  <div key={employee.id} className="bg-white rounded-xl border border-rose-200 bg-rose-50/30 p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs">
                        {employee.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-xs">{employee.name}</h4>
                        <p className="text-[10px] text-slate-500">{employee.department || employee.role}</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">
                      0 completed
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="bg-[#0263b7] px-5 py-3.5 text-white flex items-center justify-between">
            <h2 className="text-sm font-bold">
              {activeTab === "completed" ? "Completed Tasks" : "Approved Tasks"} ({filteredTasks.length})
            </h2>
            <span className="text-xs text-sky-100">Showing filtered results</span>
          </div>

          {sortedFilteredTasks.length === 0 ? (
            <div className="p-12 text-center text-xs text-slate-500">
              {activeTab === "completed"
                ? "No completed tasks found for the selected filters."
                : "No approved tasks found for the selected filters."}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-semibold">
                    <th className="px-5 py-3">Task Title</th>
                    <th className="px-5 py-3">Project</th>
                    <th className="px-5 py-3">Assigned To</th>
                    <th className="px-5 py-3">Priority</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Deadline</th>
                    <th className="px-5 py-3">Completed At</th>
                    <th className="px-5 py-3">Approved At</th>
                    <th className="px-5 py-3">Performance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sortedFilteredTasks.map((t) => {
                    const compDate = getLocalDateKeyFromTimestamp(t.completed_at);
                    const isLate = Boolean(t.deadline && compDate && compDate > t.deadline);
                    const isPrevDay = activeTab === "approved" && isPreviousDayApproval(t);
                    return (
                      <tr
                        key={t.id}
                        onClick={() => onOpenTask(t.id)}
                        className="hover:bg-slate-50 cursor-pointer transition"
                      >
                        <td className="px-5 py-3.5 font-semibold text-slate-900">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span>{t.title}</span>
                            {isPrevDay && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700">
                                {compDate ? `Completed ${compDate}` : "Previous Day"}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-slate-600">{t.project_name || "General"}</td>
                        <td className="px-5 py-3.5 text-slate-600 font-medium">{t.assignee_name || "Unassigned"}</td>
                        <td className="px-5 py-3.5"><PriorityBadge priority={t.priority} /></td>
                        <td className="px-5 py-3.5"><StatusBadge status={t.status} /></td>
                        <td className="px-5 py-3.5 text-slate-500">{t.deadline || "None"}</td>
                        <td className="px-5 py-3.5 text-slate-500">{formatLocalDateTime(t.completed_at)}</td>
                        <td className="px-5 py-3.5 text-slate-500">{formatLocalDateTime(t.approved_at)}</td>
                        <td className="px-5 py-3.5">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${isLate ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>
                            {isLate ? "Late" : "On Time"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

