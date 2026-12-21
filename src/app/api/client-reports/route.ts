import { randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { ensureDbInitialized } from "@/lib/db";

function isAdmin(role: string) {
  return role === "Admin" || role === "SuperAdmin";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function GET() {
  const session = await getSessionUser();
  if (!session || !isAdmin(session.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const db = await ensureDbInitialized();
  const isSuperAdmin = session.role === "SuperAdmin";
  const result = await db.execute({
    sql: `SELECT r.*, p.name AS project_name
          FROM client_reports r
          JOIN projects p ON p.id = r.project_id
          ${isSuperAdmin ? "" : "WHERE r.organization_id = ?"}
          ORDER BY r.updated_at DESC, r.id DESC`,
    args: isSuperAdmin ? [] : [session.organization_id || 1],
  });

  return NextResponse.json({
    reports: result.rows.map((row) => ({
      id: Number(row.id),
      project_id: Number(row.project_id),
      project_name: String(row.project_name),
      title: String(row.title),
      report_type: String(row.report_type || "Monthly"),
      report_template: String(row.report_template || "modern"),
      period_label: String(row.period_label),
      metrics: JSON.parse(String(row.metrics || "[]")),
      summary: row.summary ? String(row.summary) : "",
      work_items: JSON.parse(String(row.work_items || "[]")),
      next_plan: row.next_plan ? String(row.next_plan) : "",
      links: JSON.parse(String(row.links || "[]")),
      image_paths: JSON.parse(String(row.image_paths || "[]")),
      status: String(row.status),
      share_token: String(row.share_token),
      updated_at: String(row.updated_at),
    })),
  });
}

export async function POST(request: NextRequest) {
  const session = await getSessionUser();
  if (!session || !isAdmin(session.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body: unknown = await request.json();
    if (!isRecord(body)) {
      return NextResponse.json({ error: "Invalid report details." }, { status: 400 });
    }
    const projectId = Number(body.project_id);
    const title = String(body.title || "").trim();
    const periodLabel = String(body.period_label || "").trim();
    const reportType =
      body.report_type === undefined ? "Monthly" : body.report_type;
    const reportTemplate =
      body.report_template === undefined ? "modern" : body.report_template;
    if (
      !Number.isInteger(projectId) ||
      projectId < 1 ||
      !title ||
      !periodLabel ||
      (reportType !== "Weekly" && reportType !== "Monthly") ||
      (reportTemplate !== "modern" && reportTemplate !== "executive")
    ) {
      return NextResponse.json(
        { error: "Project, report title, and reporting period are required." },
        { status: 400 }
      );
    }

    const db = await ensureDbInitialized();
    const project = await db.execute({
      sql: "SELECT id, organization_id FROM projects WHERE id = ? LIMIT 1",
      args: [projectId],
    });
    if (
      !project.rows.length ||
      (session.role !== "SuperAdmin" &&
        Number(project.rows[0].organization_id) !==
          (session.organization_id || 1))
    ) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }
    const organizationId = Number(project.rows[0].organization_id);
    const token = randomBytes(32).toString("hex");
    const result = await db.execute({
      sql: `INSERT INTO client_reports
              (organization_id, project_id, title, report_type, report_template, period_label, metrics,
               summary, work_items, next_plan, links, image_paths, status, share_token, created_by)
            VALUES (?, ?, ?, ?, ?, ?, '[]', '', '[]', '', '[]', '[]', 'Draft', ?, ?)`,
      args: [
        organizationId,
        projectId,
        title,
        reportType,
        reportTemplate,
        periodLabel,
        token,
        session.id,
      ],
    });

    return NextResponse.json(
      { id: Number(result.lastInsertRowid), share_token: token },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create client report error:", error);
    return NextResponse.json(
      { error: "Failed to create client report." },
      { status: 500 }
    );
  }
}
