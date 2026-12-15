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
  const title = String(body.title || "").trim();
  const url = String(body.url || "").trim();

  if (!taskId || !title || !url) {
    return NextResponse.json(
      { error: "Title and URL are required." },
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
    sql: "INSERT INTO task_shared_links (task_id, user_id, title, url) VALUES (?, ?, ?, ?)",
    args: [taskId, session.id, title, url],
  });

  return NextResponse.json(
    {
      link: {
        id: Number(res.lastInsertRowid),
        task_id: taskId,
        user_id: session.id,
        user_name: session.name,
        title,
        url,
      },
    },
    { status: 201 }
  );
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role === "Client") {
    return NextResponse.json({ error: "Clients cannot remove shared links." }, { status: 403 });
  }

  const { id } = await params;
  const taskId = Number(id);
  const { searchParams } = new URL(req.url);
  const linkId = Number(searchParams.get("linkId"));

  if (!taskId || !linkId) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const db = await ensureDbInitialized();
  const taskRes = await db.execute({
    sql: "SELECT assigned_to, organization_id FROM tasks WHERE id = ? LIMIT 1",
    args: [taskId],
  });
  const task = taskRes.rows[0];
  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }
  if (session.role !== "SuperAdmin") {
    if (
      session.organization_id &&
      Number(task.organization_id) !== session.organization_id
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    if (session.role !== "Admin" && Number(task.assigned_to) !== session.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }
  await db.execute({
    sql: "DELETE FROM task_shared_links WHERE id = ? AND task_id = ?",
    args: [linkId, taskId],
  });

  return NextResponse.json({ success: true });
}
