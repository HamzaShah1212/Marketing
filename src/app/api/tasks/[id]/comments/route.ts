import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { clientCanAccessTask } from "@/lib/client-access";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const taskId = Number(id);
  const body = await req.json();
  const comment = String(body.comment || "").trim();

  if (!taskId || !comment) {
    return NextResponse.json(
      { error: "Comment cannot be empty." },
      { status: 400 }
    );
  }

  const db = await ensureDbInitialized();
  const taskRes = await db.execute({
    sql: "SELECT id, assigned_to, organization_id FROM tasks WHERE id = ? LIMIT 1",
    args: [taskId],
  });
  const task = taskRes.rows[0];
  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }
  if (!(await clientCanAccessTask(db, session, taskId))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (session.role !== "SuperAdmin") {
    if (
      session.organization_id &&
      Number(task.organization_id) !== session.organization_id
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    if (session.role !== "Admin" && session.role !== "Client" && Number(task.assigned_to) !== session.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  const res = await db.execute({
    sql: "INSERT INTO task_comments (task_id, user_id, comment) VALUES (?, ?, ?)",
    args: [taskId, session.id, comment],
  });

  return NextResponse.json(
    {
      comment: {
        id: Number(res.lastInsertRowid),
        task_id: taskId,
        user_id: session.id,
        user_name: session.name,
        user_role: session.role,
        comment,
        created_at: new Date().toISOString(),
      },
    },
    { status: 201 }
  );
}
