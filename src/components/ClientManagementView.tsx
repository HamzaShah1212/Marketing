"use client";

import { useEffect, useMemo, useState } from "react";
import { Clock3, History, RefreshCw, Search, UserPlus } from "lucide-react";
import type { OrganizationDTO, ProjectDTO, UserDTO } from "@/lib/types";

interface ClientLogin {
  id: number;
  user_id: number;
  client_name: string;
  client_email: string;
  logged_in_at: string;
}

function formatLoginTime(value: string) {
  const normalized = value.includes("T") ? value : value.replace(" ", "T");
  const date = new Date(/[zZ]|[+-]\d{2}:?\d{2}$/.test(normalized) ? normalized : `${normalized}Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-PK", {
    timeZone: "Asia/Karachi",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default function ClientManagementView({
  users,
  projects,
  organizations,
  isSuperAdmin,
  onCreated,
}: {
  users: UserDTO[];
  projects: ProjectDTO[];
  organizations: OrganizationDTO[];
  isSuperAdmin: boolean;
  onCreated: (message: string) => void;
}) {
  const clients = users.filter((user) => user.role === "Client");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [projectIds, setProjectIds] = useState<number[]>([]);
  const [organizationId, setOrganizationId] = useState(String(organizations[0]?.id || ""));
  const [logins, setLogins] = useState<ClientLogin[]>([]);
  const [historyRefresh, setHistoryRefresh] = useState(0);
  const [search, setSearch] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [error, setError] = useState("");
  const availableProjects = isSuperAdmin
    ? projects.filter((project) => String(project.organization_id) === organizationId)
    : projects;

  useEffect(() => {
    let active = true;
    fetch("/api/clients/login-history")
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load client login history.");
        return response.json();
      })
      .then((data) => {
        if (active) setLogins(data.logins || []);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "Could not load client login history.");
      })
      .finally(() => {
        if (active) setLoadingHistory(false);
      });
    return () => {
      active = false;
    };
  }, [historyRefresh]);

  const filteredLogins = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return logins;
    return logins.filter((login) =>
      `${login.client_name} ${login.client_email}`.toLowerCase().includes(query)
    );
  }, [logins, search]);
  const latestLoginByUser = useMemo(() => {
    const latest = new Map<number, string>();
    for (const login of logins) {
      if (!latest.has(login.user_id)) latest.set(login.user_id, login.logged_in_at);
    }
    return latest;
  }, [logins]);

  async function handleCreateClient(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const response = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          role: "Client",
          project_ids: projectIds,
          ...(isSuperAdmin && organizationId ? { organization_id: Number(organizationId) } : {}),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Could not add client.");
        return;
      }
      setName("");
      setEmail("");
      setPassword("");
      setProjectIds([]);
      onCreated(`Client account for ${name} created.`);
    } catch {
      setError("Network error while creating the client account.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-5">
      <header className="rounded-xl border border-slate-200 bg-white px-5 py-4">
        <h2 className="text-lg font-bold text-slate-900">Client Management</h2>
        <p className="mt-1 text-xs text-slate-500">Create client accounts, set project access, and review every recorded client login.</p>
      </header>

      {error && <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <UserPlus className="h-5 w-5 text-[#0263b7]" />
          <h3 className="font-bold text-slate-900">Add Client</h3>
        </div>
        <form onSubmit={handleCreateClient} className="grid gap-4 lg:grid-cols-2">
          {isSuperAdmin && (
            <label className="text-xs font-semibold text-slate-700 lg:col-span-2">
              Organization
              <select
                required
                value={organizationId}
                onChange={(event) => {
                  setOrganizationId(event.target.value);
                  setProjectIds([]);
                }}
                className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal"
              >
                <option value="">Select an organization</option>
                {organizations.map((organization) => <option key={organization.id} value={organization.id}>{organization.name}</option>)}
              </select>
            </label>
          )}
          <label className="text-xs font-semibold text-slate-700">
            Client name
            <input required value={name} onChange={(event) => setName(event.target.value)} className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal" placeholder="Client name" />
          </label>
          <label className="text-xs font-semibold text-slate-700">
            Email address
            <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal" placeholder="client@example.com" />
          </label>
          <label className="text-xs font-semibold text-slate-700 lg:col-span-2">
            Temporary password
            <input required minLength={6} type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal" placeholder="At least 6 characters" />
          </label>
          <fieldset className="rounded-lg border border-slate-200 p-3 lg:col-span-2">
            <legend className="px-1 text-xs font-semibold text-slate-700">Projects this client can access *</legend>
            {availableProjects.length ? (
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {availableProjects.map((project) => (
                  <label key={project.id} className="flex items-start gap-2 rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={projectIds.includes(project.id)}
                      onChange={() => setProjectIds((current) => current.includes(project.id)
                        ? current.filter((id) => id !== project.id)
                        : [...current, project.id]
                      )}
                      className="mt-0.5 h-4 w-4 accent-[#0263b7]"
                    />
                    <span>{project.name}</span>
                  </label>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">{isSuperAdmin && !organizationId ? "Select an organization first." : "Create a project before adding a client account."}</p>
            )}
          </fieldset>
          <div className="flex items-center justify-between gap-3 lg:col-span-2">
            <p className="text-xs text-slate-500">{projectIds.length} project{projectIds.length === 1 ? "" : "s"} selected</p>
            <button type="submit" disabled={submitting || !availableProjects.length || !projectIds.length || (isSuperAdmin && !organizationId)} className="rounded-lg bg-[#0263b7] px-4 py-2 text-sm font-semibold text-white hover:bg-[#025197] disabled:cursor-not-allowed disabled:opacity-50">
              {submitting ? "Creating..." : "Create Client"}
            </button>
          </div>
        </form>
      </section>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-4">
          <h3 className="font-bold text-slate-900">Client Accounts ({clients.length})</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Client</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Allowed projects</th>
                <th className="px-5 py-3">Last login</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {clients.map((client) => {
                const allowedProjects = projects
                  .filter((project) => client.project_ids?.includes(project.id))
                  .map((project) => project.name);
                const lastLogin = latestLoginByUser.get(client.id);
                return (
                  <tr key={client.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-semibold text-slate-800">{client.name}</td>
                    <td className="px-5 py-3 text-slate-600">{client.email}</td>
                    <td className="px-5 py-3 text-slate-600">{allowedProjects.length ? allowedProjects.join(", ") : "No projects assigned"}</td>
                    <td className="px-5 py-3 text-slate-600">{lastLogin ? formatLoginTime(lastLogin) : "Never logged in"}</td>
                  </tr>
                );
              })}
              {!clients.length && <tr><td colSpan={4} className="px-5 py-8 text-center text-slate-500">No client accounts yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-[#0263b7]" />
            <div>
              <h3 className="font-bold text-slate-900">Client Login History ({filteredLogins.length})</h3>
              <p className="mt-0.5 text-xs text-slate-500">Times are shown in Pakistan Standard Time.</p>
            </div>
          </div>
          <label className="relative block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search clients..." className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm sm:w-64" />
          </label>
          <button
            type="button"
            onClick={() => setHistoryRefresh((current) => current + 1)}
            aria-label="Refresh client login history"
            title="Refresh login history"
            className="rounded-lg border border-slate-300 p-2 text-slate-600 hover:bg-slate-50"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="bg-[#0263b7] text-xs uppercase tracking-wide text-white">
              <tr>
                <th className="px-5 py-3">Client</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Login time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogins.map((login) => (
                <tr key={login.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-semibold text-slate-800">{login.client_name}</td>
                  <td className="px-5 py-3 text-slate-600">{login.client_email}</td>
                  <td className="px-5 py-3 text-slate-600"><span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-slate-400" />{formatLoginTime(login.logged_in_at)}</span></td>
                </tr>
              ))}
              {!loadingHistory && !filteredLogins.length && (
                <tr><td colSpan={3} className="px-5 py-10 text-center text-slate-500">{clients.length ? "No client logins have been recorded yet." : "Add a client account to start tracking client logins."}</td></tr>
              )}
              {loadingHistory && <tr><td colSpan={3} className="px-5 py-10 text-center text-slate-500">Loading login history...</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
