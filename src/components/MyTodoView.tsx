"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlarmClock, CalendarDays, Check, CheckCheck, Circle, Edit3, ListTodo, Plus, RotateCcw, Star, Trash2, Users } from "lucide-react";

const LEAD_STAGES = [
  "New lead",
  "Lead in discussion",
  "Lead proposal",
  "Meeting",
  "Lead follow up",
] as const;

const TODO_STATUS_OPTIONS = ["Pending", "In Progress", "Paused", "Done"] as const;
type TodoStatusOption = (typeof TODO_STATUS_OPTIONS)[number];

interface TodoItem {
  id: number;
  user_id?: number;
  owner_name?: string;
  title: string;
  due_date: string | null;
  completed_at: string | null;
  category: string;
  status?: TodoStatusOption;
  notes?: string | null;
  mentioned_user_id?: number | null;
  mentioned_user_name?: string | null;
  created_at: string;
}

interface MentionableUser {
  id: number;
  name: string;
  role: string;
  department: string | null;
}

interface MyTodoViewProps {
  currentUserId?: number;
}

type TodoFilter =
  | "All"
  | "Today"
  | "Upcoming"
  | "Pending"
  | "In Progress"
  | "Paused"
  | "Done"
  | "General"
  | "All Leads"
  | "New lead"
  | "Lead in discussion"
  | "Lead proposal"
  | "Meeting"
  | "Lead follow up";

function getEffectiveStatus(todo: TodoItem): TodoStatusOption {
  if (todo.completed_at) return "Done";
  if (todo.status && TODO_STATUS_OPTIONS.includes(todo.status)) return todo.status;
  return "Pending";
}

function statusSelectStyle(status: TodoStatusOption): string {
  if (status === "Done") return "border-emerald-200 bg-emerald-50 text-emerald-700";
  if (status === "In Progress") return "border-sky-200 bg-sky-50 text-sky-700";
  if (status === "Paused") return "border-amber-200 bg-amber-50 text-amber-700";
  return "border-slate-200 bg-slate-50 text-slate-700";
}

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function displayDate(value: string) {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("en-PK", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(date);
}

export default function MyTodoView({ currentUserId }: MyTodoViewProps) {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [mentionableUsers, setMentionableUsers] = useState<MentionableUser[]>([]);
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [leadStage, setLeadStage] = useState<string>("New lead");
  const [mentionedUserId, setMentionedUserId] = useState<string>("");
  const [mainTab, setMainTab] = useState<"mytodo" | "leads" | "important">("mytodo");
  const [filter, setFilter] = useState<TodoFilter>("All");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editingTodoId, setEditingTodoId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [editCategory, setEditCategory] = useState("General");
  const [editDueDate, setEditDueDate] = useState("");
  const [editMentionedUserId, setEditMentionedUserId] = useState<string>("");
  const today = localDateKey();

  const loadTodos = useCallback(async () => {
    try {
      const response = await fetch("/api/personal-todos");
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load todos.");
      setTodos(data.todos || []);
      setMentionableUsers(data.mentionableUsers || []);
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load todos.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const response = await fetch("/api/personal-todos");
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not load todos.");
        if (active) {
          setTodos(data.todos || []);
          setMentionableUsers(data.mentionableUsers || []);
          setError("");
        }
      } catch (cause) {
        if (active) {
          setError(cause instanceof Error ? cause.message : "Could not load todos.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    void init();
    return () => {
      active = false;
    };
  }, []);

  const counts = useMemo(() => {
    const isGeneral = (t: TodoItem) => !t.category || t.category === "General";
    const isImportant = (t: TodoItem) => t.category === "Important";
    const isLead = (t: TodoItem) => LEAD_STAGES.includes(t.category as (typeof LEAD_STAGES)[number]);
    const tabMatcher = mainTab === "important" ? isImportant : isGeneral;

    return {
      All: todos.filter(tabMatcher).length,
      Today: todos.filter((t) => tabMatcher(t) && !t.completed_at && t.due_date === today).length,
      Upcoming: todos.filter((t) => tabMatcher(t) && !t.completed_at && t.due_date && t.due_date > today).length,
      Pending: todos.filter((t) => tabMatcher(t) && getEffectiveStatus(t) === "Pending").length,
      "In Progress": todos.filter((t) => tabMatcher(t) && getEffectiveStatus(t) === "In Progress").length,
      Paused: todos.filter((t) => tabMatcher(t) && getEffectiveStatus(t) === "Paused").length,
      Done: todos.filter((t) => tabMatcher(t) && Boolean(t.completed_at)).length,
      General: todos.filter(isGeneral).length,
      Important: todos.filter(isImportant).length,
      "All Leads": todos.filter(isLead).length,
      "New lead": todos.filter((todo) => todo.category === "New lead").length,
      "Lead in discussion": todos.filter((todo) => todo.category === "Lead in discussion").length,
      "Lead proposal": todos.filter((todo) => todo.category === "Lead proposal").length,
      Meeting: todos.filter((todo) => todo.category === "Meeting").length,
      "Lead follow up": todos.filter((todo) => todo.category === "Lead follow up").length,
    };
  }, [todos, today, mainTab]);

  const visibleTodos = useMemo(() => todos.filter((todo) => {
    const isLeadCat = LEAD_STAGES.includes(todo.category as (typeof LEAD_STAGES)[number]);
    const isImportantCat = todo.category === "Important";
    if (mainTab === "mytodo") {
      if (isLeadCat || isImportantCat) return false;
      if (filter === "Done") return Boolean(todo.completed_at);
      if (filter === "Pending" || filter === "In Progress" || filter === "Paused") {
        return getEffectiveStatus(todo) === filter;
      }
      if (filter === "Today") return !todo.completed_at && todo.due_date === today;
      if (filter === "Upcoming") return !todo.completed_at && Boolean(todo.due_date && todo.due_date > today);
      return true;
    } else if (mainTab === "important") {
      if (!isImportantCat) return false;
      if (filter === "Done") return Boolean(todo.completed_at);
      if (filter === "Pending" || filter === "In Progress" || filter === "Paused") {
        return getEffectiveStatus(todo) === filter;
      }
      if (filter === "Today") return !todo.completed_at && todo.due_date === today;
      if (filter === "Upcoming") return !todo.completed_at && Boolean(todo.due_date && todo.due_date > today);
      return true;
    } else {
      if (!isLeadCat) return false;
      if (filter === "All Leads") return true;
      return todo.category === filter;
    }
  }), [todos, mainTab, filter, today]);

  const groups = useMemo(() => {
    const grouped = new Map<string, TodoItem[]>();
    for (const todo of visibleTodos) {
      let key: string;
      if (filter === "Done") key = "Completed";
      else if (!todo.due_date) key = "No due date";
      else if (!todo.completed_at && todo.due_date < today) key = `Overdue · ${todo.due_date}`;
      else key = todo.due_date;
      grouped.set(key, [...(grouped.get(key) || []), todo]);
    }
    return [...grouped.entries()].sort(([a], [b]) => {
      if (a === "Completed") return 1;
      if (b === "Completed") return -1;
      if (a === "No due date") return 1;
      if (b === "No due date") return -1;
      return a.localeCompare(b);
    });
  }, [visibleTodos, filter, today]);

  async function addTodo(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    setError("");
    const targetCategory =
      mainTab === "mytodo"
        ? "General"
        : mainTab === "important"
          ? "Important"
          : LEAD_STAGES.includes(filter as (typeof LEAD_STAGES)[number])
            ? filter
            : leadStage;
    try {
      const response = await fetch("/api/personal-todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          notes: notes.trim() || null,
          due_date: dueDate || null,
          category: targetCategory,
          mentioned_user_id: mainTab === "important" && mentionedUserId ? Number(mentionedUserId) : null,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not add todo.");
      setTitle("");
      setNotes("");
      setDueDate("");
      setMentionedUserId("");
      await loadTodos();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not add todo.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleTodo(todo: TodoItem) {
    setError("");
    try {
      const response = await fetch("/api/personal-todos", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: todo.id, completed: !todo.completed_at }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not update todo.");
      await loadTodos();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update todo.");
    }
  }

  async function updateTodoStatus(todo: TodoItem, nextStatus: TodoStatusOption) {
    setError("");
    try {
      const response = await fetch("/api/personal-todos", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: todo.id, status: nextStatus }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not update status.");
      await loadTodos();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update status.");
    }
  }

  async function deleteTodo(id: number) {
    setError("");
    try {
      const response = await fetch(`/api/personal-todos?id=${id}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not delete todo.");
      setTodos((current) => current.filter((todo) => todo.id !== id));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not delete todo.");
    }
  }

  async function saveEditTodo(id: number) {
    if (!editTitle.trim()) return;
    setError("");
    try {
      const response = await fetch("/api/personal-todos", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          title: editTitle.trim(),
          notes: editNotes.trim() || null,
          category: editCategory,
          due_date: editDueDate || null,
          ...(mainTab === "important"
            ? { mentioned_user_id: editMentionedUserId ? Number(editMentionedUserId) : null }
            : {}),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not update todo.");
      setEditingTodoId(null);
      await loadTodos();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update todo.");
    }
  }

  const mytodoFilterItems: TodoFilter[] = ["All", "Today", "Upcoming", "Pending", "In Progress", "Paused", "Done"];
  const leadsFilterItems: TodoFilter[] = ["All Leads", "New lead", "Lead in discussion", "Lead proposal", "Meeting", "Lead follow up"];
  const currentFilters = mainTab === "leads" ? leadsFilterItems : mytodoFilterItems;

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5">
      <header className="rounded-2xl bg-gradient-to-r from-[#075985] via-[#0369a1] to-[#0284c7] px-6 py-6 text-white shadow-sm sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white/15 p-2.5">
              {mainTab === "leads" ? (
                <Users className="h-6 w-6" />
              ) : mainTab === "important" ? (
                <Star className="h-6 w-6" />
              ) : (
                <ListTodo className="h-6 w-6" />
              )}
            </div>
            <div>
              <h1 className="text-2xl font-bold">
                {mainTab === "leads" ? "Leads" : mainTab === "important" ? "Important" : "My Todo"}
              </h1>
              <p className="mt-1 text-sm text-sky-100">
                {mainTab === "leads"
                  ? "Track your leads, stages, meetings, and follow-ups."
                  : mainTab === "important"
                    ? "Priority tasks & shared items — mention anyone to send it to them."
                    : "Your personal checklist, organized by due date."}
              </p>
            </div>
          </div>

          <div className="inline-flex flex-wrap self-start rounded-xl bg-white/15 p-1 backdrop-blur-xs gap-1">
            <button
              type="button"
              onClick={() => {
                setMainTab("mytodo");
                setFilter("All");
                setEditingTodoId(null);
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
                mainTab === "mytodo" ? "bg-white text-sky-800 shadow-xs" : "text-white/90 hover:bg-white/10"
              }`}
            >
              <ListTodo className="h-3.5 w-3.5" />
              My Todo ({counts.General})
            </button>
            <button
              type="button"
              onClick={() => {
                setMainTab("leads");
                setFilter("All Leads");
                setEditingTodoId(null);
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
                mainTab === "leads" ? "bg-white text-sky-800 shadow-xs" : "text-white/90 hover:bg-white/10"
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              Leads ({counts["All Leads"]})
            </button>
            <button
              type="button"
              onClick={() => {
                setMainTab("important");
                setFilter("All");
                setEditingTodoId(null);
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
                mainTab === "important" ? "bg-white text-amber-700 shadow-xs" : "text-white/90 hover:bg-white/10"
              }`}
            >
              <Star className="h-3.5 w-3.5" />
              Important ({counts.Important})
            </button>
          </div>
        </div>
      </header>

      {error && <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <form
          onSubmit={addTodo}
          className={`grid gap-3 ${
            mainTab === "leads"
              ? "md:grid-cols-[minmax(0,1fr)_180px_170px_auto]"
              : mainTab === "important"
                ? "md:grid-cols-[minmax(0,1fr)_190px_170px_auto]"
                : "md:grid-cols-[minmax(0,1fr)_180px_auto]"
          }`}
        >
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={500}
            required
            aria-label={mainTab === "leads" ? "Lead description" : mainTab === "important" ? "Important task description" : "Todo description"}
            placeholder={
              mainTab === "leads"
                ? "What is the lead update?"
                : mainTab === "important"
                  ? "Add important discussion, note, or task (or @Name to mention)..."
                  : "What do you need to do?"
            }
            className="min-w-0 rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
          {mainTab === "leads" && (
            <select
              value={LEAD_STAGES.includes(filter as (typeof LEAD_STAGES)[number]) ? filter : leadStage}
              onChange={(e) => setLeadStage(e.target.value)}
              aria-label="Lead stage"
              className="rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            >
              {LEAD_STAGES.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>
          )}
          {mainTab === "important" && (
            <select
              value={mentionedUserId}
              onChange={(e) => setMentionedUserId(e.target.value)}
              aria-label="Mention user"
              className="rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            >
              <option value="">@ Mention user (optional)</option>
              {mentionableUsers
                .filter((u) => u.id !== currentUserId)
                .map((u) => (
                  <option key={u.id} value={String(u.id)}>
                    @{u.name}
                  </option>
                ))}
            </select>
          )}
          <label className="relative">
            <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="date"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
              aria-label={mainTab === "leads" ? "Follow-up date" : "Todo due date"}
              className="w-full rounded-xl border border-slate-300 py-3 pl-9 pr-3 text-sm text-slate-700 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            />
          </label>
          <button type="submit" disabled={saving || !title.trim()} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0871bd] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#055b98] disabled:cursor-not-allowed disabled:opacity-50">
            <Plus className="h-4 w-4" />{saving ? "Adding..." : mainTab === "leads" ? "Add Lead" : mainTab === "important" ? "Add Important" : "Add Todo"}
          </button>
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            maxLength={2000}
            rows={2}
            aria-label="Notes"
            placeholder="Write notes or discussion details (optional)..."
            className="md:col-span-full w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs text-slate-700 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-100"
          />
        </form>
      </section>

      {/* Scrollable / Moveable Horizontal Filter Chips */}
      <div className="flex overflow-x-auto flex-nowrap gap-2 pb-1 scrollbar-none items-center">
        {currentFilters.map((item) => (
          <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition ${filter === item ? "border-sky-700 bg-sky-700 text-white shadow-sm" : "border-slate-200 bg-white text-slate-600 hover:border-sky-200 hover:bg-sky-50"}`}>
            {item} <span className={filter === item ? "text-sky-100" : "text-slate-400"}>({counts[item]})</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center text-sm text-slate-500">Loading your todos...</div>
      ) : groups.length ? (
        <div className="space-y-4">
          {groups.map(([group, items]) => {
            const dateGroup = /^\d{4}-\d{2}-\d{2}$/.test(group);
            const isOverdue = group.startsWith("Overdue");
            return (
              <section key={group} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <header className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-5 py-3">
                  <h2 className={`flex items-center gap-2 text-sm font-bold ${isOverdue ? "text-rose-700" : "text-slate-800"}`}>
                    {group === "Completed" ? <CheckCheck className="h-4 w-4 text-emerald-600" /> : <CalendarDays className="h-4 w-4 text-sky-700" />}
                    {dateGroup ? displayDate(group) : isOverdue ? `Overdue · ${displayDate(group.slice(-10))}` : group}
                  </h2>
                  <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-500">{items.length}</span>
                </header>
                <ul className="divide-y divide-slate-100">
                  {items.map((todo) => {
                    const effectiveStatus = getEffectiveStatus(todo);
                    const done = effectiveStatus === "Done";
                    const isEditing = editingTodoId === todo.id;
                    return (
                      <li key={todo.id} className="group flex items-center gap-3 px-5 py-3.5 transition hover:bg-slate-50/70">
                        <button type="button" aria-label={done ? "Mark todo as not done" : "Mark todo as done"} onClick={() => void toggleTodo(todo)} className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition ${done ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-300 text-transparent hover:border-sky-500"}`}>
                          {done ? <Check className="h-3.5 w-3.5" /> : <Circle className="h-2 w-2 fill-current" />}
                        </button>
                        {isEditing ? (
                          <div className="flex flex-1 flex-wrap items-center gap-2 py-1">
                            <input
                              type="text"
                              value={editTitle}
                              onChange={(e) => setEditTitle(e.target.value)}
                              className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm outline-none focus:border-sky-500"
                              placeholder="Todo title"
                            />
                            {mainTab === "leads" && (
                              <select
                                value={editCategory}
                                onChange={(e) => setEditCategory(e.target.value)}
                                className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs text-slate-700 bg-white"
                              >
                                {LEAD_STAGES.map((stage) => (
                                  <option key={stage} value={stage}>
                                    {stage}
                                  </option>
                                ))}
                              </select>
                            )}
                            {mainTab === "important" && (
                              <select
                                value={editMentionedUserId}
                                onChange={(e) => setEditMentionedUserId(e.target.value)}
                                className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs text-slate-700 bg-white"
                              >
                                <option value="">No mention</option>
                                {mentionableUsers
                                  .filter((u) => u.id !== currentUserId)
                                  .map((u) => (
                                    <option key={u.id} value={String(u.id)}>
                                      @{u.name}
                                    </option>
                                  ))}
                              </select>
                            )}
                            <input
                              type="date"
                              value={editDueDate}
                              onChange={(e) => setEditDueDate(e.target.value)}
                              className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs text-slate-700"
                            />
                            <button
                              type="button"
                              onClick={() => void saveEditTodo(todo.id)}
                              className="rounded-lg bg-sky-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-800"
                            >
                              Save
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingTodoId(null)}
                              className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                            >
                              Cancel
                            </button>
                            <textarea
                              value={editNotes}
                              onChange={(e) => setEditNotes(e.target.value)}
                              maxLength={2000}
                              rows={2}
                              placeholder="Notes (optional)..."
                              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-700 outline-none focus:border-sky-500"
                            />
                          </div>
                        ) : (
                          <>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <p className={`break-words text-sm font-medium ${done ? "text-slate-400 line-through" : "text-slate-800"}`}>{todo.title}</p>
                                {todo.category && todo.category !== "General" && (
                                  <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-sky-700">{todo.category}</span>
                                )}
                                {todo.mentioned_user_name && (
                                  <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                                    @{todo.mentioned_user_name}
                                  </span>
                                )}
                                {currentUserId && todo.user_id && todo.user_id !== currentUserId && todo.owner_name && (
                                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                                    From {todo.owner_name}
                                  </span>
                                )}
                              </div>
                              {todo.notes && (
                                <p className="mt-1.5 whitespace-pre-wrap rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600 border border-slate-100">
                                  {todo.notes}
                                </p>
                              )}
                              <p className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-400">
                                <AlarmClock className="h-3 w-3" />
                                {todo.due_date ? `Due ${displayDate(todo.due_date)}` : `Added ${new Intl.DateTimeFormat("en-PK", { dateStyle: "medium" }).format(new Date(todo.created_at.replace(" ", "T")))}`}
                              </p>
                            </div>
                            <select
                              value={effectiveStatus}
                              onChange={(e) => void updateTodoStatus(todo, e.target.value as TodoStatusOption)}
                              aria-label="Todo status"
                              className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold outline-none transition cursor-pointer ${statusSelectStyle(effectiveStatus)}`}
                            >
                              {TODO_STATUS_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={() => void toggleTodo(todo)}
                              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-2 text-[11px] font-semibold transition ${done ? "text-slate-500 hover:bg-slate-100" : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"}`}
                            >
                              {done ? <RotateCcw className="h-3.5 w-3.5" /> : <CheckCheck className="h-3.5 w-3.5" />}
                              {done ? "Undo" : "Mark complete"}
                            </button>
                            <button
                              type="button"
                              aria-label="Edit todo"
                              onClick={() => {
                                setEditingTodoId(todo.id);
                                setEditTitle(todo.title);
                                setEditNotes(todo.notes || "");
                                setEditCategory(todo.category || "General");
                                setEditDueDate(todo.due_date || "");
                                setEditMentionedUserId(todo.mentioned_user_id ? String(todo.mentioned_user_id) : "");
                              }}
                              className="rounded-lg p-2 text-slate-300 opacity-100 transition hover:bg-sky-50 hover:text-sky-600 sm:opacity-0 sm:group-hover:opacity-100"
                            >
                              <Edit3 className="h-4 w-4" />
                            </button>
                            {(!currentUserId || !todo.user_id || todo.user_id === currentUserId) && (
                              <button type="button" aria-label="Delete todo" onClick={() => void deleteTodo(todo.id)} className="rounded-lg p-2 text-slate-300 opacity-100 transition hover:bg-rose-50 hover:text-rose-600 sm:opacity-0 sm:group-hover:opacity-100">
                                <Trash2 className="h-4 w-4" />
                              </button>
                            )}
                          </>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center shadow-sm">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-sky-50 text-sky-700">
            {mainTab === "leads" ? (
              <Users className="h-6 w-6" />
            ) : mainTab === "important" ? (
              <Star className="h-6 w-6 text-amber-500" />
            ) : (
              <ListTodo className="h-6 w-6" />
            )}
          </div>
          <h2 className="mt-3 font-semibold text-slate-800">
            {mainTab === "leads"
              ? filter === "All Leads"
                ? "No leads added yet"
                : `No ${filter.toLowerCase()} leads`
              : mainTab === "important"
                ? filter === "All"
                  ? "No important items yet"
                  : `No ${filter.toLowerCase()} important items`
                : filter === "All"
                  ? "Your todo list is clear"
                  : `No ${filter.toLowerCase()} todos`}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {mainTab === "leads"
              ? "Add a lead above, choose its stage, and set a follow-up date."
              : mainTab === "important"
                ? "Add an important task above and optionally @mention a teammate to share it."
                : filter === "All"
                  ? "Add a todo above and choose a due date to keep your day organized."
                  : "Try another filter or add a new todo above."}
          </p>
        </div>
      )}
    </div>
  );
}
