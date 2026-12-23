"use client";

import { useState, useEffect, useCallback } from "react";
import { Download, ExternalLink, FileText, Plus, Search, Trash2, Upload, User, X } from "lucide-react";
import type { UserDTO } from "@/lib/types";

interface EmployeeFileItem {
  id: number;
  user_id: number;
  employee_name: string;
  employee_email: string;
  title: string;
  file_name: string;
  file_path: string;
  drive_url: string | null;
  file_size: number;
  notes: string | null;
  uploader_name: string;
  created_at: string;
}

function formatBytes(bytes: number) {
  if (bytes === 0) return "0 Bytes";
  const k = 1024, sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

export default function EmployeeFilesView({
  users,
  canManage,
  showToast,
}: {
  users: UserDTO[];
  canManage: boolean;
  showToast: (msg: string) => void;
}) {
  const [files, setFiles] = useState<EmployeeFileItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUserFilter, setSelectedUserFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [formUserId, setFormUserId] = useState(users[0]?.id ? String(users[0].id) : "");
  const [formTitle, setFormTitle] = useState("");
  const [formNotes, setFormNotes] = useState("");
  const [formFile, setFormFile] = useState<File | null>(null);
  const [formDriveUrl, setFormDriveUrl] = useState("");

  const employees = users.filter((u) => u.status === "Active" && u.role !== "SuperAdmin" && u.role !== "Client");

  const loadFiles = useCallback(async () => {
    try {
      const url = selectedUserFilter !== "All" ? `/api/employee-files?userId=${selectedUserFilter}` : "/api/employee-files";
      const res = await fetch(url);
      const data = await res.json();
      if (res.ok) setFiles(data.files || []);
    } finally {
      setLoading(false);
    }
  }, [selectedUserFilter]);

  useEffect(() => { void loadFiles(); }, [loadFiles]);

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!formUserId || !formTitle.trim() || (!formFile && !formDriveUrl.trim())) {
      showToast("Please fill the required fields and add a file or Drive link.");
      return;
    }
    setUploading(true);
    try {
      const res = formFile
        ? await fetch("/api/employee-files", { method: "POST", body: (() => { const fd = new FormData(); fd.append("user_id", formUserId); fd.append("title", formTitle.trim()); fd.append("notes", formNotes.trim()); fd.append("file", formFile); return fd; })() })
        : await fetch("/api/employee-files", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ user_id: formUserId, title: formTitle.trim(), notes: formNotes.trim(), drive_url: formDriveUrl.trim() }) });
      const data = await res.json();
      if (res.ok) {
        showToast("Employee file uploaded successfully!");
        setUploadModalOpen(false);
        setFormTitle(""); setFormNotes(""); setFormFile(null); setFormDriveUrl("");
        await loadFiles();
      } else {
        showToast(data.error || "Failed to upload file.");
      }
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this employee file?")) return;
    const res = await fetch(`/api/employee-files?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("File deleted.");
      setFiles((curr) => curr.filter((f) => f.id !== id));
    } else {
      const data = await res.json();
      showToast(data.error || "Failed to delete file.");
    }
  }

  const filteredFiles = files.filter(
      (f) => f.title.toLowerCase().includes(search.toLowerCase()) || f.employee_name.toLowerCase().includes(search.toLowerCase()) || f.file_name.toLowerCase().includes(search.toLowerCase()) || (f.drive_url || "").toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">All Employee File</h1>
          <p className="text-xs text-slate-500">Track and manage employee documents, contracts, and records.</p>
        </div>
        {canManage && (
          <button
            type="button"
            onClick={() => setUploadModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0263b7] hover:bg-[#025197] text-white text-xs font-semibold transition shadow-xs cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Upload Employee File
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[280px]">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by file title, employee name..."
              className="w-full rounded-xl border border-slate-300 py-2.5 pl-9 pr-3 text-xs outline-none focus:border-[#0263b7]"
            />
          </div>
          <select
            value={selectedUserFilter}
            onChange={(e) => setSelectedUserFilter(e.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2.5 text-xs bg-white font-semibold text-slate-700 outline-none"
          >
            <option value="All">All Employees</option>
            {employees.map((u) => (<option key={u.id} value={String(u.id)}>{u.name}</option>))}
          </select>
        </div>
        <div className="text-xs text-slate-500">Total Files: <strong className="text-slate-800">{filteredFiles.length}</strong></div>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-xs text-slate-500">Loading employee files...</div>
      ) : filteredFiles.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-xs text-slate-500">No employee files found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredFiles.map((file) => (
            <div key={file.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0263b7] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-900 text-sm truncate">{file.title}</h3>
                    <p className="text-[11px] text-slate-400 truncate">{file.drive_url ? "Google Drive link" : `${file.file_name} (${formatBytes(file.file_size)})`}</p>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                    <User className="w-3.5 h-3.5 text-[#0263b7]" />
                    {file.employee_name}
                  </div>
                  <p className="text-[11px] text-slate-500">{file.employee_email}</p>
                </div>
                {file.notes && (
                  <p className="text-xs text-slate-600 line-clamp-2 bg-slate-50/50 p-2.5 rounded-lg border border-slate-100">{file.notes}</p>
                )}
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">By {file.uploader_name} on {file.created_at.slice(0, 10)}</span>
                <div className="flex items-center gap-1.5">
                  {file.drive_url ? <a href={file.drive_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 text-[#0263b7] hover:bg-blue-100 text-xs font-semibold transition"><ExternalLink className="w-3.5 h-3.5" /> Open Drive</a> : <a href={`/api/employee-files/download/${file.id}`} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 text-[#0263b7] hover:bg-blue-100 text-xs font-semibold transition"><Download className="w-3.5 h-3.5" /> Download</a>}
                  {canManage && (
                    <button type="button" onClick={() => handleDelete(file.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {uploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Upload className="w-4 h-4 text-[#0263b7]" /> Upload Employee File
              </h3>
              <button type="button" onClick={() => setUploadModalOpen(false)} className="p-1 rounded-lg text-slate-500 hover:bg-slate-200 transition">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleUpload} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Select Employee *</label>
                <select value={formUserId} onChange={(e) => setFormUserId(e.target.value)} required className="w-full rounded-xl border border-slate-300 p-3 text-xs bg-white font-semibold text-slate-800 outline-none focus:border-[#0263b7]">
                  {employees.map((u) => (<option key={u.id} value={String(u.id)}>{u.name} ({u.role})</option>))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">File Title / Type *</label>
                <input type="text" value={formTitle} onChange={(e) => setFormTitle(e.target.value)} required placeholder="e.g. Employment Contract, ID Card" className="w-full rounded-xl border border-slate-300 p-3 text-xs outline-none focus:border-[#0263b7]" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Google Drive Link</label>
                <input type="url" value={formDriveUrl} onChange={(e) => setFormDriveUrl(e.target.value)} placeholder="https://drive.google.com/..." className="w-full rounded-xl border border-slate-300 p-3 text-xs outline-none focus:border-[#0263b7]" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Or select a document file (Max 25MB)</label>
                <input type="file" onChange={(e) => setFormFile(e.target.files?.[0] || null)} required={!formDriveUrl.trim()} className="w-full rounded-xl border border-slate-300 p-2.5 text-xs text-slate-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#0263b7] file:text-white hover:file:bg-[#025197] cursor-pointer" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Notes / Description (Optional)</label>
                <textarea value={formNotes} onChange={(e) => setFormNotes(e.target.value)} rows={3} placeholder="Add details..." className="w-full rounded-xl border border-slate-300 p-3 text-xs outline-none focus:border-[#0263b7] resize-none" />
              </div>
              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-200">
                <button type="button" onClick={() => setUploadModalOpen(false)} className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-600 text-xs font-semibold hover:bg-slate-100 transition">Cancel</button>
                <button type="submit" disabled={uploading} className="px-5 py-2.5 rounded-xl bg-[#0263b7] text-white text-xs font-semibold hover:bg-[#025197] transition disabled:opacity-50">{uploading ? "Saving..." : "Save Employee Resource"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

