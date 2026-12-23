import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

const admins = new Set(["Admin", "SuperAdmin"]);
const reporters = new Set(["Admin", "SuperAdmin", "Employee", "Social Media Manager"]);

async function findAccessibleUpdate(id: number, session: NonNullable<Awaited<ReturnType<typeof getSessionUser>>>) {
  const db = await ensureDbInitialized();
  const row = await db.execute({
    sql: `SELECT id FROM daily_updates WHERE id = ? AND ${session.role === "SuperAdmin" ? "1 = 1" : session.role === "Admin" ? "organization_id = ?" : "user_id = ?"} LIMIT 1`,
    args: session.role === "SuperAdmin" ? [id] : [id, session.role === "Admin" ? (session.organization_id || 1) : session.id],
  });
  return row.rows.length ? db : null;
}

export async function PATCH(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!reporters.has(session.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const id = Number((await context.params).id);
  if (!Number.isInteger(id) || id < 1) return NextResponse.json({ error: "Invalid update ID." }, { status: 400 });
  try {
    const db = await findAccessibleUpdate(id, session);
    if (!db) return NextResponse.json({ error: "Daily update not found." }, { status: 404 });
    const body = await req.json();
    const summary = String(body.summary || "").trim();
    const details = String(body.details || "").trim();
    const workDate = String(body.work_date || "");
    const date = new Date(`${workDate}T00:00:00Z`);
    if (!summary || !details || !/^\d{4}-\d{2}-\d{2}$/.test(workDate) || Number.isNaN(date.getTime())) return NextResponse.json({ error: "Date, work summary, and details are required." }, { status: 400 });
    const links = Array.isArray(body.links) ? body.links.filter((x: unknown) => typeof x === "string" && /^https?:\/\//i.test(x)).slice(0, 30) : [];
    const customFields = Array.isArray(body.custom_fields) ? body.custom_fields.filter((x: {label?: unknown; value?: unknown}) => typeof x?.label === "string" && typeof x?.value === "string").slice(0, 30) : [];
    await db.execute({ sql: "UPDATE daily_updates SET work_date = ?, summary = ?, details = ?, links = ?, custom_fields = ? WHERE id = ?", args: [workDate, summary.slice(0, 250), details.slice(0, 10000), JSON.stringify(links), JSON.stringify(customFields), id] });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Update daily report error:", error);
    return NextResponse.json({ error: "Could not update daily report." }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!reporters.has(session.role) && !admins.has(session.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const id = Number((await context.params).id);
  if (!Number.isInteger(id) || id < 1) return NextResponse.json({ error: "Invalid update ID." }, { status: 400 });
  const db = await findAccessibleUpdate(id, session);
  if (!db) return NextResponse.json({ error: "Daily update not found." }, { status: 404 });
  await db.execute({ sql: "DELETE FROM daily_updates WHERE id = ?", args: [id] });
  return NextResponse.json({ ok: true });
}
