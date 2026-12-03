import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await ensureDbInitialized();
  const isSuper = session.role === "SuperAdmin";
  const res = await db.execute({
    sql: `SELECT id, name, description, start_date, end_date, organization_id, created_by, created_at
          FROM projects
          ${isSuper ? "" : "WHERE organization_id = ?"}
          ORDER BY LOWER(name) ASC, id ASC`,
    args: isSuper ? [] : [session.organization_id || 1],
  });

  const projects = res.rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    description: r.description ? String(r.description) : null,
    start_date: r.start_date ? String(r.start_date) : null,
    end_date: r.end_date ? String(r.end_date) : null,
    organization_id: r.organization_id ? Number(r.organization_id) : null,
    created_by: r.created_by ? Number(r.created_by) : null,
    created_at: String(r.created_at),
  }));

  return NextResponse.json({ projects });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || (session.role !== "Admin" && session.role !== "SuperAdmin")) {
    return NextResponse.json(
      { error: "Only Admins can create projects." },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const description = String(body.description || "").trim();
    const orgId =
      session.role === "SuperAdmin" && body.organization_id
        ? Number(body.organization_id)
        : session.organization_id || 1;

    if (!name) {
      return NextResponse.json(
        { error: "Project name is required." },
        { status: 400 }
      );
    }

    const db = await ensureDbInitialized();
    const result = await db.execute({
      sql: "INSERT INTO projects (name, description, organization_id, created_by) VALUES (?, ?, ?, ?)",
      args: [name, description || null, orgId, session.id],
    });

    return NextResponse.json(
      {
        project: {
          id: Number(result.lastInsertRowid),
          name,
          description: description || null,
          organization_id: orgId,
          created_by: session.id,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Create project error:", err);
    return NextResponse.json(
      { error: "Failed to create project." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || (session.role !== "Admin" && session.role !== "SuperAdmin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  if (!id) {
    return NextResponse.json({ error: "Project ID required" }, { status: 400 });
  }
  const db = await ensureDbInitialized();
  if (session.role !== "SuperAdmin") {
    const projRes = await db.execute({
      sql: "SELECT organization_id FROM projects WHERE id = ? LIMIT 1",
      args: [id],
    });
    if (
      !projRes.rows[0] ||
      Number(projRes.rows[0].organization_id) !== session.organization_id
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }
  await db.execute({ sql: "DELETE FROM projects WHERE id = ?", args: [id] });
  return NextResponse.json({ success: true });
}
