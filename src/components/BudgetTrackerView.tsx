"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Banknote, CircleAlert, FolderKanban, Pencil, PiggyBank, Save, Search, Trash2, TrendingUp } from "lucide-react";

interface BudgetRow {
  project_id: number;
  project_name: string;
  service_name: string;
  budget_id: number | null;
  budget_amount: number | null;
  spent_amount: number | null;
  currency: string;
  notes: string | null;
  updated_at: string | null;
  updated_by_name: string | null;
}

function money(value: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `${currency} ${value.toLocaleString("en-PK")}`;
  }
}

export default function BudgetTrackerView({ canManage }: { canManage: boolean }) {
  const [budgets, setBudgets] = useState<BudgetRow[]>([]);
  const [projectId, setProjectId] = useState("");
  const [serviceName, setServiceName] = useState("General");
  const [budgetAmount, setBudgetAmount] = useState("");
  const [spentAmount, setSpentAmount] = useState("");
  const [currency, setCurrency] = useState("PKR");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingKey, setDeletingKey] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "set" | "missing" | "over">("all");

  const loadBudgets = useCallback(async () => {
    try {
      const response = await fetch("/api/budgets");
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load project budgets.");
      setBudgets(data.budgets || []);
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load project budgets.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadBudgets();
  }, [loadBudgets]);

  const selectedRow = budgets.find((row) => String(row.project_id) === projectId && row.service_name.toLowerCase() === serviceName.trim().toLowerCase());
  const projectCount = new Set(budgets.map((row) => row.project_id)).size;
  const configuredCount = budgets.filter((row) => row.budget_id !== null).length;
  const overBudgetCount = budgets.filter((row) =>
    row.budget_id !== null && Number(row.spent_amount) > Number(row.budget_amount)
  ).length;
  const filteredBudgets = budgets.filter((row) => {
    const queryMatches = row.project_name.toLowerCase().includes(search.trim().toLowerCase());
    const over = row.budget_id !== null && Number(row.spent_amount) > Number(row.budget_amount);
    const filterMatches = filter === "all" || (filter === "set" && row.budget_id !== null) || (filter === "missing" && row.budget_id === null) || (filter === "over" && over);
    return queryMatches && filterMatches;
  });

  function selectProject(value: string, service = "General") {
    setProjectId(value);
    setServiceName(service);
    setSuccess("");
    const row = budgets.find((item) => String(item.project_id) === value && item.service_name.toLowerCase() === service.trim().toLowerCase());
    setBudgetAmount(row?.budget_amount === null || row?.budget_amount === undefined ? "" : String(row.budget_amount));
    setSpentAmount(row?.spent_amount === null || row?.spent_amount === undefined ? "" : String(row.spent_amount));
    setCurrency(row?.currency || "PKR");
    setNotes(row?.notes || "");
  }

  async function saveBudget(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      const response = await fetch("/api/budgets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project_id: Number(projectId),
          service_name: serviceName,
          budget_amount: Number(budgetAmount),
          spent_amount: Number(spentAmount),
          currency,
          notes,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save budget.");
      setSuccess("Project budget saved.");
      await loadBudgets();
      selectProject(projectId, serviceName);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save budget.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteBudget(row: BudgetRow) {
    if (!window.confirm(`Delete the ${row.service_name} budget for ${row.project_name}?`)) return;
    const key = `${row.project_id}:${row.service_name}`;
    setDeletingKey(key);
    setError("");
    setSuccess("");
    try {
      const response = await fetch("/api/budgets", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ project_id: row.project_id, service_name: row.service_name }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not delete service budget.");
      if (projectId === String(row.project_id) && serviceName.toLowerCase() === row.service_name.toLowerCase()) {
        setBudgetAmount("");
        setSpentAmount("");
        setNotes("");
      }
      setSuccess(`${row.service_name} budget deleted.`);
      await loadBudgets();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not delete service budget.");
    } finally {
      setDeletingKey("");
    }
  }

  const summary = useMemo(() => [
    { label: "Projects", value: projectCount, icon: <FolderKanban className="h-4 w-4" />, tone: "text-sky-700 bg-sky-50" },
    { label: "Services Budgeted", value: configuredCount, icon: <PiggyBank className="h-4 w-4" />, tone: "text-emerald-700 bg-emerald-50" },
    { label: "Over Budget Services", value: overBudgetCount, icon: <CircleAlert className="h-4 w-4" />, tone: overBudgetCount ? "text-rose-700 bg-rose-50" : "text-slate-600 bg-slate-100" },
  ], [projectCount, configuredCount, overBudgetCount]);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5">
      <header className="rounded-2xl bg-gradient-to-r from-[#075985] via-[#0369a1] to-[#0284c7] px-6 py-6 text-white shadow-sm sm:px-8">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-white/15 p-2.5"><Banknote className="h-6 w-6" /></div>
          <div>
            <h1 className="text-2xl font-bold">Budget Tracker</h1>
            <p className="mt-1 text-sm text-sky-100">Track project budgets, actual spend, and remaining funds.</p>
          </div>
        </div>
      </header>

      {error && <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
      {success && <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</p>}

      <div className="grid gap-3 sm:grid-cols-3">
        {summary.map((item) => (
          <article key={item.label} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <span className={`grid h-10 w-10 place-items-center rounded-xl ${item.tone}`}>{item.icon}</span>
            <div><p className="text-xs font-medium text-slate-500">{item.label}</p><p className="mt-0.5 text-xl font-bold text-slate-900">{item.value}</p></div>
          </article>
        ))}
      </div>

      {canManage && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2"><TrendingUp className="h-5 w-5 text-[#0871bd]" /><h2 className="font-bold text-slate-900">Set or Update Service Budget</h2></div>
          <form onSubmit={saveBudget} className="grid gap-3 md:grid-cols-2 xl:grid-cols-7">
            <label className="text-xs font-semibold text-slate-600 xl:col-span-2">Project
              <select required value={projectId} onChange={(event) => selectProject(event.target.value, "General")} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal text-slate-800">
                <option value="">Select project</option>
                {budgets.map((row) => <option key={row.project_id} value={row.project_id}>{row.project_name}</option>)}
              </select>
            </label>
            <label className="text-xs font-semibold text-slate-600">Service
              <input required list="budget-service-options" value={serviceName} onChange={(event) => setServiceName(event.target.value)} maxLength={120} placeholder="e.g. Social Media" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-normal" />
              <datalist id="budget-service-options">{["General", "Social Media Management", "Performance Marketing", "SEO", "Website Development", "Content Creation", "Graphic Design", "Video Editing", ...budgets.map((row) => row.service_name)].filter((value, index, values) => values.indexOf(value) === index).map((value) => <option key={value} value={value} />)}</datalist>
            </label>
            <label className="text-xs font-semibold text-slate-600">Budget amount
              <input required min="0" step="0.01" type="number" value={budgetAmount} onChange={(event) => setBudgetAmount(event.target.value)} placeholder="0.00" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-normal" />
            </label>
            <label className="text-xs font-semibold text-slate-600">Amount spent
              <input required min="0" step="0.01" type="number" value={spentAmount} onChange={(event) => setSpentAmount(event.target.value)} placeholder="0.00" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-normal" />
            </label>
            <label className="text-xs font-semibold text-slate-600">Currency
              <select value={currency} onChange={(event) => setCurrency(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal">
                {["PKR", "USD", "AED", "GBP", "EUR", "SAR"].map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
            <label className="text-xs font-semibold text-slate-600 xl:col-span-5">Notes
              <input value={notes} onChange={(event) => setNotes(event.target.value)} maxLength={2000} placeholder="Optional budget details or context" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-normal" />
            </label>
            <div className="flex items-end xl:col-span-2">
              <button type="submit" disabled={saving || !projectId} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0871bd] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#055b98] disabled:cursor-not-allowed disabled:opacity-50"><Save className="h-4 w-4" />{saving ? "Saving..." : selectedRow?.budget_id ? "Update Budget" : "Save Budget"}</button>
            </div>
          </form>
        </section>
      )}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h2 className="font-bold text-slate-900">Service Budgets by Project</h2><p className="mt-1 text-xs text-slate-500">{canManage ? "Each service has its own budget, spend, and remaining amount." : "Budget details for your assigned projects."}</p></div>
            {canManage && <label className="relative block w-full sm:w-72"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search projects..." className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-sky-500" /></label>}
          </div>
          {canManage && <div className="mt-4 flex flex-wrap gap-2">{([ ["all", `All services (${budgets.length})`], ["set", `Budget set (${configuredCount})`], ["missing", `Not set (${budgets.filter((row) => row.budget_id === null).length})`], ["over", `Over budget (${overBudgetCount})`] ] as const).map(([key, label]) => <button key={key} type="button" onClick={() => setFilter(key)} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${filter === key ? "bg-sky-700 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{label}</button>)}</div>}
        </div>
        {loading ? <p className="px-5 py-12 text-center text-sm text-slate-500">Loading budgets...</p> : budgets.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] text-left text-sm">
              <thead className="bg-slate-50 text-[10px] uppercase tracking-wide text-slate-500">
                <tr><th className="px-5 py-3">Project</th><th className="px-5 py-3">Service</th><th className="px-5 py-3">Budget</th><th className="px-5 py-3">Spent</th><th className="px-5 py-3">Remaining</th><th className="px-5 py-3">Notes</th>{canManage && <th className="px-5 py-3 text-right">Action</th>}</tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredBudgets.map((row) => {
                  const hasBudget = row.budget_id !== null;
                  const budget = Number(row.budget_amount || 0);
                  const spent = Number(row.spent_amount || 0);
                  const remaining = budget - spent;
                  const percent = budget > 0 ? Math.round((spent / budget) * 100) : spent > 0 ? 100 : 0;
                  const overBudget = remaining < 0;
                  return (
                    <tr key={row.project_id} className="align-top hover:bg-slate-50/70">
                      <td className="px-5 py-4 font-semibold text-slate-900">{row.project_name}<span className={`mt-1 block w-fit rounded-full px-2 py-0.5 text-[10px] font-semibold ${!hasBudget ? "bg-slate-100 text-slate-500" : overBudget ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"}`}>{!hasBudget ? "Not set" : overBudget ? "Over budget" : "On track"}</span></td>
                      <td className="px-5 py-4 font-medium text-slate-700">{row.service_name}</td>
                      <td className="px-5 py-4">{hasBudget ? <span className="font-semibold text-slate-800">{money(budget, row.currency)}</span> : <span className="text-slate-400">Not set</span>}</td>
                      <td className="px-5 py-4">
                        {hasBudget ? <><span className="font-medium text-slate-700">{money(spent, row.currency)}</span><div className="mt-2 h-1.5 w-32 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${overBudget ? "bg-rose-500" : "bg-sky-600"}`} style={{ width: `${Math.min(100, percent)}%` }} /></div><p className={`mt-1 text-[10px] ${overBudget ? "font-semibold text-rose-600" : "text-slate-400"}`}>{percent}% used</p></> : <span className="text-slate-400">—</span>}
                      </td>
                      <td className={`px-5 py-4 font-semibold ${overBudget ? "text-rose-600" : "text-emerald-700"}`}>{hasBudget ? money(remaining, row.currency) : "—"}</td>
                      <td className="max-w-xs whitespace-pre-wrap px-5 py-4 text-xs text-slate-600">{row.notes || "—"}{row.updated_by_name && <p className="mt-1 text-[10px] text-slate-400">Updated by {row.updated_by_name}</p>}</td>
                      {canManage && <td className="px-5 py-4 text-right"><div className="flex justify-end gap-2"><button type="button" onClick={() => { selectProject(String(row.project_id), row.service_name); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"><Pencil className="h-3.5 w-3.5" />{hasBudget ? "Edit" : "Set"}</button>{hasBudget && <button type="button" onClick={() => void deleteBudget(row)} disabled={deletingKey === `${row.project_id}:${row.service_name}`} aria-label={`Delete ${row.service_name} budget for ${row.project_name}`} title="Delete budget" className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-50"><Trash2 className="h-3.5 w-3.5" />{deletingKey === `${row.project_id}:${row.service_name}` ? "Deleting..." : "Delete"}</button>}</div></td>}
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {!filteredBudgets.length && <p className="px-5 py-10 text-center text-sm text-slate-500">No projects match this search or filter.</p>}
          </div>
        ) : <p className="px-5 py-12 text-center text-sm text-slate-500">No assigned projects found.</p>}
      </section>
    </div>
  );
}
