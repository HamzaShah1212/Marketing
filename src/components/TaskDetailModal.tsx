"use client";

import { useCallback, useEffect, useState } from "react";
import {
  X,
  Upload,
  Download,
  Copy,
  Check,
  Trash2,
  Link2,
  ExternalLink,
  MessageSquare,
  Send,
  CheckCircle2,
  XCircle,
  Calendar,
  FolderKanban,
  User as UserIcon,
} from "lucide-react";
import type {
  TaskCommentDTO,
  TaskDTO,
  TaskFileDTO,
  TaskSharedLinkDTO,
  TaskStatus,
  UserRole,
} from "@/lib/types";
import { PriorityBadge, StatusBadge, formatFileSize } from "./badges";

interface TaskDetailModalProps {
  taskId: number;
  currentUserRole: UserRole;
  onClose: () => void;
  onUpdated: (message: string) => void;
}

export default function TaskDetailModal({
  taskId,
  currentUserRole,
  onClose,
  onUpdated,
}: TaskDetailModalProps) {
  const [task, setTask] = useState<TaskDTO | null>(null);
  const [files, setFiles] = useState<TaskFileDTO[]>([]);
  const [links, setLinks] = useState<TaskSharedLinkDTO[]>([]);
  const [comments, setComments] = useState<TaskCommentDTO[]>([]);
  const [loading, setLoading] = useState(true);

  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [linkTitle, setLinkTitle] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [commentText, setCommentText] = useState("");
  const [busyAction, setBusyAction] = useState(false);
  const [previewImage, setPreviewImage] = useState<{
    url: string;
    name: string;
  } | null>(null);

  function isImageFile(file: TaskFileDTO) {
    return (
      file.mime_type.startsWith("image/") ||
      /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(file.file_name)
    );
  }

  const loadDetails = useCallback(async () => {
    try {
      const res = await fetch(`/api/tasks/${taskId}`);
      if (res.ok) {
        const data = await res.json();
        setTask(data.task);
        setFiles(data.files || []);
        setLinks(data.links || []);
        setComments(data.comments || []);
      }
    } finally {
      setLoading(false);
    }
  }, [taskId]);

  useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;
    setUploading(true);
    try {
      const fd = new FormData();
      selected.forEach((f) => fd.append("files", f));
      const res = await fetch(`/api/tasks/${taskId}/files`, {
        method: "POST",
        body: fd,
      });
      if (res.ok) {
        await loadDetails();
        onUpdated("File(s) uploaded and shared.");
      }
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleDeleteFile(fileId: number) {
    const res = await fetch(`/api/tasks/${taskId}/files?fileId=${fileId}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await loadDetails();
      onUpdated("File removed.");
    }
  }

  function copyShareLink(fileId: number) {
    const shareUrl = `${window.location.origin}/api/files/${fileId}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedId(fileId);
    setTimeout(() => setCopiedId(null), 2000);
  }

  async function handleAddLink(e: React.FormEvent) {
    e.preventDefault();
    if (!linkTitle.trim() || !linkUrl.trim()) return;
    const res = await fetch(`/api/tasks/${taskId}/links`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: linkTitle, url: linkUrl }),
    });
    if (res.ok) {
      setLinkTitle("");
      setLinkUrl("");
      await loadDetails();
      onUpdated("Shared link added.");
    }
  }

  async function handleDeleteLink(linkId: number) {
    const res = await fetch(`/api/tasks/${taskId}/links?linkId=${linkId}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await loadDetails();
    }
  }

  async function handleAddComment(e: React.FormEvent) {
    e.preventDefault();
    if (!commentText.trim()) return;
    const res = await fetch(`/api/tasks/${taskId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comment: commentText }),
    });
    if (res.ok) {
      setCommentText("");
      await loadDetails();
    }
  }

  async function handleStatusChange(newStatus: TaskStatus) {
    setBusyAction(true);
    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        await loadDetails();
        onUpdated(`Status updated to ${newStatus}.`);
      }
    } finally {
      setBusyAction(false);
    }
  }

  async function handleApproval(action: "approve" | "reject") {
    setBusyAction(true);
    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      if (res.ok) {
        await loadDetails();
        onUpdated(
          action === "approve"
            ? "Task approved and assignee notified!"
            : "Task rejected and assignee notified."
        );
      }
    } finally {
      setBusyAction(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3 min-w-0">
            <h2 className="text-lg font-bold text-slate-900 truncate">
              {loading ? "Loading Task..." : task?.title}
            </h2>
            {task && <StatusBadge status={task.status} />}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {loading || !task ? (
          <div className="p-12 text-center text-slate-500 text-sm">
            Loading task details...
          </div>
        ) : (
          <div className="p-6 overflow-y-auto space-y-6">
            {/* Meta Info */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
              <div>
                <span className="text-slate-500 block mb-1">Priority</span>
                <PriorityBadge priority={task.priority} />
              </div>
              <div>
                <span className="text-slate-500 flex items-center gap-1 mb-1">
                  <FolderKanban className="w-3.5 h-3.5" /> Project
                </span>
                <span className="font-semibold text-slate-800">
                  {task.project_name || "General"}
                </span>
              </div>
              <div>
                <span className="text-slate-500 flex items-center gap-1 mb-1">
                  <UserIcon className="w-3.5 h-3.5" /> Assignee
                </span>
                <span className="font-semibold text-slate-800">
                  {task.assignee_name || "Unassigned"}
                </span>
              </div>
              <div>
                <span className="text-slate-500 flex items-center gap-1 mb-1">
                  <Calendar className="w-3.5 h-3.5" /> Deadline
                </span>
                <span className="font-semibold text-slate-800">
                  {task.deadline || "No deadline"}
                </span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Description
              </h3>
              <p className="text-sm text-slate-700 whitespace-pre-wrap bg-slate-50/70 p-3.5 rounded-xl border border-slate-200/80">
                {task.description || "No description provided."}
              </p>
            </div>

            {/* Role Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-indigo-50/60 border border-indigo-100 rounded-xl p-4">
              {currentUserRole === "Admin" ||
              currentUserRole === "SuperAdmin" ||
              currentUserRole === "Social Media Manager" ? (
                <>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Admin Approval & Review
                    </p>
                    <p className="text-xs text-slate-500">
                      Approve or reject this task to notify the assignee.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      disabled={busyAction || task.status === "Approved"}
                      onClick={() => handleApproval("approve")}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Approve Task
                    </button>
                    <button
                      disabled={busyAction || task.status === "Rejected"}
                      onClick={() => handleApproval("reject")}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                  </div>
                </>
              ) : currentUserRole === "Client" ? (
                <div>
                  <p className="text-sm font-semibold text-slate-800">Project Task</p>
                  <p className="text-xs text-slate-500">Share files, Drive links, and updates with your project team below.</p>
                </div>
              ) : (
                <>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Update Task Status
                    </p>
                    <p className="text-xs text-slate-500">
                      Mark as Completed when ready for Admin approval.
                    </p>
                  </div>
                  <select
                    disabled={busyAction}
                    value={
                      ["Pending", "In Progress", "Completed", "Paused"].includes(
                        task.status
                      )
                        ? task.status
                        : "Completed"
                    }
                    onChange={(e) =>
                      handleStatusChange(e.target.value as TaskStatus)
                    }
                    className="px-3 py-2 border border-indigo-200 rounded-lg text-sm font-medium bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Paused">Paused</option>
                  </select>
                </>
              )}
            </div>

            {/* File Sharing Section */}
            <div className="border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">
                  Shared Files ({files.length})
                </h3>
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  {uploading ? "Uploading..." : "Upload File"}
                  <input
                    type="file"
                    multiple
                    disabled={uploading}
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                </label>
              </div>

              {files.length === 0 ? (
                <p className="text-xs text-slate-500 py-2">
                  No files uploaded yet. Upload a file to share with the team.
                </p>
              ) : (
                <div className="space-y-2">
                  {files.map((file) => {
                    const isImg = isImageFile(file);
                    const inlineUrl = `/api/files/${file.id}?inline=1`;
                    return (
                      <div
                        key={file.id}
                        className="flex items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {isImg && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={inlineUrl}
                              alt={file.file_name}
                              onClick={() =>
                                setPreviewImage({
                                  url: inlineUrl,
                                  name: file.file_name,
                                })
                              }
                              className="w-10 h-10 rounded-md object-cover border border-slate-200 cursor-pointer shrink-0 bg-white"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-800 truncate">
                              {file.file_name}
                            </p>
                            <p className="text-slate-500">
                              {formatFileSize(file.file_size)} • Shared by{" "}
                              {file.uploader_name || "User"}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {isImg && (
                            <button
                              type="button"
                              onClick={() =>
                                setPreviewImage({
                                  url: inlineUrl,
                                  name: file.file_name,
                                })
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-blue-200 bg-blue-50 hover:bg-blue-100 text-[#0263b7] font-medium cursor-pointer"
                            >
                              View
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => copyShareLink(file.id)}
                            title="Copy Share Link"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-medium cursor-pointer"
                          >
                            {copiedId === file.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Share Link
                              </>
                            )}
                          </button>
                          <a
                            href={`/api/files/${file.id}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-medium"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Download
                          </a>
                          {(currentUserRole === "Admin" ||
                            currentUserRole === "SuperAdmin") && (
                            <button
                              type="button"
                              onClick={() => handleDeleteFile(file.id)}
                              className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Shared External Links */}
              <div className="pt-3 border-t border-slate-200">
                <h4 className="text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5" /> External Shared Links (
                  {links.length})
                </h4>
                <form
                  onSubmit={handleAddLink}
                  className="flex flex-col sm:flex-row gap-2 mb-2.5"
                >
                  <input
                    type="text"
                    value={linkTitle}
                    onChange={(e) => setLinkTitle(e.target.value)}
                    placeholder="Link title"
                    className="flex-1 px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs"
                  />
                  <input
                    type="url"
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    placeholder="https://drive.google.com/..."
                    className="flex-1 px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold cursor-pointer"
                  >
                    Share URL
                  </button>
                </form>

                {links.length > 0 && (
                  <div className="space-y-1.5">
                    {links.map((l) => (
                      <div
                        key={l.id}
                        className="flex items-center justify-between gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                      >
                        <a
                          href={l.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 text-indigo-600 hover:underline font-medium truncate"
                        >
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                          {l.title}
                        </a>
                        {currentUserRole !== "Client" && (
                          <button
                            type="button"
                            onClick={() => handleDeleteLink(l.id)}
                            className="text-slate-400 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Comments */}
            <div className="border border-slate-200 rounded-xl p-4 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-slate-500" />
                Comments ({comments.length})
              </h3>
              <div className="space-y-2 max-h-44 overflow-y-auto">
                {comments.length === 0 ? (
                  <p className="text-xs text-slate-500">No comments yet.</p>
                ) : (
                  comments.map((c) => (
                    <div
                      key={c.id}
                      className="bg-slate-50 rounded-lg px-3 py-2 border border-slate-200/80 text-xs"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-slate-800">
                          {c.user_name}{" "}
                          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 ml-1">
                            {c.user_role}
                          </span>
                        </span>
                        <span className="text-slate-400">
                          {new Date(c.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-slate-700 whitespace-pre-wrap">
                        {c.comment}
                      </p>
                    </div>
                  ))
                )}
              </div>
              <form onSubmit={handleAddComment} className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment or update..."
                  className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Send
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {previewImage && (
        <div
          onClick={() => setPreviewImage(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
              <span className="text-sm font-bold text-slate-900 truncate">
                {previewImage.name}
              </span>
              <button
                onClick={() => setPreviewImage(null)}
                className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-slate-100 flex items-center justify-center overflow-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewImage.url}
                alt={previewImage.name}
                className="max-h-[75vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
