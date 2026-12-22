import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

const TODO_STATUSES = new Set(["Pending", "In Progress", "Paused", "Done"]);

function validDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export async function GET() {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = await ensureDbInitialized();
  const isSuper = session.role === "SuperAdmin";

  const [result, usersRes] = await Promise.all([
    db.execute({
      sql: `SELECT pt.id, pt.user_id, pt.title, pt.due_date, pt.completed_at, pt.category,
                   pt.status, pt.notes, pt.mentioned_user_id, pt.created_at,
                   owner.name AS owner_name,
                   mentioned.name AS mentioned_user_name
            FROM personal_todos pt
            JOIN users owner ON owner.id = pt.user_id
            LEFT JOIN users mentioned ON mentioned.id = pt.mentioned_user_id
            WHERE pt.user_id = ? OR pt.mentioned_user_id = ?
            ORDER BY pt.completed_at IS NOT NULL ASC, pt.due_date IS NULL ASC, pt.due_date ASC, pt.id DESC`,
      args: [session.id, session.id],
    }),
    db.execute({
      sql: `SELECT id, name, role, department
            FROM users
            WHERE status = 'Active'
              AND role NOT IN ('SuperAdmin', 'Client')
              ${isSuper ? "" : "AND organization_id = ?"}
            ORDER BY name ASC`,
      args: isSuper ? [] : [session.organization_id || 1],
    }),
  ]);

  return NextResponse.json({
    todos: result.rows.map((row) => ({
      id: Number(row.id),
      user_id: Number(row.user_id),
      owner_name: String(row.owner_name || ""),
      title: String(row.title),
      due_date: row.due_date ? String(row.due_date).slice(0, 10) : null,
      completed_at: row.completed_at ? String(row.completed_at) : null,
      category: row.category ? String(row.category) : "General",
      status: row.completed_at
        ? "Done"
        : row.status && TODO_STATUSES.has(String(row.status))
          ? String(row.status)
          : "Pending",
      notes: row.notes ? String(row.notes) : null,
      mentioned_user_id: row.mentioned_user_id ? Number(row.mentioned_user_id) : null,
      mentioned_user_name: row.mentioned_user_name ? String(row.mentioned_user_name) : null,
      created_at: String(row.created_at),
    })),
    mentionableUsers: usersRes.rows.map((u) => ({
      id: Number(u.id),
      name: String(u.name),
      role: String(u.role),
      department: u.department ? String(u.department) : null,
    })),
  });
}

async function resolveMentionedUserId(
  db: Awaited<ReturnType<typeof ensureDbInitialized>>,
  rawMentionedId: unknown,
  title: string,
  session: { id: number; role: string; organization_id: number | null }
): Promise<number | null> {
  const explicitId = rawMentionedId ? Number(rawMentionedId) : 0;
  const isSuper = session.role === "SuperAdmin";

  if (explicitId > 0) {
    const res = await db.execute({
      sql: `SELECT id FROM users
            WHERE id = ? AND status = 'Active' AND role NOT IN ('SuperAdmin', 'Client')
              ${isSuper ? "" : "AND organization_id = ?"}
            LIMIT 1`,
      args: isSuper ? [explicitId] : [explicitId, session.organization_id || 1],
    });
    return res.rows.length ? Number(res.rows[0].id) : null;
  }

  // Fallback: detect @Name mention inside title
  const mentionMatches = [...title.matchAll(/@([A-Za-z0-9_.-]+(?:\s+[A-Za-z0-9_.-]+)?)/g)];
  if (!mentionMatches.length) return null;

  const orgUsersRes = await db.execute({
    sql: `SELECT id, name FROM users
          WHERE status = 'Active' AND role NOT IN ('SuperAdmin', 'Client')
            ${isSuper ? "" : "AND organization_id = ?"}`,
    args: isSuper ? [] : [session.organization_id || 1],
  });

  for (const match of mentionMatches) {
    const token = match[1].trim().toLowerCase();
    const matched = orgUsersRes.rows.find((u) => {
      const name = String(u.name).trim().toLowerCase();
      return name === token || name.startsWith(token);
    });
    if (matched) return Number(matched.id);
  }
  return null;
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    const dueDate = body.due_date ? String(body.due_date) : null;
    const category = String(body.category || "General").trim();
    const status = body.status && TODO_STATUSES.has(String(body.status)) ? String(body.status) : "Pending";
    const notes = body.notes ? String(body.notes).trim() : null;
    if (!title) return NextResponse.json({ error: "Todo title is required." }, { status: 400 });
    if (title.length > 500) return NextResponse.json({ error: "Todo title must be 500 characters or fewer." }, { status: 400 });
    if (notes && notes.length > 2000) return NextResponse.json({ error: "Notes must be 2000 characters or fewer." }, { status: 400 });
    if (dueDate && !validDate(dueDate)) return NextResponse.json({ error: "Enter a valid due date." }, { status: 400 });

    const db = await ensureDbInitialized();
    const mentionedUserId = await resolveMentionedUserId(db, body.mentioned_user_id, title, session);

    const result = await db.execute({
      sql: "INSERT INTO personal_todos (user_id, title, due_date, category, status, notes, mentioned_user_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
      args: [session.id, title, dueDate, category, status, notes, mentionedUserId],
    });

    if (mentionedUserId && mentionedUserId !== session.id) {
      const label = category !== "General" ? `a lead (${category})` : "a todo item";
      await db.execute({
        sql: `INSERT INTO notifications (user_id, message, type, task_id, read_status, is_read)
              VALUES (?, ?, 'lead_mention', NULL, 'Unread', 0)`,
        args: [
          mentionedUserId,
          `${session.name} mentioned you in ${label}: "${title}".`,
        ],
      });
    }

    return NextResponse.json({
      todo: {
        id: Number(result.lastInsertRowid),
        user_id: session.id,
        title,
        due_date: dueDate,
        completed_at: null,
        category,
        status,
        notes,
        mentioned_user_id: mentionedUserId,
      },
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
      sql: "SELECT id, user_id, title, category, mentioned_user_id FROM personal_todos WHERE id = ? AND (user_id = ? OR mentioned_user_id = ?) LIMIT 1",
      args: [id, session.id, session.id],
    });
    if (!existing.rows.length) return NextResponse.json({ error: "Todo not found." }, { status: 404 });
    const prevRow = existing.rows[0];

    if (body.completed !== undefined) {
      if (typeof body.completed !== "boolean") {
        return NextResponse.json({ error: "Completion status is required." }, { status: 400 });
      }
      await db.execute({
        sql: `UPDATE personal_todos
              SET status = ?,
                  completed_at = CASE WHEN ? = 1 THEN CURRENT_TIMESTAMP ELSE NULL END
              WHERE id = ? AND (user_id = ? OR mentioned_user_id = ?)`,
        args: [body.completed ? "Done" : "Pending", body.completed ? 1 : 0, id, session.id, session.id],
      });
    }

    if (body.status !== undefined) {
      const nextStatus = String(body.status);
      if (!TODO_STATUSES.has(nextStatus)) {
        return NextResponse.json({ error: "Invalid todo status." }, { status: 400 });
      }
      await db.execute({
        sql: `UPDATE personal_todos
              SET status = ?,
                  completed_at = CASE WHEN ? = 'Done' THEN COALESCE(completed_at, CURRENT_TIMESTAMP) ELSE NULL END
              WHERE id = ? AND (user_id = ? OR mentioned_user_id = ?)`,
        args: [nextStatus, nextStatus, id, session.id, session.id],
      });
    }

    if (
      body.title !== undefined ||
      body.due_date !== undefined ||
      body.category !== undefined ||
      body.notes !== undefined ||
      body.mentioned_user_id !== undefined
    ) {
      const updates: string[] = [];
      const args: (string | number | null)[] = [];
      let nextTitle = String(prevRow.title || "");
      let nextCategory = String(prevRow.category || "General");
      let newMentionedUserId: number | null = prevRow.mentioned_user_id ? Number(prevRow.mentioned_user_id) : null;

      if (body.title !== undefined) {
        const title = String(body.title).trim();
        if (!title) return NextResponse.json({ error: "Todo title is required." }, { status: 400 });
        if (title.length > 500) return NextResponse.json({ error: "Todo title must be 500 characters or fewer." }, { status: 400 });
        updates.push("title = ?");
        args.push(title);
        nextTitle = title;
      }
      if (body.due_date !== undefined) {
        const dueDate = body.due_date ? String(body.due_date) : null;
        if (dueDate && !validDate(dueDate)) {
          return NextResponse.json({ error: "Enter a valid due date." }, { status: 400 });
        }
        updates.push("due_date = ?");
        args.push(dueDate);
      }
      if (body.category !== undefined) {
        const category = String(body.category).trim() || "General";
        updates.push("category = ?");
        args.push(category);
        nextCategory = category;
      }
      if (body.notes !== undefined) {
        const notes = body.notes ? String(body.notes).trim() : null;
        if (notes && notes.length > 2000) {
          return NextResponse.json({ error: "Notes must be 2000 characters or fewer." }, { status: 400 });
        }
        updates.push("notes = ?");
        args.push(notes);
      }
      if (body.mentioned_user_id !== undefined) {
        newMentionedUserId = body.mentioned_user_id
          ? await resolveMentionedUserId(db, body.mentioned_user_id, nextTitle, session)
          : null;
        updates.push("mentioned_user_id = ?");
        args.push(newMentionedUserId);
      }

      if (updates.length > 0) {
        args.push(id, session.id, session.id);
        await db.execute({
          sql: `UPDATE personal_todos SET ${updates.join(", ")} WHERE id = ? AND (user_id = ? OR mentioned_user_id = ?)`,
          args,
        });

        const prevMentionId = prevRow.mentioned_user_id ? Number(prevRow.mentioned_user_id) : null;
        if (newMentionedUserId && newMentionedUserId !== prevMentionId && newMentionedUserId !== session.id) {
          const label = nextCategory !== "General" ? `a lead (${nextCategory})` : "a todo item";
          await db.execute({
            sql: `INSERT INTO notifications (user_id, message, type, task_id, read_status, is_read)
                  VALUES (?, ?, 'lead_mention', NULL, 'Unread', 0)`,
            args: [
              newMentionedUserId,
              `${session.name} mentioned you in ${label}: "${nextTitle}".`,
            ],
          });
        }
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
