"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, FolderKanban, Search, Save } from "lucide-react";
import type { ProjectDTO, UserDTO } from "@/lib/types";

type ProjectDraft = {
  description: string;
  scope_summary: string;
  scope_details: string;
};

export default function ProjectScopeView({
  users,
  projects,
  currentUserId,
  canEdit,
  onSaved,
}: {
  users: UserDTO[];
  projects: ProjectDTO[];
  currentUserId: number;
  canEdit: boolean;
  onSaved: (message: string) => void;
}) {
  const managers = users.filter(
    (user) => user.role === "Social Media Manager" && user.status === "Active"
  );
  const currentUser = users.find((user) => user.id === currentUserId);
  const [managerId, setManagerId] = useState(String(managers[0]?.id || ""));
  const [projectIds, setProjectIds] = useState<number[]>([]);
  const [drafts, setDrafts] = useState<Record<number, ProjectDraft>>({});
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const manager = canEdit
    ? managers.find((user) => String(user.id) === managerId)
    : currentUser;
  const assignedIds = manager?.project_ids || [];
  const hasAssignmentChanges = canEdit && (
    assignedIds.length !== projectIds.length ||
    assignedIds.some((id) => !projectIds.includes(id))
  );
  const hasDetailsChanges = canEdit && projects.some((project) => {
    const draft = drafts[project.id];
    return draft && (
      draft.description !== (project.description || "") ||
      draft.scope_summary !== (project.scope_summary || "") ||
      draft.scope_details !== (project.scope_details || "")
    );
  });
  const hasChanges = hasAssignmentChanges || hasDetailsChanges;

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return projects;
    return projects.filter((project) =>
      `${project.name} ${project.description || ""} ${project.scope_summary || ""} ${project.scope_details || ""}`
        .toLowerCase()
        .includes(query)
    );
  }, [projects, search]);

  useEffect(() => {
    if (canEdit && !managerId && managers[0]) {
      setManagerId(String(managers[0].id));
    }
  }, [canEdit, managerId, managers]);

  useEffect(() => {
    setProjectIds(manager?.project_ids || []);
  }, [manager]);

  useEffect(() => {
    setDrafts(Object.fromEntries(projects.map((project) => [project.id, {
      description: project.description || "",
      scope_summary: project.scope_summary || "",
      scope_details: project.scope_details || "",
    }])));
  }, [projects]);

  function updateDraft(projectId: number, key: keyof ProjectDraft, value: string) {
    setDrafts((current) => ({
      ...current,
      [projectId]: { ...current[projectId], [key]: value },
    }));
  }

  async function saveChanges() {
    if (!canEdit || saving) return;
    setSaving(true);
    setError("");
    try {
      if (hasAssignmentChanges && manager) {
        if (!projectIds.length) {
          setError("Assign at least one project to this Social Media Manager.");
          return;
        }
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
      }

      const changedProjects = projects.filter((project) => {
        const draft = drafts[project.id];
        return draft && (
          draft.description !== (project.description || "") ||
          draft.scope_summary !== (project.scope_summary || "") ||
          draft.scope_details !== (project.scope_details || "")
        );
      });
      const results = await Promise.all(changedProjects.map(async (project) => {
        const draft = drafts[project.id];
        return fetch("/api/projects", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: project.id,
            name: project.name,
            ...draft,
            instagram_url: project.instagram_url,
            facebook_url: project.facebook_url,
            youtube_url: project.youtube_url,
            tiktok_url: project.tiktok_url,
          }),
        });
      }));
      const failedResponse = results.find((response) => !response.ok);
      if (failedResponse) {
        const data = await failedResponse.json();
        setError(data.error || "Some project details could not be saved.");
        return;
      }

      onSaved(hasAssignmentChanges && manager
        ? `Project scope and details saved for ${manager.name}.`
        : "Project details saved.");
    } catch {
      setError("Network error while saving project scope.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="space-y-4">
      <header className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Project Scope & Details</h2>
          <p className="mt-1 text-xs text-slate-500">
            {canEdit
              ? "Assign projects to Social Media Managers and add project descriptions, scope, and included work."
              : "Your assigned projects, scope, descriptions, and included work."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {canEdit && managers.length > 0 && (
            <select
              aria-label="Select social media manager"
              value={managerId}
              onChange={(event) => setManagerId(event.target.value)}
              className="min-w-52 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {managers.map((user) => (
                <option key={user.id} value={user.id}>{user.name}</option>
              ))}
            </select>
          )}
          {canEdit && (
            <button
              type="button"
              onClick={saveChanges}
              disabled={!hasChanges || saving || (hasAssignmentChanges && !projectIds.length)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0263b7] px-4 py-2 text-sm font-semibold text-white hover:bg-[#025197] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          )}
        </div>
      </header>

      {error && (
        <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>
      )}

      {canEdit && !managers.length && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          No active Social Media Managers yet. You can still add project details here.
        </p>
      )}

      {!canEdit && !projects.length ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <FolderKanban className="mx-auto h-8 w-8 text-slate-400" />
          <h3 className="mt-3 font-semibold text-slate-800">No projects assigned</h3>
          <p className="mt-1 text-sm text-slate-500">Ask an Admin to assign projects to your account.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
            <div>
              <h3 className="font-semibold text-slate-900">
                {canEdit ? `${manager?.name || "Project"} — assigned projects` : `${currentUser?.name || "My"} — assigned projects`}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {canEdit ? `${projectIds.length} project${projectIds.length === 1 ? "" : "s"} assigned` : `${projects.length} project${projects.length === 1 ? "" : "s"} in your scope`}
              </p>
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
              const draft = drafts[project.id] || {
                description: project.description || "",
                scope_summary: project.scope_summary || "",
                scope_details: project.scope_details || "",
              };
              return (
                <li key={project.id} className="px-5 py-4">
                  <div className="flex items-start gap-3">
                    {canEdit && (
                      <input
                        type="checkbox"
                        aria-label={`Assign ${project.name} to ${manager?.name || "manager"}`}
                        checked={isAssigned}
                        onChange={() => setProjectIds((current) =>
                          isAssigned
                            ? current.filter((id) => id !== project.id)
                            : [...current, project.id]
                        )}
                        className="mt-1 h-4 w-4 accent-[#0263b7]"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-900">
                        <FolderKanban className="h-4 w-4 text-[#0263b7]" />
                        {project.name}
                        {canEdit && isAssigned && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700"><Check className="h-3 w-3" /> In scope</span>}
                      </div>
                      <div className="mt-3 grid gap-3 md:grid-cols-2">
                        <div>
                          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Description</p>
                          {canEdit ? (
                            <textarea
                              value={draft.description}
                              onChange={(event) => updateDraft(project.id, "description", event.target.value)}
                              rows={2}
                              placeholder="Describe this project..."
                              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                            />
                          ) : (
                            <p className="whitespace-pre-wrap text-sm leading-6 text-slate-600">{project.description || "No description added yet."}</p>
                          )}
                        </div>
                        <div>
                          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Scope</p>
                          {canEdit ? (
                            <textarea
                              value={draft.scope_summary}
                              onChange={(event) => updateDraft(project.id, "scope_summary", event.target.value)}
                              rows={2}
                              placeholder="What is the goal and scope of this project?"
                              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                            />
                          ) : (
                            <p className="whitespace-pre-wrap text-sm leading-6 text-slate-600">{project.scope_summary || "Scope not added yet."}</p>
                          )}
                        </div>
                        <div className="md:col-span-2">
                          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Included work & deliverables</p>
                          {canEdit ? (
                            <textarea
                              value={draft.scope_details}
                              onChange={(event) => updateDraft(project.id, "scope_details", event.target.value)}
                              rows={3}
                              placeholder="List the work included in this project, one item per line..."
                              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                            />
                          ) : (
                            <p className="whitespace-pre-wrap text-sm leading-6 text-slate-600">{project.scope_details || "No included work or deliverables listed yet."}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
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
