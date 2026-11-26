import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await ensureDbInitialized();
  const res = await db.execute({
    sql: "SELECT * FROM notifications WHERE user_id = ? ORDER BY id DESC LIMIT 40",
    args: [session.id],
  });

  const notifications = res.rows.map((r) => ({
    id: Number(r.id),
    user_id: Number(r.user_id),
    message: String(r.message),
    type: String(r.type || "info"),
    task_id: r.task_id ? Number(r.task_id) : null,
    read_status: String(r.read_status) as "Unread" | "Read",
    is_read: Number(r.is_read ?? 0),
    created_at: String(r.created_at),
  }));

  const unreadCount = notifications.filter((n) => n.is_read === 0).length;

  return NextResponse.json({ notifications, unreadCount });
}

export async function PATCH(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const db = await ensureDbInitialized();

  if (body.markAll) {
    await db.execute({
      sql: "UPDATE notifications SET read_status = 'Read', is_read = 1 WHERE user_id = ?",
      args: [session.id],
    });
  } else if (body.id) {
    await db.execute({
      sql: "UPDATE notifications SET read_status = 'Read', is_read = 1 WHERE id = ? AND user_id = ?",
      args: [Number(body.id), session.id],
    });
  }

  return NextResponse.json({ success: true });
}
