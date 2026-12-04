import { notFound } from "next/navigation";
import { ensureDbInitialized } from "@/lib/db";

type PageProps = { params: Promise<{ token: string }> };
type Metric = { label: string; value: string; change: string };
type WorkItem = { title: string; status: string };
type SharedLink = { title: string; url: string };

export const dynamic = "force-dynamic";

export default async function ClientReportPage({ params }: PageProps) {
  const { token } = await params;
  if (!/^[a-f0-9]{64}$/.test(token)) notFound();

  const db = await ensureDbInitialized();
  const result = await db.execute({
    sql: `SELECT r.title, r.report_type, r.period_label, r.metrics, r.summary,
                 r.work_items, r.next_plan, r.links, r.image_paths, r.published_at,
                 p.name AS project_name
          FROM client_reports r
          JOIN projects p ON p.id = r.project_id
          WHERE r.share_token = ? AND r.status = 'Published'
          LIMIT 1`,
    args: [token],
  });
  const row = result.rows[0];
  if (!row) notFound();

  const metrics = JSON.parse(String(row.metrics || "[]")) as Metric[];
  const workItems = JSON.parse(String(row.work_items || "[]")) as WorkItem[];
  const links = JSON.parse(String(row.links || "[]")) as SharedLink[];
  const images = JSON.parse(String(row.image_paths || "[]")) as string[];
  const imageUrl = (filename: string) =>
    `/api/shared-client-reports/${token}/images/${encodeURIComponent(filename)}`;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-8">
      <article className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <header className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-6 py-10 text-white sm:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">
            {String(row.project_name)}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {String(row.title)}
          </h1>
          <p className="mt-3 text-blue-100">{String(row.period_label)}</p>
          <span className="mt-4 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
            {String(row.report_type || "Monthly")} report
          </span>
        </header>

        <div className="space-y-10 px-6 py-8 sm:px-10 sm:py-10">
          {metrics.length > 0 && (
            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map((metric, index) => (
                <div key={`${metric.label}-${index}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-medium text-slate-500">{metric.label}</p>
                  <p className="mt-2 text-3xl font-bold">{metric.value}</p>
                  {metric.change && <p className="mt-2 text-sm text-emerald-700">{metric.change}</p>}
                </div>
              ))}
            </section>
          )}

          {String(row.summary || "").trim() && (
            <section>
              <h2 className="text-xl font-bold">Executive Summary</h2>
              <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-600">{String(row.summary)}</p>
            </section>
          )}

          {workItems.length > 0 && (
            <section>
              <h2 className="text-xl font-bold">Work Completed</h2>
              <ul className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200">
                {workItems.map((item, index) => (
                  <li key={`${item.title}-${index}`} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                    <span className="font-medium">{item.title}</span>
                    {item.status && <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">{item.status}</span>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {String(row.next_plan || "").trim() && (
            <section>
              <h2 className="text-xl font-bold">Next Steps</h2>
              <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-600">{String(row.next_plan)}</p>
            </section>
          )}

          {links.length > 0 && (
            <section>
              <h2 className="text-xl font-bold">Shared links</h2>
              <ul className="mt-4 space-y-3">
                {links.map((link, index) => {
                  let safeUrl: string;
                  try {
                    const parsed = new URL(link.url);
                    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
                    safeUrl = parsed.toString();
                  } catch {
                    return null;
                  }
                  return (
                    <li key={`${link.title}-${index}`}>
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 font-semibold text-blue-800 hover:bg-blue-100"
                      >
                        {link.title}
                        <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {images.length > 0 && (
            <section>
              <h2 className="text-xl font-bold">Project Gallery</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {images.map((filename) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={filename} src={imageUrl(filename)} alt="Project report" className="h-64 w-full rounded-2xl border border-slate-200 object-cover" />
                ))}
              </div>
            </section>
          )}
          <p className="border-t border-slate-100 pt-5 text-xs text-slate-400">
            This report is shared in read-only mode.
          </p>
        </div>
      </article>
    </main>
  );
}
