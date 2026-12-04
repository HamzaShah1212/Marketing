import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { ensureDbInitialized } from "@/lib/db";

type RouteContext = { params: Promise<{ id: string }> };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function getAuthorizedReport(id: number) {
  const session = await getSessionUser();
  if (
    !session ||
    (session.role !== "Admin" && session.role !== "SuperAdmin")
  ) {
    return { response: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  }
  const db = await ensureDbInitialized();
  const result = await db.execute({
    sql: "SELECT id, organization_id FROM client_reports WHERE id = ? LIMIT 1",
    args: [id],
  });
  const report = result.rows[0];
  if (
    !report ||
    (session.role !== "SuperAdmin" &&
      Number(report.organization_id) !== (session.organization_id || 1))
  ) {
    return { response: NextResponse.json({ error: "Report not found." }, { status: 404 }) };
  }
  return { session, db, report };
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const id = Number((await context.params).id);
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: "Invalid report ID." }, { status: 400 });
  }
  const authorized = await getAuthorizedReport(id);
  if ("response" in authorized) return authorized.response;

  try {
    const body: unknown = await request.json();
    if (!isRecord(body)) {
      return NextResponse.json({ error: "Invalid report content." }, { status: 400 });
    }
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const periodLabel =
      typeof body.period_label === "string" ? body.period_label.trim() : "";
    const metrics = body.metrics;
    const workItems = body.work_items;
    const summary = typeof body.summary === "string" ? body.summary : "";
    const nextPlan = typeof body.next_plan === "string" ? body.next_plan : "";
    const status = body.status === "Published" ? "Published" : "Draft";
    if (
      !title ||
      !periodLabel ||
      !Array.isArray(metrics) ||
      !Array.isArray(workItems) ||
      metrics.some((item) => !isRecord(item)) ||
      workItems.some((item) => !isRecord(item)) ||
      metrics.length > 12 ||
      workItems.length > 50 ||
      (body.summary !== undefined && typeof body.summary !== "string") ||
      (body.next_plan !== undefined && typeof body.next_plan !== "string")
    ) {
      return NextResponse.json({ error: "Invalid report content." }, { status: 400 });
    }

    const cleanMetrics = metrics.map((item: unknown) => {
      if (!isRecord(item)) return { label: "", value: "", change: "" };
      const metric = item;
      return {
        label: typeof metric.label === "string" ? metric.label.trim().slice(0, 80) : "",
        value: typeof metric.value === "string" ? metric.value.trim().slice(0, 80) : "",
        change: typeof metric.change === "string" ? metric.change.trim().slice(0, 100) : "",
      };
    });
    const cleanWorkItems = workItems.map((item: unknown) => {
      if (!isRecord(item)) return { title: "", status: "" };
      const work = item;
      return {
        title: typeof work.title === "string" ? work.title.trim().slice(0, 200) : "",
        status: typeof work.status === "string" ? work.status.trim().slice(0, 60) : "",
      };
    });

    await authorized.db.execute({
      sql: `UPDATE client_reports
            SET title = ?, period_label = ?, metrics = ?, summary = ?, work_items = ?,
                next_plan = ?, status = ?,
                published_at = CASE WHEN ? = 'Published' THEN datetime('now') ELSE NULL END,
                updated_at = datetime('now')
            WHERE id = ?`,
      args: [
        title.slice(0, 255),
        periodLabel.slice(0, 100),
        JSON.stringify(cleanMetrics),
        summary.slice(0, 10000),
        JSON.stringify(cleanWorkItems),
        nextPlan.slice(0, 10000),
        status,
        status,
        id,
      ],
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Update client report error:", error);
    return NextResponse.json(
      { error: "Failed to update client report." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const id = Number((await context.params).id);
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: "Invalid report ID." }, { status: 400 });
  }
  const authorized = await getAuthorizedReport(id);
  if ("response" in authorized) return authorized.response;
  await authorized.db.execute({
    sql: "DELETE FROM client_reports WHERE id = ?",
    args: [id],
  });
  return NextResponse.json({ success: true });
}
