"use client";

import { useState } from "react";
import { X, UserPlus, Edit3 } from "lucide-react";
import type { OrganizationDTO, ProjectDTO, UserDTO } from "@/lib/types";

interface AddUserModalProps {
  user?: UserDTO | null;
  isSuperAdmin?: boolean;
  organizations?: OrganizationDTO[];
  projects?: ProjectDTO[];
  onClose: () => void;
  onCreated: (message: string) => void;
}

export default function AddUserModal({
  user,
  isSuperAdmin = false,
  organizations = [],
  projects = [],
  onClose,
  onCreated,
}: AddUserModalProps) {
  const isEditing = Boolean(user);

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"Employee" | "Admin" | "SuperAdmin" | "Client" | "Performance Marketer" | "Social Media Manager">(
    user?.role || "Employee"
  );
  const hasProjectScope = role === "Client" || role === "Performance Marketer" || role === "Social Media Manager";
  const [projectIds, setProjectIds] = useState<number[]>(user?.project_ids || []);
  const [department, setDepartment] = useState(
    user?.department || "Operations"
  );
  const [organizationId, setOrganizationId] = useState(
    user?.organization_id
      ? String(user.organization_id)
      : organizations[0]
        ? String(organizations[0].id)
        : ""
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (isEditing && user) {
        const res = await fetch("/api/users", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: user.id,
            name,
            email,
            password: password.trim() || undefined,
            role,
            project_ids: hasProjectScope ? projectIds : undefined,
            department,
            organization_id:
              role === "SuperAdmin"
                ? null
                : organizationId
                  ? Number(organizationId)
                  : undefined,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Failed to update user.");
          setSubmitting(false);
          return;
        }
        onCreated(`User "${name}" updated successfully!`);
        return;
      }

      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          role,
          project_ids: hasProjectScope ? projectIds : undefined,
          department,
          organization_id:
            role === "SuperAdmin"
              ? null
              : organizationId
                ? Number(organizationId)
                : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to create user.");
        setSubmitting(false);
        return;
      }
      onCreated(`User "${name}" added successfully!`);
    } catch {
      setError("Network error.");
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            {isEditing ? (
              <Edit3 className="w-5 h-5 text-[#0263b7]" />
            ) : (
              <UserPlus className="w-5 h-5 text-[#0263b7]" />
            )}
            {isEditing ? "Edit User" : "Add New User"}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2 text-xs text-red-700">
              {error}
            </div>
          )}

          {isSuperAdmin && role !== "SuperAdmin" && organizations.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Organization *
              </label>
              <select
                value={organizationId}
                onChange={(e) => {
                  setOrganizationId(e.target.value);
                  setProjectIds([]);
                }}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0263b7]"
              >
                {organizations.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ayesha Khan"
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0263b7]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ayesha@crawlbytes.com"
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0263b7]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              {isEditing
                ? "New Password (leave blank to keep current)"
                : "Password * (min 6 chars)"}
            </label>
            <input
              type="password"
              required={!isEditing}
              minLength={isEditing ? undefined : 6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0263b7]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Role
              </label>
              <select
                value={role}
                onChange={(e) =>
                  setRole(
                    e.target.value as "Employee" | "Admin" | "SuperAdmin" | "Client" | "Performance Marketer" | "Social Media Manager"
                  )
                }
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0263b7]"
              >
                <option value="Employee">Employee (User)</option>
                <option value="Client">Client</option>
                <option value="Performance Marketer">Performance Marketer</option>
                <option value="Social Media Manager">Social Media Manager</option>
                <option value="Admin">Org Admin</option>
                {isSuperAdmin && (
                  <option value="SuperAdmin">Super Admin</option>
                )}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Department
              </label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0263b7]"
              />
            </div>
          </div>

          {hasProjectScope && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{role === "Client" ? "Client" : "Manager"} Projects *</label>
              <select
                multiple
                required
                value={projectIds.map(String)}
                onChange={(e) => setProjectIds(Array.from(e.target.selectedOptions, (option) => Number(option.value)))}
                className="w-full min-h-28 px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
              >
                {projects
                  .filter((project) => !organizationId || project.organization_id === Number(organizationId))
                  .map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}
              </select>
              <p className="mt-1 text-xs text-slate-500">Hold Ctrl or Cmd to select multiple projects.</p>
            </div>
          )}

          <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-lg bg-[#0263b7] hover:bg-[#025197] disabled:opacity-60 text-white text-sm font-semibold cursor-pointer"
            >
              {submitting
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Create User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
