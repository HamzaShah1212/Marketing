import { NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";

type RouteContext = { params: Promise<{ token: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const { token } = await context.params;
  if (!/^[a-f0-9]{64}$/.test(token)) {
    return NextResponse.json({ error: "Report not found." }, { status: 404 });
  }
  const db = await ensureDbInitialized();
  const result = await db.execute({
    sql: `SELECT r.title, r.report_type, r.report_template, r.period_label, r.metrics, r.summary,
                 r.work_items, r.next_plan, r.links, r.image_paths, r.published_at,
                 p.name AS project_name
          FROM client_reports r
          JOIN projects p ON p.id = r.project_id
          WHERE r.share_token = ? AND r.status = 'Published'
          LIMIT 1`,
    args: [token],
  });
  const report = result.rows[0];
  if (!report) {
    return NextResponse.json({ error: "Report not found." }, { status: 404 });
  }
  return NextResponse.json(
    {
      report: {
        title: String(report.title),
        report_type: String(report.report_type || "Monthly"),
        report_template: String(report.report_template || "modern"),
        period_label: String(report.period_label),
        project_name: String(report.project_name),
        metrics: JSON.parse(String(report.metrics || "[]")),
        summary: String(report.summary || ""),
        work_items: JSON.parse(String(report.work_items || "[]")),
        next_plan: String(report.next_plan || ""),
        links: JSON.parse(String(report.links || "[]")),
        image_paths: JSON.parse(String(report.image_paths || "[]")),
        published_at: report.published_at ? String(report.published_at) : null,
      },
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
