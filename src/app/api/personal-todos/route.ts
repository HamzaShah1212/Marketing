import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

function validDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export async function GET() {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = await ensureDbInitialized();
  const result = await db.execute({
    sql: `SELECT id, title, due_date, completed_at, category, created_at
          FROM personal_todos WHERE user_id = ?
          ORDER BY completed_at IS NOT NULL ASC, due_date IS NULL ASC, due_date ASC, id DESC`,
    args: [session.id],
  });
  return NextResponse.json({
    todos: result.rows.map((row) => ({
      id: Number(row.id),
      title: String(row.title),
      due_date: row.due_date ? String(row.due_date).slice(0, 10) : null,
      completed_at: row.completed_at ? String(row.completed_at) : null,
      category: row.category ? String(row.category) : "General",
      created_at: String(row.created_at),
    })),
  });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    const dueDate = body.due_date ? String(body.due_date) : null;
    const category = String(body.category || "General").trim();
    if (!title) return NextResponse.json({ error: "Todo title is required." }, { status: 400 });
    if (title.length > 500) return NextResponse.json({ error: "Todo title must be 500 characters or fewer." }, { status: 400 });
    if (dueDate && !validDate(dueDate)) return NextResponse.json({ error: "Enter a valid due date." }, { status: 400 });

    const db = await ensureDbInitialized();
    const result = await db.execute({
      sql: "INSERT INTO personal_todos (user_id, title, due_date, category) VALUES (?, ?, ?, ?)",
      args: [session.id, title, dueDate, category],
    });
    return NextResponse.json({
      todo: { id: Number(result.lastInsertRowid), title, due_date: dueDate, completed_at: null, category },
    }, { status: 201 });
  } catch (error) {
    console.error("Create personal todo error:", error);
    return NextResponse.json({ error: "Could not add todo." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const id = Number(body.id);
    if (!id) return NextResponse.json({ error: "Todo ID is required." }, { status: 400 });

    const db = await ensureDbInitialized();
    const existing = await db.execute({
      sql: "SELECT id FROM personal_todos WHERE id = ? AND user_id = ? LIMIT 1",
      args: [id, session.id],
    });
    if (!existing.rows.length) return NextResponse.json({ error: "Todo not found." }, { status: 404 });

    if (body.completed !== undefined) {
      if (typeof body.completed !== "boolean") {
        return NextResponse.json({ error: "Completion status is required." }, { status: 400 });
      }
      await db.execute({
        sql: `UPDATE personal_todos
              SET completed_at = CASE WHEN ? = 1 THEN CURRENT_TIMESTAMP ELSE NULL END
              WHERE id = ? AND user_id = ?`,
        args: [body.completed ? 1 : 0, id, session.id],
      });
    }

    if (body.title !== undefined || body.due_date !== undefined || body.category !== undefined) {
      const updates: string[] = [];
      const args: any[] = [];

      if (body.title !== undefined) {
        const title = String(body.title).trim();
        if (!title) return NextResponse.json({ error: "Todo title is required." }, { status: 400 });
        if (title.length > 500) return NextResponse.json({ error: "Todo title must be 500 characters or fewer." }, { status: 400 });
        updates.push("title = ?");
        args.push(title);
      }
      if (body.due_date !== undefined) {
        const dueDate = body.due_date ? String(body.due_date) : null;
        updates.push("due_date = ?");
        args.push(dueDate);
      }
      if (body.category !== undefined) {
        const category = String(body.category).trim() || "General";
        updates.push("category = ?");
        args.push(category);
      }

      if (updates.length > 0) {
        args.push(id, session.id);
        await db.execute({
          sql: `UPDATE personal_todos SET ${updates.join(", ")} WHERE id = ? AND user_id = ?`,
          args,
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Update personal todo error:", error);
    return NextResponse.json({ error: "Could not update todo." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = Number(new URL(req.url).searchParams.get("id") || 0);
  if (!id) return NextResponse.json({ error: "Todo ID is required." }, { status: 400 });
  const db = await ensureDbInitialized();
  const existing = await db.execute({
    sql: "SELECT id FROM personal_todos WHERE id = ? AND user_id = ? LIMIT 1",
    args: [id, session.id],
  });
  if (!existing.rows.length) return NextResponse.json({ error: "Todo not found." }, { status: 404 });
  await db.execute({
    sql: "DELETE FROM personal_todos WHERE id = ? AND user_id = ?",
    args: [id, session.id],
  });
  return NextResponse.json({ success: true });
}
