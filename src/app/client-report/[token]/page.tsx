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
    sql: `SELECT r.title, r.report_type, r.report_template, r.period_label, r.metrics,
                 r.summary, r.work_items, r.next_plan, r.links, r.image_paths,
                 r.published_at, p.name AS project_name
          FROM client_reports r
          JOIN projects p ON p.id = r.project_id
          WHERE r.share_token = ? AND r.status = 'Published'
          LIMIT 1`,
    args: [token],
  });
  const row = result.rows[0];
  if (!row) notFound();

  const isExecutive = row.report_template === "executive";
  const metrics = JSON.parse(String(row.metrics || "[]")) as Metric[];
  const workItems = JSON.parse(String(row.work_items || "[]")) as WorkItem[];
  const links = JSON.parse(String(row.links || "[]")) as SharedLink[];
  const images = JSON.parse(String(row.image_paths || "[]")) as string[];
  const imageUrl = (filename: string) =>
    `/api/shared-client-reports/${token}/images/${encodeURIComponent(filename)}`;
  const headingClass = isExecutive
    ? "border-b border-blue-500 pb-1 text-base font-bold text-[#203c5f]"
    : "text-xl font-bold text-slate-900";

  const summarySection = String(row.summary || "").trim() ? (
    <section>
      <h2 className={headingClass}>
        {isExecutive ? "1. " : ""}Executive Summary
      </h2>
      <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-600">
        {String(row.summary)}
      </p>
    </section>
  ) : null;

  const workSection = workItems.length > 0 ? (
    <section>
      <h2 className={headingClass}>
        {isExecutive ? "2. Key Highlights" : "Work Completed"}
      </h2>
      {isExecutive ? (
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-6 text-slate-700 marker:text-blue-700">
          {workItems.map((item, index) => (
            <li key={`${item.title}-${index}`}>
              {item.title}
              {item.status && (
                <span className="ml-2 text-sm text-slate-500">({item.status})</span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200">
          {workItems.map((item, index) => (
            <li
              key={`${item.title}-${index}`}
              className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
            >
              <span className="font-medium">{item.title}</span>
              {item.status && (
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  {item.status}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  ) : null;

  const metricsSection = metrics.length > 0 ? (
    <section>
      <h2 className={`${headingClass} ${isExecutive ? "mb-3" : "mb-4"}`}>
        {isExecutive ? "3. Performance Summary" : "Key Numbers"}
      </h2>
      {isExecutive ? (
        <div className="overflow-hidden border border-slate-300">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#203c5f] text-white">
              <tr>
                <th className="border border-slate-300 px-3 py-2">Metric</th>
                <th className="border border-slate-300 px-3 py-2">Result</th>
                <th className="border border-slate-300 px-3 py-2">Notes</th>
              </tr>
            </thead>
            <tbody>
              {metrics.map((metric, index) => (
                <tr key={`${metric.label}-${index}`} className={index % 2 ? "bg-slate-50" : "bg-white"}>
                  <td className="border border-slate-200 px-3 py-2 font-semibold">{metric.label}</td>
                  <td className="border border-slate-200 px-3 py-2 text-center">{metric.value}</td>
                  <td className="border border-slate-200 px-3 py-2">{metric.change}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <div key={`${metric.label}-${index}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-medium text-slate-500">{metric.label}</p>
              <p className="mt-2 text-3xl font-bold">{metric.value}</p>
              {metric.change && <p className="mt-2 text-sm text-emerald-700">{metric.change}</p>}
            </div>
          ))}
        </div>
      )}
    </section>
  ) : null;

  const nextPlanSection = String(row.next_plan || "").trim() ? (
    <section>
      <h2 className={headingClass}>
        {isExecutive ? "4. Next Steps" : "Next Steps"}
      </h2>
      <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-600">
        {String(row.next_plan)}
      </p>
    </section>
  ) : null;

  const linksSection = links.length > 0 ? (
    <section>
      <h2 className={headingClass}>
        {isExecutive ? "5. Reference Links" : "Shared Links"}
      </h2>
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
                className={`inline-flex items-center gap-2 font-semibold ${
                  isExecutive
                    ? "text-[#205b91] underline underline-offset-2"
                    : "rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-blue-800 hover:bg-blue-100"
                }`}
              >
                {link.title}
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  ) : null;

  const imagesSection = images.length > 0 ? (
    <section>
      <h2 className={headingClass}>
        {isExecutive ? "6. Supporting Images" : "Project Gallery"}
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((filename) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={filename}
            src={imageUrl(filename)}
            alt="Project report"
            className={`w-full object-cover ${
              isExecutive
                ? "h-56 border border-slate-300"
                : "h-64 rounded-2xl border border-slate-200"
            }`}
          />
        ))}
      </div>
    </section>
  ) : null;

  return (
    <main className={`min-h-screen px-4 py-8 text-slate-900 sm:px-8 ${isExecutive ? "bg-slate-200" : "bg-slate-50"}`}>
      <article
        className={`mx-auto overflow-hidden border bg-white ${
          isExecutive
            ? "max-w-4xl border-slate-300 shadow-md"
            : "max-w-5xl rounded-3xl border-slate-200 shadow-sm"
        }`}
      >
        <header
          className={`px-6 py-8 text-white sm:px-10 ${
            isExecutive
              ? "bg-[#203c5f] sm:py-9"
              : "bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 sm:py-10"
          }`}
        >
          <p className={`font-semibold uppercase ${isExecutive ? "tracking-[0.16em] text-lg" : "tracking-[0.2em] text-sm text-blue-200"}`}>
            {String(row.project_name)}
          </p>
          <h1 className={`mt-3 font-bold tracking-tight ${isExecutive ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"}`}>
            {String(row.title)}
          </h1>
          <p className={`mt-3 ${isExecutive ? "text-sm text-blue-100" : "text-blue-100"}`}>
            {String(row.report_type || "Monthly")} Report&nbsp; | &nbsp;{String(row.period_label)}
          </p>
        </header>

        {isExecutive && (
          <div className="px-6 pt-6 sm:px-10">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <tbody>
                <tr>
                  <th className="w-1/4 border border-slate-300 bg-slate-100 px-3 py-2 text-[#203c5f]">Report Period</th>
                  <td className="border border-slate-300 px-3 py-2">{String(row.period_label)}</td>
                  <th className="w-1/4 border border-slate-300 bg-slate-100 px-3 py-2 text-[#203c5f]">Report Type</th>
                  <td className="border border-slate-300 px-3 py-2">{String(row.report_type || "Monthly")}</td>
                </tr>
                <tr>
                  <th className="border border-slate-300 bg-slate-100 px-3 py-2 text-[#203c5f]">Submitted To</th>
                  <td colSpan={3} className="border border-slate-300 px-3 py-2">{String(row.project_name)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <div className={`space-y-8 px-6 py-7 sm:px-10 sm:py-9 ${isExecutive ? "text-[15px]" : "space-y-10"}`}>
          {isExecutive ? (
            <>
              {summarySection}
              {workSection}
              {metricsSection}
            </>
          ) : (
            <>
              {metricsSection}
              {summarySection}
              {workSection}
            </>
          )}
          {nextPlanSection}
          {linksSection}
          {imagesSection}
          <p className={`border-t pt-5 text-xs ${isExecutive ? "border-slate-300 text-slate-500" : "border-slate-100 text-slate-400"}`}>
            This report is shared in read-only mode.
          </p>
        </div>
      </article>
    </main>
  );
}
