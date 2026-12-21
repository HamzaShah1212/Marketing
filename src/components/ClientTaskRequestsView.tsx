"use client";

import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Clock3, FileImage, FileText, Send, Trash2, XCircle } from "lucide-react";
import type { ProjectDTO, UserDTO, UserRole } from "@/lib/types";
import { formatFileSize } from "./badges";

interface RequestFile {
  id: number;
  file_name: string;
  file_size: number;
  mime_type: string;
  download_url: string;
}

interface ClientTaskRequest {
  id: number;
  user_id: number;
  client_name: string;
  project_id: number;
  project_name: string;
  title: string;
  description: string;
  status: "Pending" | "Approved" | "Rejected";
  review_note: string;
  reviewed_by_name: string | null;
  task_id: number | null;
  assigned_to: number | null;
  assignee_name: string | null;
  created_at: string;
  files: RequestFile[];
}

export default function ClientTaskRequestsView({
  projects,
  users,
  userRole,
  onNotify,
}: {
  projects: ProjectDTO[];
  users: UserDTO[];
  userRole: UserRole;
  onNotify: (message: string) => void;
}) {
  const isClient = userRole === "Client";
  const [requests, setRequests] = useState<ClientTaskRequest[]>([]);
  const [projectId, setProjectId] = useState(String(projects[0]?.id || ""));
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [assignedUsers, setAssignedUsers] = useState<Record<number, string>>({});
  const [reviewNotes, setReviewNotes] = useState<Record<number, string>>({});
  const [busyId, setBusyId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loadRequests = useCallback(async () => {
    const response = await fetch("/api/client-task-requests");
    if (!response.ok) return;
    const data = await response.json();
    setRequests(data.requests || []);
  }, []);

  useEffect(() => {
    let active = true;
    const run = async () => {
      if (active) await loadRequests();
    };
    void run();
    return () => {
      active = false;
    };
  }, [loadRequests]);

  async function submitRequest(event: React.FormEvent) {
    event.preventDefault();
    if (!projectId || !title.trim()) return;
    setSubmitting(true);
    const form = new FormData();
    form.set("project_id", projectId);
    form.set("title", title.trim());
    form.set("description", description.trim());
    files.forEach((file) => form.append("files", file));
    try {
      const response = await fetch("/api/client-task-requests", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) {
        onNotify(data.error || "Could not send task request.");
        return;
      }
      setTitle("");
      setDescription("");
      setFiles([]);
      const input = document.getElementById("client-request-files") as HTMLInputElement | null;
      if (input) input.value = "";
      onNotify("Task request sent to the project team.");
      await loadRequests();
    } finally {
      setSubmitting(false);
    }
  }

  async function reviewRequest(request: ClientTaskRequest, action: "approve" | "reject") {
    setBusyId(request.id);
    try {
      const response = await fetch(`/api/client-task-requests/${request.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          assigned_to: assignedUsers[request.id] || "",
          review_note: reviewNotes[request.id] || "",
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        onNotify(data.error || "Could not review this request.");
        return;
      }
      onNotify(action === "approve" ? "Request approved and assigned." : "Request declined.");
      await loadRequests();
    } finally {
      setBusyId(null);
    }
  }

  async function deleteRequest(request: ClientTaskRequest) {
    if (!confirm(`Delete task request "${request.title}"?`)) return;
    setBusyId(request.id);
    try {
      const response = await fetch(`/api/client-task-requests/${request.id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        onNotify(data.error || "Unable to delete request.");
        return;
      }
      onNotify("Task request deleted.");
      await loadRequests();
    } finally {
      setBusyId(null);
    }
  }

  const activeTeam = users.filter((user) => user.status === "Active" && user.role !== "Client" && user.role !== "SuperAdmin");

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0263b7]">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">{isClient ? "Request a Task" : "Client Task Requests"}</h2>
            <p className="mt-1 text-xs text-slate-500">
              {isClient ? "Send your project team a task request with its brief and reference files." : "Review client requests, then approve and assign them to a team member."}
            </p>
          </div>
        </div>

        {isClient && (
          <form onSubmit={submitRequest} className="grid gap-3">
            <label className="grid gap-1 text-xs font-semibold text-slate-700">
              Project *
              <select required value={projectId} onChange={(event) => setProjectId(event.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal">
                <option value="">Choose a project</option>
                {projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}
              </select>
            </label>
            <label className="grid gap-1 text-xs font-semibold text-slate-700">
              Task title *
              <input required maxLength={255} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What would you like the team to do?" className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal" />
            </label>
            <label className="grid gap-1 text-xs font-semibold text-slate-700">
              Description
              <textarea rows={4} maxLength={10000} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Add requirements, deadline context, or other details." className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal" />
            </label>
            <label className="grid gap-1 text-xs font-semibold text-slate-700">
              Reference files
              <input id="client-request-files" type="file" multiple accept="image/png,image/jpeg,image/gif,image/webp,application/pdf" onChange={(event) => setFiles(Array.from(event.target.files || []))} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal" />
              <span className="font-normal text-slate-500">PNG, JPEG, GIF, WebP, or PDF; up to 10 files, 20 MB each.</span>
            </label>
            {files.length > 0 && <p className="text-xs text-slate-600">Selected: {files.map((file) => file.name).join(", ")}</p>}
            <div>
              <button disabled={submitting || !projects.length} className="inline-flex items-center gap-2 rounded-lg bg-[#0263b7] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#025197] disabled:opacity-60">
                <Send className="h-4 w-4" />{submitting ? "Sending..." : "Send Request"}
              </button>
            </div>
          </form>
        )}
      </section>

      <section className="space-y-3">
        {requests.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">{isClient ? "You have not submitted any task requests yet." : "There are no client task requests yet."}</div>
        ) : requests.map((request) => (
          <article key={request.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#0263b7]">{request.project_name}{!isClient && ` · ${request.client_name}`}</p>
                <h3 className="mt-1 text-base font-bold text-slate-900">{request.title}</h3>
                <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">{request.description || "No additional description."}</p>
                <p className="mt-2 text-[11px] text-slate-400">Submitted {new Date(request.created_at).toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${request.status === "Approved" ? "bg-emerald-50 text-emerald-700" : request.status === "Rejected" ? "bg-rose-50 text-rose-700" : "bg-amber-50 text-amber-700"}`}>
                  {request.status === "Approved" ? <CheckCircle2 className="h-3.5 w-3.5" /> : request.status === "Rejected" ? <XCircle className="h-3.5 w-3.5" /> : <Clock3 className="h-3.5 w-3.5" />}
                  {request.status}
                </span>
                <button
                  type="button"
                  disabled={busyId === request.id}
                  onClick={() => void deleteRequest(request)}
                  title="Delete Request"
                  className="rounded-lg bg-rose-50 p-1.5 text-rose-600 hover:bg-rose-100 disabled:opacity-50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {request.files.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {request.files.map((file) => (
                  <a key={file.id} href={`${file.download_url}${file.mime_type.startsWith("image/") ? "?inline=1" : ""}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 hover:bg-slate-100">
                    {file.mime_type.startsWith("image/") ? <FileImage className="h-4 w-4 text-blue-600" /> : <FileText className="h-4 w-4 text-rose-600" />}
                    <span className="max-w-48 truncate">{file.file_name}</span><span className="text-slate-400">{formatFileSize(file.file_size)}</span>
                  </a>
                ))}
              </div>
            )}

            {request.status !== "Pending" && (
              <div className="mt-3 text-xs text-slate-600">
                {request.status === "Approved" && <span>Assigned to {request.assignee_name || "the team"}{request.task_id ? ` · Task #${request.task_id}` : ""}.</span>}
                {request.review_note && <p className="mt-1">Admin note: {request.review_note}</p>}
              </div>
            )}

            {!isClient && request.status === "Pending" && (
              <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 md:grid-cols-[1fr_1fr_auto_auto]">
                <select value={assignedUsers[request.id] || ""} onChange={(event) => setAssignedUsers((current) => ({ ...current, [request.id]: event.target.value }))} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs">
                  <option value="">Choose a team member</option>
                  {activeTeam.map((user) => <option key={user.id} value={user.id}>{user.name} · {user.role}</option>)}
                </select>
                <input value={reviewNotes[request.id] || ""} onChange={(event) => setReviewNotes((current) => ({ ...current, [request.id]: event.target.value }))} placeholder="Admin note (optional)" className="rounded-lg border border-slate-300 px-3 py-2 text-xs" />
                <button disabled={busyId === request.id || !assignedUsers[request.id]} onClick={() => void reviewRequest(request, "approve")} className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white disabled:opacity-50"><CheckCircle2 className="h-3.5 w-3.5" />Approve & Assign</button>
                <button disabled={busyId === request.id} onClick={() => void reviewRequest(request, "reject")} className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 disabled:opacity-50"><XCircle className="h-3.5 w-3.5" />Decline</button>
              </div>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
