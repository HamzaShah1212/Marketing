import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

const managers = new Set(["Admin", "SuperAdmin"]);
const allowedReporters = new Set(["Employee", "Social Media Manager", "Admin", "SuperAdmin"]);

async function prepare(db: Awaited<ReturnType<typeof ensureDbInitialized>>) {
  const mysql = Boolean(process.env.MYSQL_HOST && process.env.MYSQL_DATABASE);
  await db.execute(`CREATE TABLE IF NOT EXISTS daily_updates (
    id ${mysql ? "INT AUTO_INCREMENT PRIMARY KEY" : "INTEGER PRIMARY KEY AUTOINCREMENT"},
    user_id INTEGER NOT NULL,
    organization_id INTEGER,
    work_date TEXT NOT NULL,
    summary TEXT NOT NULL,
    details TEXT NOT NULL,
    links TEXT NOT NULL DEFAULT '[]',
    custom_fields TEXT NOT NULL DEFAULT '[]',
    created_at ${mysql ? "DATETIME DEFAULT CURRENT_TIMESTAMP" : "TEXT DEFAULT (datetime('now'))"}
  )${mysql ? " ENGINE=InnoDB DEFAULT CHARSET=utf8mb4" : ""}`);
}

export async function GET() {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!managers.has(session.role) && !allowedReporters.has(session.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const db = await ensureDbInitialized();
  await prepare(db);
  const rows = await db.execute({
    sql: `SELECT d.*, u.name AS employee_name, u.role AS employee_role
          FROM daily_updates d JOIN users u ON u.id = d.user_id
          WHERE ${session.role === "SuperAdmin" ? "1 = 1" : managers.has(session.role) ? "d.organization_id = ?" : "d.user_id = ?"}
          ORDER BY d.work_date DESC, d.id DESC`,
    args: session.role === "SuperAdmin" ? [] : [managers.has(session.role) ? (session.organization_id || 1) : session.id],
  });
  return NextResponse.json({ updates: rows.rows.map((r) => ({ ...r, id: Number(r.id), user_id: Number(r.user_id), links: JSON.parse(String(r.links || "[]")), custom_fields: JSON.parse(String(r.custom_fields || "[]")) })) });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!allowedReporters.has(session.role)) return NextResponse.json({ error: "Only employees, Social Media Managers, and Admins can submit daily updates." }, { status: 403 });
  try {
    const body = await req.json();
    const summary = String(body.summary || "").trim();
    const details = String(body.details || "").trim();
    const workDate = String(body.work_date || "");
    const date = new Date(`${workDate}T00:00:00Z`);
    if (!summary || !details || !/^\d{4}-\d{2}-\d{2}$/.test(workDate) || Number.isNaN(date.getTime())) return NextResponse.json({ error: "Date, work summary, and details are required." }, { status: 400 });
    const links = Array.isArray(body.links) ? body.links.filter((x: unknown) => typeof x === "string" && /^https?:\/\//i.test(x)).slice(0, 30) : [];
    const customFields = Array.isArray(body.custom_fields) ? body.custom_fields.filter((x: {label?: unknown; value?: unknown}) => typeof x?.label === "string" && typeof x?.value === "string").slice(0, 30) : [];
    const db = await ensureDbInitialized();
    await prepare(db);
    await db.execute({ sql: "INSERT INTO daily_updates (user_id, organization_id, work_date, summary, details, links, custom_fields) VALUES (?, ?, ?, ?, ?, ?, ?)", args: [session.id, session.organization_id, workDate, summary.slice(0, 250), details.slice(0, 10000), JSON.stringify(links), JSON.stringify(customFields)] });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Save daily update error:", error);
    return NextResponse.json({ error: "Could not save daily update." }, { status: 500 });
  }
}
