"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Check,
  Code2,
  Copy,
  Download,
  Edit3,
  ExternalLink,
  FileText,
  FolderOpen,
  HardDrive,
  Layers,
  Palette,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { ProjectDTO, UserRole } from "@/lib/types";
import { formatFileSize } from "./badges";

interface ProjectMeta {
  project_id: number;
  main_drive_link: string;
  figma_link: string;
  docs_link: string;
  repo_link: string;
  scope_summary: string;
  tech_stack: string;
  primary_color: string;
  secondary_color: string;
  accent_color: string;
}

interface ProjectResource {
  id: number;
  project_id: number;
  title: string;
  url: string | null;
  category: string;
  description: string | null;
  file_name: string | null;
  file_size: number;
  creator_name: string;
  created_at: string;
}

export default function ProjectFilesView({
  projects,
  userRole,
  onNotify,
}: {
  projects: ProjectDTO[];
  userRole: UserRole;
  onNotify: (msg: string) => void;
}) {
  const isAdmin = userRole === "Admin" || userRole === "SuperAdmin";
  const isClient = userRole === "Client";
  const canAddFiles = isAdmin || isClient || userRole === "Social Media Manager" || userRole === "Performance Marketer";

  const activeProjects = useMemo(
    () => projects.filter((project) => !project.status || project.status === "Active"),
    [projects]
  );
  const [selectedProjectId, setSelectedProjectId] = useState<number>(
    activeProjects[0]?.id || 0
  );
  const [subTab, setSubTab] = useState<"links" | "scope" | "brand">("links");
  const [meta, setMeta] = useState<ProjectMeta | null>(null);
  const [resources, setResources] = useState<ProjectResource[]>([]);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Add Link/File Modal
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [resTitle, setResTitle] = useState("");
  const [resUrl, setResUrl] = useState("");
  const [resCategory, setResCategory] = useState("Drive");
  const [resDesc, setResDesc] = useState("");
  const [resFile, setResFile] = useState<File | null>(null);
  const [editingResource, setEditingResource] = useState<ProjectResource | null>(null);
  const [saving, setSaving] = useState(false);

  // Edit Meta Modal
  const [editMetaOpen, setEditMetaOpen] = useState(false);
  const [metaForm, setMetaForm] = useState<ProjectMeta | null>(null);

  useEffect(() => {
    if (!activeProjects.some((project) => project.id === selectedProjectId)) {
      setSelectedProjectId(activeProjects[0]?.id || 0);
    }
  }, [activeProjects, selectedProjectId]);

  const selectedProject = useMemo(
    () => activeProjects.find((p) => p.id === selectedProjectId) || null,
    [activeProjects, selectedProjectId]
  );

  const loadProjectFiles = useCallback(async () => {
    if (!selectedProjectId) {
      setMeta(null);
      setResources([]);
      return;
    }
    const res = await fetch(`/api/project-files?projectId=${selectedProjectId}`);
    if (!res.ok) return;
    const data = await res.json();
    setMeta(data.meta);
    setResources(data.resources || []);
  }, [selectedProjectId]);

  useEffect(() => {
    let active = true;
    const run = async () => {
      if (active) await loadProjectFiles();
    };
    void run();
    return () => {
      active = false;
    };
  }, [loadProjectFiles]);

  async function handleAddResource(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedProjectId || !resTitle.trim()) return;
    setSaving(true);
    try {
      let res: Response;
      if (editingResource) {
        res = await fetch("/api/project-files", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "edit_resource",
            id: editingResource.id,
            title: resTitle.trim(),
            url: resUrl.trim(),
            category: resCategory,
            description: resDesc.trim(),
          }),
        });
      } else if (resFile) {
        const fd = new FormData();
        fd.append("project_id", String(selectedProjectId));
        fd.append("title", resTitle.trim());
        fd.append("category", resCategory);
        fd.append("description", resDesc.trim());
        if (resUrl.trim()) fd.append("url", resUrl.trim());
        fd.append("file", resFile);
        res = await fetch("/api/project-files", { method: "POST", body: fd });
      } else {
        res = await fetch("/api/project-files", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            project_id: selectedProjectId,
            title: resTitle.trim(),
            url: resUrl.trim(),
            category: resCategory,
            description: resDesc.trim(),
          }),
        });
      }

      if (res.ok) {
        setAddModalOpen(false);
        setResTitle("");
        setResUrl("");
        setResDesc("");
        setResFile(null);
        setEditingResource(null);
        onNotify(editingResource ? "Project resource updated!" : "Project resource added!");
        await loadProjectFiles();
      } else {
        const d = await res.json();
        onNotify(d.error || "Failed to add resource.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveMeta(e: React.FormEvent) {
    e.preventDefault();
    if (!metaForm) return;
    const res = await fetch("/api/project-files", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "save_meta", ...metaForm }),
    });
    if (res.ok) {
      setEditMetaOpen(false);
      onNotify("Project hub details saved!");
      await loadProjectFiles();
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this project resource?")) return;
    const res = await fetch(`/api/project-files?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      onNotify("Resource removed.");
      await loadProjectFiles();
    }
  }

  function openEditResource(resource: ProjectResource) {
    setEditingResource(resource);
    setResTitle(resource.title);
    setResUrl(resource.url || "");
    setResCategory(resource.category);
    setResDesc(resource.description || "");
    setResFile(null);
    setAddModalOpen(true);
  }

  function openAddResource() {
    setEditingResource(null);
    setResTitle("");
    setResUrl("");
    setResCategory("Drive");
    setResDesc("");
    setResFile(null);
    setAddModalOpen(true);
  }

  const filteredResources = resources.filter((r) => {
    if (catFilter !== "All" && r.category !== catFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      if (
        !r.title.toLowerCase().includes(q) &&
        !(r.description || "").toLowerCase().includes(q) &&
        !(r.url || "").toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    return true;
  });

  if (activeProjects.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-sm text-slate-500">
        No active projects are available for files and links.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="bg-white rounded-xl border border-slate-200 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-[#0263b7]" />
            {isClient ? "Client File Sharing" : "Project Files, Scope & Brand Hub"}
          </h2>
          <p className="text-xs text-slate-500">
            {isClient
              ? "Share project Drive links and upload reference images or documents."
              : "All Google Drive links, uploaded files, project scope, and brand colors organized per project."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">
              Select Project:
            </span>
            <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(Number(e.target.value))}
              className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-semibold bg-white"
            >
              {activeProjects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
          {canAddFiles && (
            <button
              onClick={openAddResource}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0263b7] hover:bg-[#025197] text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {isClient ? "Share Link / File" : "Add Link / File"}
            </button>
          )}
        </div>
      </div>

      {/* 4 Summary Cards */}
      {!isClient && <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0263b7] flex items-center justify-center shrink-0">
            <HardDrive className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-400">
              Total Links & Files
            </p>
            <p className="text-lg font-bold text-slate-900">
              {resources.length} Resources
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-400">
              Scope Status
            </p>
            <p className="text-lg font-bold text-emerald-600">
              {meta?.scope_summary ? "Defined" : "Not Set"}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Palette className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-400">
              Brand Theme
            </p>
            <div className="flex items-center gap-1.5 mt-1">
              <span
                className="w-4 h-4 rounded-full border border-slate-200"
                style={{ backgroundColor: meta?.primary_color || "#0263b7" }}
              />
              <span
                className="w-4 h-4 rounded-full border border-slate-200"
                style={{ backgroundColor: meta?.secondary_color || "#0ea5e9" }}
              />
              <span
                className="w-4 h-4 rounded-full border border-slate-200"
                style={{ backgroundColor: meta?.accent_color || "#10b981" }}
              />
              <span className="text-xs font-semibold text-slate-700 ml-1">
                3 Colors
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-400">
              Timeline
            </p>
            <p className="text-xs font-bold text-slate-800 mt-1">
              {selectedProject?.start_date || "—"} →{" "}
              {selectedProject?.end_date || "—"}
            </p>
          </div>
        </div>
      </div>}

      {/* Sub-tabs */}
      <div className="bg-white rounded-xl border border-slate-200 px-4 pt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-4">
          {(isClient ? [{ id: "links", label: "Shared Files & Links" }] : [
            { id: "links", label: "All Drive & Resource Links" },
            { id: "scope", label: "Project Scope & Tech" },
            { id: "brand", label: "Brand & Color Scheme" },
          ]).map((t) => (
            <button
              key={t.id}
              onClick={() => setSubTab(t.id as "links" | "scope" | "brand")}
              className={`pb-3 text-xs font-semibold border-b-2 transition cursor-pointer ${
                subTab === t.id
                  ? "border-[#0263b7] text-[#0263b7]"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {isAdmin && meta && (
          <button
            onClick={() => {
              setMetaForm(meta);
              setEditMetaOpen(true);
            }}
            className="mb-2 inline-flex items-center gap-1 px-3 py-1 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit Primary URLs & Scope
          </button>
        )}
      </div>

      {/* SUB-TAB 1: LINKS & FILES */}
      {subTab === "links" && (
        <div className="space-y-4">
          {/* Primary Project Hubs */}
          {!isClient && <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: "Main Google Drive",
                desc: "Assets, raw videos, and deliverables.",
                url: meta?.main_drive_link,
                border: "border-t-blue-500",
                icon: <HardDrive className="w-4 h-4 text-blue-600" />,
              },
              {
                label: "Figma UI/UX Designs",
                desc: "Wireframes, mockups, and layouts.",
                url: meta?.figma_link,
                border: "border-t-purple-500",
                icon: <Layers className="w-4 h-4 text-purple-600" />,
              },
              {
                label: "PRD & Requirements",
                desc: "Project specifications and docs.",
                url: meta?.docs_link,
                border: "border-t-emerald-500",
                icon: <FileText className="w-4 h-4 text-emerald-600" />,
              },
              {
                label: "Source Repository",
                desc: "GitHub / GitLab codebase repository.",
                url: meta?.repo_link,
                border: "border-t-slate-700",
                icon: <Code2 className="w-4 h-4 text-slate-700" />,
              },
            ].map((hub) => (
              <div
                key={hub.label}
                className={`bg-white rounded-xl border border-slate-200 border-t-4 ${hub.border} p-4 flex flex-col justify-between space-y-3`}
              >
                <div>
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    {hub.icon}
                    {hub.label}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">{hub.desc}</p>
                </div>
                {hub.url ? (
                  <a
                    href={hub.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0263b7] hover:underline"
                  >
                    Open Link <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-xs text-slate-400">No link set yet</span>
                )}
              </div>
            ))}
          </div>}

          {/* Categorized Project Links & Files */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-slate-900">
                All Categorized Project Links & Files ({filteredResources.length})
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search links or files..."
                    className="pl-8 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                {["All", "Drive", "Figma", "Docs", "Code", "Deployment", "File"].map(
                  (cat) => (
                    <button
                      key={cat}
                      onClick={() => setCatFilter(cat)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                        catFilter === cat
                          ? "bg-[#0263b7] text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            </div>

            {filteredResources.length === 0 ? (
              <p className="p-8 text-center text-xs text-slate-500">
                No links or files added for{" "}
                <strong>{selectedProject?.name}</strong> yet.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold">
                      <th className="px-4 py-3">Type</th>
                      <th className="px-4 py-3">Title & Details</th>
                      <th className="px-4 py-3">URL / File</th>
                      <th className="px-4 py-3">Added On</th>
                      <th className="px-4 py-3">Added By</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredResources.map((r) => (
                      <tr key={r.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3">
                          <span className="px-2 py-0.5 rounded bg-blue-50 text-[#0263b7] font-semibold">
                            {r.category}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-bold text-slate-900">{r.title}</p>
                          {r.description && (
                            <p className="text-slate-500 truncate max-w-xs">
                              {r.description}
                            </p>
                          )}
                        </td>
                        <td className="px-4 py-3 max-w-xs truncate">
                          {r.url ? (
                            <a
                              href={r.url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[#0263b7] hover:underline"
                            >
                              {r.url}
                            </a>
                          ) : r.file_name ? (
                            <a
                              href={`/api/project-files/download/${r.id}`}
                              className="inline-flex items-center gap-1 text-emerald-700 font-semibold hover:underline"
                            >
                              <Download className="w-3.5 h-3.5" />
                              {r.file_name} ({formatFileSize(r.file_size)})
                            </a>
                          ) : (
                            "—"
                          )}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                          {r.created_at ? new Date(`${r.created_at.slice(0, 10)}T00:00:00`).toLocaleDateString() : "—"}
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          {r.creator_name}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-1">
                            {r.url && (
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(r.url!);
                                  setCopiedId(r.id);
                                  setTimeout(() => setCopiedId(null), 1500);
                                }}
                                title="Copy URL"
                                className="p-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                              >
                                {copiedId === r.id ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                            )}
                            {isAdmin && (
                              <>
                              <button
                                onClick={() => openEditResource(r)}
                                title="Edit"
                                className="p-1.5 rounded bg-blue-50 hover:bg-blue-100 text-blue-700 cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDelete(r.id)}
                                title="Delete"
                                className="p-1.5 rounded bg-rose-50 hover:bg-rose-100 text-rose-600 cursor-pointer"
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
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: SCOPE */}
      {subTab === "scope" && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-1">
              Project Scope Summary
            </h3>
            <p className="text-sm text-slate-700 whitespace-pre-wrap bg-slate-50 p-4 rounded-xl border border-slate-200">
              {meta?.scope_summary || "No scope summary defined yet."}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-1">
              Tech Stack / Tools
            </h3>
            <p className="text-sm text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200">
              {meta?.tech_stack || "Not specified."}
            </p>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: BRAND COLORS */}
      {subTab === "brand" && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Primary Color", hex: meta?.primary_color || "#0263b7" },
            {
              label: "Secondary Color",
              hex: meta?.secondary_color || "#0ea5e9",
            },
            { label: "Accent Color", hex: meta?.accent_color || "#10b981" },
          ].map((c) => (
            <div
              key={c.label}
              className="border border-slate-200 rounded-xl p-4 flex items-center gap-3"
            >
              <div
                className="w-12 h-12 rounded-xl border border-slate-200 shrink-0"
                style={{ backgroundColor: c.hex }}
              />
              <div>
                <p className="text-xs font-bold text-slate-900">{c.label}</p>
                <p className="text-xs font-mono text-slate-500">{c.hex}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD LINK / FILE MODAL */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-slate-50">
              <h3 className="text-base font-bold text-slate-900">
                {editingResource ? "Edit Resource in" : "Add Link or File to"} {selectedProject?.name}
              </h3>
              <button
                onClick={() => { setAddModalOpen(false); setEditingResource(null); }}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddResource} className="p-5 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={resTitle}
                  onChange={(e) => setResTitle(e.target.value)}
                  placeholder="e.g. Raw Footage Drive Folder"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Category
                </label>
                <select
                  value={resCategory}
                  onChange={(e) => setResCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
                >
                  <option value="Drive">Drive</option>
                  <option value="Figma">Figma</option>
                  <option value="Docs">Docs</option>
                  <option value="Code">Code</option>
                  <option value="Deployment">Deployment</option>
                  <option value="File">File Upload</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Drive / Resource URL
                </label>
                <input
                  type="url"
                  required={!resFile && !editingResource?.file_name}
                  value={resUrl}
                  onChange={(e) => setResUrl(e.target.value)}
                  placeholder="https://drive.google.com/..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                />
              </div>

              {!editingResource && <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Or Upload File (Optional)
                </label>
                <label className="flex items-center justify-center gap-2 border-2 border-dashed border-slate-300 rounded-lg p-3 cursor-pointer text-xs text-slate-600 hover:border-[#0263b7]">
                  <Upload className="w-4 h-4 text-[#0263b7]" />
                <span>{resFile ? resFile.name : "Choose file to upload"}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/gif,image/webp,application/pdf"
                    className="hidden"
                    onChange={(e) => setResFile(e.target.files?.[0] || null)}
                  />
                </label>
              </div>}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Description (Optional)
                </label>
                <input
                  type="text"
                  value={resDesc}
                  onChange={(e) => setResDesc(e.target.value)}
                  placeholder="Brief note about this link or file"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => { setAddModalOpen(false); setEditingResource(null); setResTitle(""); setResUrl(""); setResDesc(""); setResFile(null); }}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-lg bg-[#0263b7] hover:bg-[#025197] text-white text-xs font-semibold cursor-pointer"
                >
                  {saving ? "Saving..." : editingResource ? "Save Changes" : "Save Resource"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT PRIMARY URLS & SCOPE MODAL */}
      {editMetaOpen && metaForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-slate-50">
              <h3 className="text-base font-bold text-slate-900">
                Edit Hub Links & Scope — {selectedProject?.name}
              </h3>
              <button
                onClick={() => setEditMetaOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={handleSaveMeta}
              className="p-5 overflow-y-auto space-y-3"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Main Google Drive URL
                </label>
                <input
                  type="url"
                  value={metaForm.main_drive_link}
                  onChange={(e) =>
                    setMetaForm({ ...metaForm, main_drive_link: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Figma UI/UX URL
                </label>
                <input
                  type="url"
                  value={metaForm.figma_link}
                  onChange={(e) =>
                    setMetaForm({ ...metaForm, figma_link: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  PRD & Requirements Docs URL
                </label>
                <input
                  type="url"
                  value={metaForm.docs_link}
                  onChange={(e) =>
                    setMetaForm({ ...metaForm, docs_link: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Source Repository URL
                </label>
                <input
                  type="url"
                  value={metaForm.repo_link}
                  onChange={(e) =>
                    setMetaForm({ ...metaForm, repo_link: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Scope Summary
                </label>
                <textarea
                  rows={2}
                  value={metaForm.scope_summary}
                  onChange={(e) =>
                    setMetaForm({ ...metaForm, scope_summary: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Primary Color
                  </label>
                  <input
                    type="color"
                    value={metaForm.primary_color}
                    onChange={(e) =>
                      setMetaForm({ ...metaForm, primary_color: e.target.value })
                    }
                    className="w-full h-9 rounded border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Secondary
                  </label>
                  <input
                    type="color"
                    value={metaForm.secondary_color}
                    onChange={(e) =>
                      setMetaForm({
                        ...metaForm,
                        secondary_color: e.target.value,
                      })
                    }
                    className="w-full h-9 rounded border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Accent
                  </label>
                  <input
                    type="color"
                    value={metaForm.accent_color}
                    onChange={(e) =>
                      setMetaForm({ ...metaForm, accent_color: e.target.value })
                    }
                    className="w-full h-9 rounded border border-slate-300"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditMetaOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#0263b7] hover:bg-[#025197] text-white text-xs font-semibold cursor-pointer"
                >
                  Save Hub
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
