"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, FolderKanban, Search, Save } from "lucide-react";
import type { ProjectDTO, UserDTO } from "@/lib/types";

export default function ProjectScopeView({
  users,
  projects,
  onSaved,
}: {
  users: UserDTO[];
  projects: ProjectDTO[];
  onSaved: (message: string) => void;
}) {
  const managers = users.filter(
    (user) => user.role === "Social Media Manager" && user.status === "Active"
  );
  const [managerId, setManagerId] = useState(String(managers[0]?.id || ""));
  const [projectIds, setProjectIds] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const manager = managers.find((user) => String(user.id) === managerId);
  const assignedIds = manager?.project_ids || [];
  const hasChanges =
    assignedIds.length !== projectIds.length ||
    assignedIds.some((id) => !projectIds.includes(id));
  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return projects;
    return projects.filter((project) =>
      `${project.name} ${project.description || ""}`.toLowerCase().includes(query)
    );
  }, [projects, search]);

  useEffect(() => {
    setProjectIds(manager?.project_ids || []);
    setError("");
  }, [manager]);

  async function saveAssignments() {
    if (!manager) return;
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: manager.id, project_ids: projectIds }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Could not save project assignments.");
        return;
      }
      onSaved(`Project scope updated for ${manager.name}.`);
    } catch {
      setError("Network error while saving project assignments.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="space-y-4">
      <header className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Project Scope</h2>
          <p className="mt-1 text-xs text-slate-500">
            Assign projects to each Social Media Manager. They can work only within their assigned project scope.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Select social media manager"
            value={managerId}
            onChange={(event) => setManagerId(event.target.value)}
            className="min-w-52 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            disabled={!managers.length}
          >
            {managers.map((user) => (
              <option key={user.id} value={user.id}>{user.name}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={saveAssignments}
            disabled={!manager || !hasChanges || saving || projectIds.length === 0}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0263b7] px-4 py-2 text-sm font-semibold text-white hover:bg-[#025197] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save Scope"}
          </button>
        </div>
      </header>

      {error && (
        <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>
      )}

      {!managers.length ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <FolderKanban className="mx-auto h-8 w-8 text-slate-400" />
          <h3 className="mt-3 font-semibold text-slate-800">No Social Media Managers yet</h3>
          <p className="mt-1 text-sm text-slate-500">Add an active Social Media Manager in User Management to assign project scope.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
            <div>
              <h3 className="font-semibold text-slate-900">{manager?.name}&apos;s Projects</h3>
              <p className="mt-1 text-xs text-slate-500">{projectIds.length} project{projectIds.length === 1 ? "" : "s"} assigned</p>
            </div>
            <label className="relative block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search projects..."
                className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm sm:w-64"
              />
            </label>
          </div>
          <ul className="divide-y divide-slate-100">
            {filteredProjects.map((project) => {
              const isAssigned = projectIds.includes(project.id);
              return (
                <li key={project.id}>
                  <label className="flex cursor-pointer items-start gap-3 px-5 py-4 hover:bg-slate-50">
                    <input
                      type="checkbox"
                      checked={isAssigned}
                      onChange={() => setProjectIds((current) =>
                        isAssigned
                          ? current.filter((id) => id !== project.id)
                          : [...current, project.id]
                      )}
                      className="mt-1 h-4 w-4 accent-[#0263b7]"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-900">
                        {project.name}
                        {isAssigned && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700"><Check className="h-3 w-3" /> In scope</span>}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-slate-500">
                        {project.description || "No project description added yet."}
                      </span>
                    </span>
                  </label>
                </li>
              );
            })}
            {!filteredProjects.length && (
              <li className="px-5 py-10 text-center text-sm text-slate-500">No projects match your search.</li>
            )}
          </ul>
        </div>
      )}
    </section>
  );
}
