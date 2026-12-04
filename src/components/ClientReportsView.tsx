"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Copy,
  FileImage,
  Plus,
  Send,
  Trash2,
} from "lucide-react";
import type { ProjectDTO } from "@/lib/types";

type Metric = { label: string; value: string; change: string };
type WorkItem = { title: string; status: string };
type SharedLink = { title: string; url: string };
type Report = {
  id: number;
  project_id: number;
  project_name: string;
  title: string;
  report_type: "Weekly" | "Monthly";
  report_template: "modern" | "executive";
  period_label: string;
  metrics: Metric[];
  summary: string;
  work_items: WorkItem[];
  next_plan: string;
  links: SharedLink[];
  image_paths: string[];
  status: "Draft" | "Published";
  share_token: string;
  updated_at: string;
};

interface ClientReportsViewProps {
  projects: ProjectDTO[];
}

const emptyMetric = (): Metric => ({ label: "", value: "", change: "" });
const emptyWorkItem = (): WorkItem => ({ title: "", status: "Completed" });
const emptyLink = (): SharedLink => ({ title: "", url: "" });

export default function ClientReportsView({ projects }: ClientReportsViewProps) {
  const [reports, setReports] = useState<Report[]>([]);
  const [reportId, setReportId] = useState<number | null>(null);
  const [projectId, setProjectId] = useState(projects[0]?.id || 0);
  const [title, setTitle] = useState("");
  const [reportType, setReportType] = useState<"Weekly" | "Monthly">("Monthly");
  const [reportTemplate, setReportTemplate] = useState<"modern" | "executive">("modern");
  const [period, setPeriod] = useState("");
  const [metrics, setMetrics] = useState<Metric[]>([emptyMetric()]);
  const [summary, setSummary] = useState("");
  const [workItems, setWorkItems] = useState<WorkItem[]>([emptyWorkItem()]);
  const [nextPlan, setNextPlan] = useState("");
  const [links, setLinks] = useState<SharedLink[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const selectedReport = reports.find((report) => report.id === reportId) || null;
  const shareUrl = selectedReport
    ? `${typeof window === "undefined" ? "" : window.location.origin}/client-report/${selectedReport.share_token}`
    : "";
  const imagePreviews = useMemo(
    () => imageFiles.map((file) => ({ file, url: URL.createObjectURL(file) })),
    [imageFiles]
  );
  useEffect(
    () => () => imagePreviews.forEach(({ url }) => URL.revokeObjectURL(url)),
    [imagePreviews]
  );

  async function loadReports() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/client-reports");
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load reports.");
      setReports(data.reports || []);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Could not load reports.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    fetch("/api/client-reports")
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not load reports.");
        if (active) setReports(data.reports || []);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Could not load reports.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function clearEditor() {
    setReportId(null);
    setProjectId(projects[0]?.id || 0);
    setTitle("");
    setReportType("Monthly");
    setReportTemplate("modern");
    setPeriod("");
    setMetrics([emptyMetric()]);
    setSummary("");
    setWorkItems([emptyWorkItem()]);
    setNextPlan("");
    setLinks([]);
    setImageFiles([]);
    setError("");
    setNotice("");
  }

  function selectReport(report: Report) {
    setReportId(report.id);
    setProjectId(report.project_id);
    setTitle(report.title);
    setReportType(report.report_type || "Monthly");
    setReportTemplate(report.report_template || "modern");
    setPeriod(report.period_label);
    setMetrics(report.metrics.length ? report.metrics : [emptyMetric()]);
    setSummary(report.summary);
    setWorkItems(report.work_items.length ? report.work_items : [emptyWorkItem()]);
    setNextPlan(report.next_plan);
    setLinks(report.links || []);
    setImageFiles([]);
    setError("");
    setNotice("");
  }

  async function parseResponse(response: Response) {
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Request failed.");
    return data;
  }

  async function saveReport(publish: boolean) {
    if (!projectId || !title.trim() || !period.trim()) {
      setError("Choose a project and enter a report title and period.");
      return;
    }
    setSaving(true);
    setError("");
    setNotice("");
    try {
      let id = reportId;
      if (!id) {
        const created = await parseResponse(
          await fetch("/api/client-reports", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              project_id: projectId,
              title: title.trim(),
              report_type: reportType,
              report_template: reportTemplate,
              period_label: period.trim(),
            }),
          })
        );
        id = created.id as number;
        setReportId(id);
      }

      const reportBody = {
        title,
        report_type: reportType,
        report_template: reportTemplate,
        period_label: period,
        metrics: metrics.filter((metric) => metric.label.trim() || metric.value.trim()),
        summary,
        work_items: workItems.filter((item) => item.title.trim()),
        next_plan: nextPlan,
        links: links.filter((link) => link.title.trim() || link.url.trim()),
        status: "Draft",
      };
      await parseResponse(
        await fetch(`/api/client-reports/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(reportBody),
        })
      );

      if (imageFiles.length) {
        const formData = new FormData();
        imageFiles.forEach((file) => formData.append("images", file));
        await parseResponse(
          await fetch(`/api/client-reports/${id}/images`, {
            method: "POST",
            body: formData,
          })
        );
        setImageFiles([]);
      }

      if (publish) {
        await parseResponse(
          await fetch(`/api/client-reports/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...reportBody, status: "Published" }),
          })
        );
      }

      const currentId = id;
      await loadReports();
      setReportId(currentId);
      setNotice(publish ? "Report published and ready to share." : "Draft saved.");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save report.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteReport() {
    if (!reportId || !confirm("Delete this client report? The shared link will stop working.")) return;
    setSaving(true);
    setError("");
    try {
      await parseResponse(await fetch(`/api/client-reports/${reportId}`, { method: "DELETE" }));
      clearEditor();
      await loadReports();
      setNotice("Report deleted.");
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete report.");
    } finally {
      setSaving(false);
    }
  }

  async function copyShareLink() {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setNotice("Client link copied.");
    } catch {
      setError("Could not copy the link. Copy it from the preview field instead.");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";
  const sectionClass = "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Client Reports</h1>
          <p className="mt-1 text-sm text-slate-500">
            Prepare a project update and share it with clients in read-only mode.
          </p>
        </div>
        <button
          type="button"
          onClick={clearEditor}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0263b7] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#025197]"
        >
          <Plus className="h-4 w-4" /> New report
        </button>
      </div>

      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      {notice && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{notice}</p>}

      <div className="grid items-start gap-5 xl:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="font-bold text-slate-900">Reports</h2>
            <p className="mt-1 text-xs text-slate-500">Organized by project</p>
          </div>
          <div className="max-h-[70vh] overflow-y-auto p-2">
            {loading ? (
              <p className="px-3 py-5 text-sm text-slate-500">Loading reports…</p>
            ) : reports.length ? (
              reports.map((report) => (
                <button
                  type="button"
                  key={report.id}
                  onClick={() => selectReport(report)}
                  className={`mb-1 w-full rounded-xl px-3 py-3 text-left transition ${
                    report.id === reportId ? "bg-blue-50 ring-1 ring-blue-200" : "hover:bg-slate-50"
                  }`}
                >
                  <span className="block truncate text-sm font-semibold text-slate-800">{report.title}</span>
                  <span className="mt-1 block truncate text-xs text-slate-500">{report.project_name} · {report.report_type || "Monthly"} · {report.period_label}</span>
                  <span className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    report.status === "Published" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                  }`}>{report.status}</span>
                </button>
              ))
            ) : (
              <p className="px-3 py-5 text-sm text-slate-500">No reports yet. Create your first report.</p>
            )}
          </div>
        </aside>

        <div className="space-y-5">
          <section className={sectionClass}>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{reportId ? "Edit report" : "Create report"}</h2>
                <p className="mt-1 text-sm text-slate-500">Only published reports can be opened by clients.</p>
              </div>
              {reportId && (
                <button type="button" disabled={saving} onClick={deleteReport} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50">
                  <Trash2 className="h-4 w-4" /> Delete
                </button>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-slate-700">
                Client / Project
                <select className={`${inputClass} mt-1.5`} value={projectId} disabled={Boolean(reportId)} onChange={(event) => setProjectId(Number(event.target.value))}>
                  <option value={0}>Select project</option>
                  {projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-700">
                Report frequency
                <select className={`${inputClass} mt-1.5`} value={reportType} onChange={(event) => setReportType(event.target.value as "Weekly" | "Monthly")}>
                  <option value="Weekly">Weekly report</option>
                  <option value="Monthly">Monthly report</option>
                </select>
              </label>
              <fieldset className="text-sm font-semibold text-slate-700 sm:col-span-2">
                <legend>Report template</legend>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    aria-pressed={reportTemplate === "modern"}
                    onClick={() => setReportTemplate("modern")}
                    className={`rounded-xl border p-4 text-left transition ${
                      reportTemplate === "modern"
                        ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <span className="block font-bold text-slate-900">Modern dashboard</span>
                    <span className="mt-1 block text-xs font-normal text-slate-500">
                      Spacious cards and a contemporary web layout.
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={reportTemplate === "executive"}
                    onClick={() => setReportTemplate("executive")}
                    className={`rounded-xl border p-4 text-left transition ${
                      reportTemplate === "executive"
                        ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <span className="block font-bold text-slate-900">Executive document</span>
                    <span className="mt-1 block text-xs font-normal text-slate-500">
                      Formal navy header, report details, numbered sections, and tables.
                    </span>
                  </button>
                </div>
              </fieldset>
              <label className="text-sm font-semibold text-slate-700">
                Reporting period
                <input className={`${inputClass} mt-1.5`} value={period} onChange={(event) => setPeriod(event.target.value)} placeholder={reportType === "Weekly" ? "e.g. Dec 1–7, 2026" : "e.g. December 2026"} />
              </label>
              <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                Report title
                <input className={`${inputClass} mt-1.5`} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Monthly project performance" />
              </label>
            </div>
          </section>

          <section className={sectionClass}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">Key numbers</h2>
                <p className="mt-1 text-xs text-slate-500">Add the metrics clients should see.</p>
              </div>
              <button type="button" disabled={metrics.length >= 12} onClick={() => setMetrics([...metrics, emptyMetric()])} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">
                <Plus className="mr-1 inline h-3.5 w-3.5" /> Add metric
              </button>
            </div>
            <div className="space-y-3">
              {metrics.map((metric, index) => (
                <div key={index} className="grid gap-2 sm:grid-cols-[1fr_0.8fr_1.2fr_auto]">
                  <input aria-label="Metric label" className={inputClass} value={metric.label} onChange={(event) => setMetrics(metrics.map((item, i) => i === index ? { ...item, label: event.target.value } : item))} placeholder="Metric label" />
                  <input aria-label="Metric value" className={inputClass} value={metric.value} onChange={(event) => setMetrics(metrics.map((item, i) => i === index ? { ...item, value: event.target.value } : item))} placeholder="Value" />
                  <input aria-label="Metric change" className={inputClass} value={metric.change} onChange={(event) => setMetrics(metrics.map((item, i) => i === index ? { ...item, change: event.target.value } : item))} placeholder="Change or context" />
                  <button type="button" aria-label="Remove metric" disabled={metrics.length === 1} onClick={() => setMetrics(metrics.filter((_, i) => i !== index))} className="rounded-lg px-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-30"><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
          </section>

          <section className={sectionClass}>
            <h2 className="font-bold text-slate-900">Executive summary</h2>
            <textarea className={`${inputClass} mt-3 min-h-32 resize-y`} value={summary} onChange={(event) => setSummary(event.target.value)} placeholder="Summarize performance, outcomes, and important context for the client." />
          </section>

          <section className={sectionClass}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">Work items</h2>
                <p className="mt-1 text-xs text-slate-500">Highlight delivered work and progress.</p>
              </div>
              <button type="button" disabled={workItems.length >= 50} onClick={() => setWorkItems([...workItems, emptyWorkItem()])} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">
                <Plus className="mr-1 inline h-3.5 w-3.5" /> Add item
              </button>
            </div>
            <div className="space-y-3">
              {workItems.map((item, index) => (
                <div key={index} className="grid gap-2 sm:grid-cols-[1fr_180px_auto]">
                  <input aria-label="Work item" className={inputClass} value={item.title} onChange={(event) => setWorkItems(workItems.map((work, i) => i === index ? { ...work, title: event.target.value } : work))} placeholder="What was completed or is in progress?" />
                  <select aria-label="Work item status" className={inputClass} value={item.status} onChange={(event) => setWorkItems(workItems.map((work, i) => i === index ? { ...work, status: event.target.value } : work))}>
                    <option>Completed</option><option>In progress</option><option>Planned</option><option>Blocked</option>
                  </select>
                  <button type="button" aria-label="Remove work item" disabled={workItems.length === 1} onClick={() => setWorkItems(workItems.filter((_, i) => i !== index))} className="rounded-lg px-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-30"><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
          </section>

          <section className={sectionClass}>
            <h2 className="font-bold text-slate-900">Next steps</h2>
            <textarea className={`${inputClass} mt-3 min-h-28 resize-y`} value={nextPlan} onChange={(event) => setNextPlan(event.target.value)} placeholder="Outline upcoming priorities and planned work." />
          </section>

          <section className={sectionClass}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">Links to share</h2>
                <p className="mt-1 text-xs text-slate-500">Add documents, designs, dashboards, or other client resources.</p>
              </div>
              <button type="button" disabled={links.length >= 20} onClick={() => setLinks([...links, emptyLink()])} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">
                <Plus className="mr-1 inline h-3.5 w-3.5" /> Add link
              </button>
            </div>
            {links.length === 0 && <p className="text-sm text-slate-500">No share links added.</p>}
            <div className="space-y-3">
              {links.map((link, index) => (
                <div key={index} className="grid gap-2 sm:grid-cols-[0.8fr_1.2fr_auto]">
                  <input aria-label="Link title" className={inputClass} value={link.title} onChange={(event) => setLinks(links.map((item, i) => i === index ? { ...item, title: event.target.value } : item))} placeholder="Link name (e.g. Design file)" />
                  <input aria-label="Share URL" type="url" className={inputClass} value={link.url} onChange={(event) => setLinks(links.map((item, i) => i === index ? { ...item, url: event.target.value } : item))} placeholder="https://..." />
                  <button type="button" aria-label="Remove link" onClick={() => setLinks(links.filter((_, i) => i !== index))} className="rounded-lg px-2 text-slate-400 hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
          </section>

          <section className={sectionClass}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">Images</h2>
                <p className="mt-1 text-xs text-slate-500">JPEG, PNG, GIF, or WEBP · max 8 MB each · up to 10 total.</p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                <FileImage className="h-4 w-4" /> Upload images
                <input type="file" accept="image/jpeg,image/png,image/gif,image/webp" multiple className="sr-only" onChange={(event) => setImageFiles((current) => [...current, ...Array.from(event.target.files || [])].slice(0, 10 - (selectedReport?.image_paths.length || 0)))} />
              </label>
            </div>
            {(selectedReport?.image_paths.length || imagePreviews.length > 0) && (
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {selectedReport?.image_paths.map((filename) => (
                  <div key={filename} className="flex h-24 items-center justify-center truncate rounded-xl bg-slate-100 px-2 text-xs text-slate-500" title={filename}>Saved image</div>
                ))}
                {imagePreviews.map(({ file, url }) => (
                  <div key={`${file.name}-${file.lastModified}`} className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={url} alt={file.name} className="h-24 w-full rounded-xl object-cover" />
                    <button type="button" aria-label={`Remove ${file.name}`} onClick={() => setImageFiles((current) => current.filter((entry) => entry !== file))} className="absolute right-1 top-1 rounded-full bg-white/90 p-1 text-slate-700 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {selectedReport?.status === "Published" && (
            <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-bold text-emerald-900">Client share link</h2>
                  <p className="mt-1 text-sm text-emerald-800">Anyone with this link can view the published report.</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={copyShareLink} className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-sm font-semibold text-emerald-800"><Copy className="h-4 w-4" /> Copy</button>
                  <a href={shareUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-2 text-sm font-semibold text-white"><ArrowUpRight className="h-4 w-4" /> Preview</a>
                </div>
              </div>
              <input readOnly value={shareUrl} className={`${inputClass} mt-4 bg-white`} aria-label="Client share link" onFocus={(event) => event.currentTarget.select()} />
            </section>
          )}

          <div className="sticky bottom-3 flex flex-wrap justify-end gap-2 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur">
            <button type="button" disabled={saving || !projects.length} onClick={() => void saveReport(false)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">
              {saving ? "Saving…" : "Save draft"}
            </button>
            <button type="button" disabled={saving || !projects.length} onClick={() => void saveReport(true)} className="inline-flex items-center gap-2 rounded-xl bg-[#0263b7] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#025197] disabled:opacity-50">
              <Send className="h-4 w-4" /> {saving ? "Saving…" : selectedReport?.status === "Published" ? "Update & publish" : "Publish report"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
