"use client";

import { useState } from "react";
import { X, Upload, Link2, Plus, Trash2 } from "lucide-react";
import type { ProjectDTO, TaskDTO, TaskPriority, TaskStatus, UserDTO } from "@/lib/types";

interface TaskFormModalProps {
  task?: TaskDTO | null;
  projects: ProjectDTO[];
  users: UserDTO[];
  bulkMode?: boolean;
  onClose: () => void;
  onSaved: (message: string) => void;
}

export default function TaskFormModal({
  task,
  projects,
  users,
  bulkMode = false,
  onClose,
  onSaved,
}: TaskFormModalProps) {
  const isEditing = Boolean(task);
  const isBulk = bulkMode && !isEditing;
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  const [projectId, setProjectId] = useState(
    task?.project_id ? String(task.project_id) : projects[0] ? String(projects[0].id) : ""
  );
  const [assignedTo, setAssignedTo] = useState(
    task?.assigned_to ? String(task.assigned_to) : ""
  );
  const [selectedAssigneeIds, setSelectedAssigneeIds] = useState<number[]>([]);
  const [priority, setPriority] = useState<TaskPriority>(
    task?.priority || "Medium"
  );
  const [status, setStatus] = useState<TaskStatus>(task?.status || "Pending");
  const [deadline, setDeadline] = useState(task?.deadline || "");

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [sharedLinks, setSharedLinks] = useState<{ title: string; url: string }[]>([]);
  const [linkTitle, setLinkTitle] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function addLink() {
    if (!linkTitle.trim() || !linkUrl.trim()) return;
    setSharedLinks((prev) => [
      ...prev,
      { title: linkTitle.trim(), url: linkUrl.trim() },
    ]);
    setLinkTitle("");
    setLinkUrl("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      let taskIds: number[] = task?.id ? [task.id] : [];

      if (isEditing && task?.id) {
        const res = await fetch(`/api/tasks/${task.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title,
            description,
            project_id: projectId ? Number(projectId) : null,
            assigned_to: assignedTo ? Number(assignedTo) : null,
            priority,
            status,
            deadline: deadline || null,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Failed to update task.");
          setSubmitting(false);
          return;
        }
      } else {
        const res = await fetch("/api/tasks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title,
            description,
            project_id: projectId ? Number(projectId) : null,
            assigned_to: isBulk
              ? selectedAssigneeIds
              : assignedTo
                ? Number(assignedTo)
                : null,
            bulk_mode: isBulk,
            priority,
            deadline: deadline || null,
            shared_links: sharedLinks,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Failed to create task.");
          setSubmitting(false);
          return;
        }
        taskIds = Array.isArray(data.ids) && data.ids.length
          ? data.ids.map(Number)
          : data.id
            ? [Number(data.id)]
            : [];
      }

      if (selectedFiles.length > 0) {
        for (const taskId of taskIds) {
          const fd = new FormData();
          selectedFiles.forEach((f) => fd.append("files", f));
          const uploadRes = await fetch(`/api/tasks/${taskId}/files`, {
            method: "POST",
            body: fd,
          });
          if (!uploadRes.ok) {
            setError(`Task(s) created, but files could not be attached to every task.`);
            setSubmitting(false);
            return;
          }
        }
      }

      onSaved(
        isEditing
          ? "Task updated successfully."
          : isBulk
            ? `${taskIds.length} tasks created and assignees notified!`
            : "Task created and assignee notified!"
      );
    } catch {
      setError("Network error while saving task.");
      setSubmitting(false);
    }
  }

  const selectedProject = projects.find((project) => String(project.id) === projectId);
  const activeUsers = users.filter(
    (u) =>
      u.status === "Active" &&
      u.role !== "SuperAdmin" &&
      u.role !== "Client" &&
      (!selectedProject?.organization_id || u.organization_id === selectedProject.organization_id) &&
      (deptFilter === "All" || (u.department || "Operations") === deptFilter)
  );
  const departments = Array.from(
    new Set(
      users
        .filter((u) => u.status === "Active" && u.role !== "SuperAdmin" && u.role !== "Client")
        .map((u) => u.department || "Operations")
    )
  ).sort();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h2 className="text-lg font-bold text-slate-900">
            {isEditing ? "Edit Task" : isBulk ? "Create Bulk Task" : "Create New Task"}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-700">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Task Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Prepare Q4 Marketing Creatives"
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detailed instructions, deliverables, or references..."
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Project
              </label>
              <select
                value={projectId}
                onChange={(e) => {
                  setProjectId(e.target.value);
                  if (!isEditing) {
                    setAssignedTo("");
                    setSelectedAssigneeIds([]);
                  }
                }}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
              <div className="flex items-center justify-between mb-1">
                <label className="block text-sm font-medium text-slate-700">
                  {isBulk ? "Assign To Multiple Users *" : "Assign To (Notifies User)"}
                </label>
                {departments.length > 1 && (
                  <select
                    value={deptFilter}
                    onChange={(e) => setDeptFilter(e.target.value)}
                    className="px-2 py-0.5 border border-slate-200 rounded text-[11px] bg-slate-50 text-slate-600"
                  >
                    <option value="All">All Departments</option>
                    {departments.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              {isBulk ? (
                <div className="max-h-40 space-y-1 overflow-y-auto rounded-lg border border-slate-300 p-2">
                  {activeUsers.map((u) => (
                    <label key={u.id} className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-xs text-slate-700 hover:bg-slate-50">
                      <input
                        type="checkbox"
                        checked={selectedAssigneeIds.includes(u.id)}
                        onChange={() => setSelectedAssigneeIds((current) => current.includes(u.id)
                          ? current.filter((id) => id !== u.id)
                          : [...current, u.id]
                        )}
                        className="h-4 w-4 accent-indigo-600"
                      />
                      <span>{u.name} ({u.role} · {u.department || "Operations"})</span>
                    </label>
                  ))}
                  {!activeUsers.length && <p className="p-2 text-xs text-slate-500">No active users available.</p>}
                </div>
              ) : (
                <select
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Unassigned</option>
                  {activeUsers.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.role} • {u.department || "Operations"}
                      {u.organization_name ? ` • ${u.organization_name}` : ""})
                    </option>
                  ))}
                </select>
              )}
              {isBulk && <p className="mt-1 text-[11px] text-slate-500">{selectedAssigneeIds.length} user(s) selected. One separate task will be created for each.</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Deadline
              </label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {isEditing && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as TaskStatus)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Paused">Paused</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            )}
          </div>

          {/* File Upload Section */}
          <div className="pt-2 border-t border-slate-200">
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Share Files (Attachments)
            </label>
            <label className="flex items-center justify-center gap-2 border-2 border-dashed border-slate-300 hover:border-indigo-400 rounded-xl p-4 cursor-pointer bg-slate-50/60 transition">
              <Upload className="w-4 h-4 text-indigo-600" />
              <span className="text-sm text-slate-600">
                Click to attach files to share with the assignee
              </span>
              <input
                type="file"
                multiple
                className="hidden"
                onChange={(e) => {
                  const files = Array.from(e.target.files || []);
                  setSelectedFiles((prev) => [...prev, ...files]);
                }}
              />
            </label>
            {selectedFiles.length > 0 && (
              <ul className="mt-2 space-y-1">
                {selectedFiles.map((f, idx) => (
                  <li
                    key={`${f.name}-${idx}`}
                    className="flex items-center justify-between text-xs bg-indigo-50 text-indigo-800 px-3 py-1.5 rounded-lg"
                  >
                    <span className="truncate">{f.name}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedFiles((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="text-indigo-500 hover:text-red-600 ml-2 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Shared Links Section (on Create) */}
          {!isEditing && (
            <div className="pt-2 border-t border-slate-200">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Shared Links (Drive, Docs, Figma, etc.)
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={linkTitle}
                  onChange={(e) => setLinkTitle(e.target.value)}
                  placeholder="Link title (e.g. Assets Folder)"
                  className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-sm"
                />
                <input
                  type="url"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://..."
                  className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-sm"
                />
                <button
                  type="button"
                  onClick={addLink}
                  className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>
              {sharedLinks.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {sharedLinks.map((l, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between text-xs bg-slate-100 px-3 py-1.5 rounded-lg"
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        <Link2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <strong className="text-slate-800">{l.title}:</strong>
                        <span className="text-slate-600 truncate">{l.url}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setSharedLinks((prev) =>
                            prev.filter((_, i) => i !== idx)
                          )
                        }
                        className="text-slate-400 hover:text-red-600 ml-2 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || (isBulk && selectedAssigneeIds.length === 0)}
              className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold cursor-pointer"
            >
              {submitting
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                : isBulk
                  ? selectedAssigneeIds.length
                    ? `Create ${selectedAssigneeIds.length} Task${selectedAssigneeIds.length === 1 ? "" : "s"}`
                    : "Create Bulk Tasks"
                  : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
