"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Edit3,
  Eye,
  List,
  PenTool,
  Plus,
  Trash2,
} from "lucide-react";
import type {
  ContentPlanDTO,
  ProjectDTO,
  TaskPriority,
  UserDTO,
  UserRole,
} from "@/lib/types";
import { StatusBadge } from "./badges";

interface ContentPlanViewProps {
  userRole: UserRole;
  projects: ProjectDTO[];
  users: UserDTO[];
  onOpenTask: (taskId: number) => void;
  onCreated: (msg: string) => void;
}

export default function ContentPlanView({
  userRole,
  projects,
  users,
  onOpenTask,
  onCreated,
}: ContentPlanViewProps) {
  const isAdmin = userRole === "Admin" || userRole === "SuperAdmin";

  const [plans, setPlans] = useState<ContentPlanDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  const [projectFilter, setProjectFilter] = useState("All");
  const [userFilter, setUserFilter] = useState("All");

  // Create / Edit form toggle & fields
  const [showForm, setShowForm] = useState(false);
  const [editingPlanId, setEditingPlanId] = useState<number | null>(null);
  const [projectId, setProjectId] = useState(
    projects[0] ? String(projects[0].id) : ""
  );
  const [platform, setPlatform] = useState("Instagram");
  const [contentType, setContentType] = useState("Post");
  const [publishDate, setPublishDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [durationPreset, setDurationPreset] = useState("1w");
  const [endDate, setEndDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 6);
    return d.toISOString().slice(0, 10);
  });
  const [leadId, setLeadId] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("Medium");
  const [title, setTitle] = useState("");
  const [captionNotes, setCaptionNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [calMonth, setCalMonth] = useState(() =>
    new Date().toISOString().slice(0, 7)
  );

  const loadPlans = useCallback(async () => {
    try {
      const res = await fetch("/api/content-plans");
      if (res.ok) {
        const data = await res.json();
        setPlans(data.plans || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPlans();
  }, [loadPlans]);

  const assignableUsers = useMemo(
    () => users.filter((u) => u.status === "Active" && u.role !== "SuperAdmin" && u.role !== "Client"),
    [users]
  );

  const filteredPlans = useMemo(() => {
    return plans.filter((p) => {
      if (projectFilter !== "All" && String(p.project_id) !== projectFilter)
        return false;
      if (userFilter !== "All" && String(p.assigned_to) !== userFilter)
        return false;
      return true;
    });
  }, [plans, projectFilter, userFilter]);

  function computeEndDate(start: string, preset: string): string {
    if (!start || preset === "custom") return endDate;
    const weeksMap: Record<string, number> = {
      "1w": 6,
      "2w": 13,
      "3w": 20,
      "4w": 27,
    };
    const addDays = weeksMap[preset] ?? 6;
    const d = new Date(`${start}T00:00:00`);
    d.setDate(d.getDate() + addDays);
    return d.toISOString().slice(0, 10);
  }

  function computeWeekLabel(start: string, end: string): string {
    if (!start || !end) return "1 Week";
    const s = new Date(`${start}T00:00:00`).getTime();
    const e = new Date(`${end}T00:00:00`).getTime();
    const days = Math.max(1, Math.round((e - s) / (1000 * 60 * 60 * 24)) + 1);
    if (days % 7 === 0) {
      const w = days / 7;
      return `${w} ${w === 1 ? "Week" : "Weeks"}`;
    }
    if (days >= 7) {
      const w = Math.ceil(days / 7);
      return `${days} Days (~${w} Weeks)`;
    }
    return `${days} ${days === 1 ? "Day" : "Days"}`;
  }

  function resetForm() {
    setEditingPlanId(null);
    setProjectId(projects[0] ? String(projects[0].id) : "");
    setPlatform("Instagram");
    setContentType("Post");
    const today = new Date().toISOString().slice(0, 10);
    setPublishDate(today);
    setDurationPreset("1w");
    setEndDate(computeEndDate(today, "1w"));
    setLeadId("");
    setAssignedTo("");
    setPriority("Medium");
    setTitle("");
    setCaptionNotes("");
  }

  function startEdit(p: ContentPlanDTO) {
    setEditingPlanId(p.id);
    setProjectId(p.project_id ? String(p.project_id) : "");
    setPlatform(p.platform);
    setContentType(p.content_type);
    setPublishDate(p.publish_date);
    setDurationPreset("custom");
    setEndDate(p.end_date || p.publish_date);
    setLeadId(p.lead_id ? String(p.lead_id) : "");
    setAssignedTo(p.assigned_to ? String(p.assigned_to) : "");
    setPriority(p.priority);
    setTitle(p.title);
    setCaptionNotes(p.caption_notes || "");
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !publishDate) return;
    setSaving(true);
    const weekLabel = computeWeekLabel(publishDate, endDate);
    try {
      const res = await fetch("/api/content-plans", {
        method: editingPlanId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingPlanId || undefined,
          project_id: projectId ? Number(projectId) : null,
          platform,
          content_type: contentType,
          publish_date: publishDate,
          end_date: endDate || publishDate,
          week_label: weekLabel,
          lead_id: leadId ? Number(leadId) : null,
          assigned_to: assignedTo ? Number(assignedTo) : null,
          priority,
          title: title.trim(),
          caption_notes: captionNotes.trim(),
        }),
      });
      if (res.ok) {
        const wasEdit = Boolean(editingPlanId);
        resetForm();
        setShowForm(false);
        await loadPlans();
        onCreated(
          wasEdit
            ? "Content plan and linked task updated!"
            : "Content plan saved and task assigned!"
        );
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(planId: number) {
    if (!confirm("Delete this content plan and its linked task?")) return;
    const res = await fetch(`/api/content-plans?id=${planId}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await loadPlans();
      onCreated("Content plan deleted.");
    }
  }

  // Calendar grid helpers
  const calendarDays = useMemo(() => {
    const [yStr, mStr] = calMonth.split("-");
    const year = Number(yStr);
    const monthIdx = Number(mStr) - 1;
    const firstDay = new Date(year, monthIdx, 1).getDay();
    const totalDays = new Date(year, monthIdx + 1, 0).getDate();
    const cells: { day: number | null; dateStr: string }[] = [];
    for (let i = 0; i < firstDay; i++) cells.push({ day: null, dateStr: "" });
    for (let d = 1; d <= totalDays; d++) {
      const dd = String(d).padStart(2, "0");
      cells.push({ day: d, dateStr: `${calMonth}-${dd}` });
    }
    return cells;
  }, [calMonth]);

  return (
    <div className="space-y-4">
      {/* Header Card */}
      <div className="bg-white rounded-xl border border-slate-200 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <PenTool className="w-5 h-5 text-[#0263b7]" />
            Content Plan
          </h2>
          <p className="text-xs text-slate-500">
            Create a content plan and assign it to a team member — it
            automatically appears on the Tasks page.
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => {
              if (showForm && !editingPlanId) {
                setShowForm(false);
              } else {
                resetForm();
                setShowForm(true);
              }
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0263b7] hover:bg-[#025197] text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            New Content Plan
          </button>
        )}
      </div>

      {/* Create Content Plan Card (collapsible, matching screenshot 2) */}
      {isAdmin && showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl border border-slate-200 p-5 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Client / Project
              </label>
              <select
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
              >
                <option value="">No Project</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Platform
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
              >
                <option value="Instagram">Instagram</option>
                <option value="TikTok">TikTok</option>
                <option value="Facebook">Facebook</option>
                <option value="YouTube">YouTube</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Content Type
              </label>
              <select
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
              >
                <option value="Post">Post</option>
                <option value="Reel">Reel</option>
                <option value="Carousel">Carousel</option>
                <option value="Story">Story</option>
                <option value="Video">Video</option>
                <option value="Ad">Ad</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Start Date *
              </label>
              <input
                type="date"
                required
                value={publishDate}
                onChange={(e) => {
                  const val = e.target.value;
                  setPublishDate(val);
                  if (durationPreset !== "custom") {
                    setEndDate(computeEndDate(val, durationPreset));
                  }
                }}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Duration (Weeks)
              </label>
              <select
                value={durationPreset}
                onChange={(e) => {
                  const preset = e.target.value;
                  setDurationPreset(preset);
                  if (preset !== "custom") {
                    setEndDate(computeEndDate(publishDate, preset));
                  }
                }}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
              >
                <option value="1w">1 Week</option>
                <option value="2w">2 Weeks</option>
                <option value="3w">3 Weeks</option>
                <option value="4w">4 Weeks</option>
                <option value="custom">Custom End Date</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                End Date *
              </label>
              <input
                type="date"
                required
                min={publishDate}
                value={endDate}
                onChange={(e) => {
                  setDurationPreset("custom");
                  setEndDate(e.target.value);
                }}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Content Lead
              </label>
              <select
                value={leadId}
                onChange={(e) => setLeadId(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
              >
                <option value="">No Lead Selected</option>
                {users
                  .filter((u) => u.status === "Active")
                  .map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.role})
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Assign To
              </label>
              <select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
              >
                <option value="">Unassigned</option>
                {assignableUsers.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.department || "Operations"})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
              >
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="sm:col-span-3">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Content Idea / Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. 5 Deals Carousel - New Year Offer"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Caption / Notes
            </label>
            <textarea
              rows={2}
              value={captionNotes}
              onChange={(e) => setCaptionNotes(e.target.value)}
              placeholder="Caption, hashtags, reference link..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5">
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-lg bg-[#0263b7] hover:bg-[#025197] disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
              >
                {saving
                  ? "Saving..."
                  : editingPlanId
                    ? "Save Changes"
                    : "Save Plan & Assign Task"}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setShowForm(false);
                }}
                className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
            </div>
            <span className="px-3 py-1 rounded-full bg-blue-50 text-[#0263b7] border border-blue-200 text-xs font-semibold">
              Schedule: {publishDate} → {endDate} (
              {computeWeekLabel(publishDate, endDate)})
            </span>
          </div>
        </form>
      )}

      {/* List / Calendar Controls & Content */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
            <button
              onClick={() => setViewMode("list")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                viewMode === "list"
                  ? "bg-[#0263b7] text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <List className="w-3.5 h-3.5" />
              List
            </button>
            <button
              onClick={() => setViewMode("calendar")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                viewMode === "calendar"
                  ? "bg-[#0263b7] text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              Calendar
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {viewMode === "calendar" && (
              <input
                type="month"
                value={calMonth}
                onChange={(e) => setCalMonth(e.target.value)}
                className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
              />
            )}
            <select
              value={projectFilter}
              onChange={(e) => setProjectFilter(e.target.value)}
              className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
            >
              <option value="All">All Projects</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            {isAdmin && (
              <select
                value={userFilter}
                onChange={(e) => setUserFilter(e.target.value)}
                className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
              >
                <option value="All">All Users</option>
                {assignableUsers.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* LIST VIEW */}
        {viewMode === "list" ? (
          loading ? (
            <p className="py-8 text-center text-xs text-slate-500">
              Loading content plans...
            </p>
          ) : filteredPlans.length === 0 ? (
            <p className="py-10 text-center text-xs text-slate-500">
              No content plans yet.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#0263b7] text-white font-bold uppercase tracking-wider">
                    <th className="px-4 py-3">Schedule / Weeks</th>
                    <th className="px-4 py-3">Content Idea</th>
                    <th className="px-4 py-3">Project</th>
                    <th className="px-4 py-3">Platform</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Content Lead</th>
                    <th className="px-4 py-3">Assigned To</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPlans.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                        <div className="font-medium text-slate-800">
                          {p.publish_date}
                          {p.end_date && p.end_date !== p.publish_date
                            ? ` → ${p.end_date}`
                            : ""}
                        </div>
                        {p.week_label && (
                          <span className="inline-block mt-0.5 px-2 py-0.5 rounded bg-blue-50 text-[#0263b7] text-[10px] font-semibold">
                            {p.week_label}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-900">
                        {p.task_id ? (
                          <button
                            onClick={() => onOpenTask(p.task_id!)}
                            className="hover:text-[#0263b7] text-left cursor-pointer"
                          >
                            {p.title}
                          </button>
                        ) : (
                          p.title
                        )}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {p.project_name || "General"}
                      </td>
                      <td className="px-4 py-3 text-slate-700">{p.platform}</td>
                      <td className="px-4 py-3 text-slate-700">
                        {p.content_type}
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-700">
                        {p.lead_name || "—"}
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-800">
                        {p.assignee_name || "Unassigned"}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={p.status} />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          {p.task_id && (
                            <button
                              onClick={() => onOpenTask(p.task_id!)}
                              title="Open Linked Task"
                              className="p-1.5 rounded bg-blue-50 text-[#0263b7] hover:bg-blue-100 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {isAdmin && (
                            <>
                              <button
                                onClick={() => startEdit(p)}
                                title="Edit Content Plan"
                                className="p-1.5 rounded bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDelete(p.id)}
                                title="Delete Content Plan"
                                className="p-1.5 rounded bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : (
          /* CALENDAR VIEW */
          <div className="grid grid-cols-7 gap-2 text-xs">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div
                key={d}
                className="text-center font-bold text-slate-500 py-1.5 bg-slate-50 rounded"
              >
                {d}
              </div>
            ))}
            {calendarDays.map((cell, idx) => {
              if (!cell.day) {
                return <div key={idx} className="min-h-[84px] bg-slate-50/40 rounded-lg" />;
              }
              const dayPlans = filteredPlans.filter(
                (p) => p.publish_date === cell.dateStr
              );
              return (
                <div
                  key={cell.dateStr}
                  className="min-h-[84px] border border-slate-200 rounded-lg p-1.5 space-y-1 bg-white"
                >
                  <span className="text-[11px] font-bold text-slate-500">
                    {cell.day}
                  </span>
                  {dayPlans.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => p.task_id && onOpenTask(p.task_id)}
                      className="w-full text-left px-1.5 py-1 rounded bg-blue-50 hover:bg-blue-100 text-[#0263b7] text-[10px] font-semibold truncate block cursor-pointer"
                      title={`${p.title} (${p.platform} • ${p.content_type})`}
                    >
                      {p.platform}: {p.title}
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
