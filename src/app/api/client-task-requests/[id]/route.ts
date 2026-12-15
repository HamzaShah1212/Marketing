import { copyFile, mkdir, unlink } from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { getUploadDirectory, getUploadPath } from "@/lib/uploads";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.role !== "Admin" && session.role !== "SuperAdmin") {
    return NextResponse.json({ error: "Only admins can review task requests." }, { status: 403 });
  }
  const requestId = Number((await params).id);
  if (!requestId) return NextResponse.json({ error: "Invalid request ID." }, { status: 400 });

  const body = await req.json();
  const action = String(body.action || "");
  if (action !== "approve" && action !== "reject") {
    return NextResponse.json({ error: "Choose approve or reject." }, { status: 400 });
  }
  const db = await ensureDbInitialized();
  const requestResult = await db.execute({
    sql: `SELECT r.*, p.organization_id, p.name AS project_name
          FROM client_task_requests r JOIN projects p ON p.id = r.project_id
          WHERE r.id = ? LIMIT 1`,
    args: [requestId],
  });
  const taskRequest = requestResult.rows[0];
  if (!taskRequest) return NextResponse.json({ error: "Request not found." }, { status: 404 });
  const organizationId = Number(taskRequest.organization_id);
  if (session.role === "Admin" && organizationId !== session.organization_id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (String(taskRequest.status) !== "Pending") {
    return NextResponse.json({ error: "This request has already been reviewed." }, { status: 409 });
  }

  const reviewNote = String(body.review_note || "").trim().slice(0, 2000);
  if (action === "reject") {
    await db.execute({
      sql: `UPDATE client_task_requests SET status = 'Rejected', review_note = ?, reviewed_by = ?, updated_at = datetime('now') WHERE id = ?`,
      args: [reviewNote || null, session.id, requestId],
    });
    await db.execute({
      sql: `INSERT INTO notifications (user_id, message, type, read_status, is_read)
            VALUES (?, ?, 'client_task_request', 'Unread', 0)`,
      args: [Number(taskRequest.user_id), `Your task request "${String(taskRequest.title)}" was declined.${reviewNote ? ` Note: ${reviewNote}` : ""}`],
    });
    return NextResponse.json({ success: true, status: "Rejected" });
  }

  const assignedTo = Number(body.assigned_to || 0);
  if (!assignedTo) return NextResponse.json({ error: "Select a team member to assign this task to." }, { status: 400 });
  const assigneeResult = await db.execute({
    sql: "SELECT id, name, role, status, organization_id FROM users WHERE id = ? LIMIT 1",
    args: [assignedTo],
  });
  const assignee = assigneeResult.rows[0];
  if (!assignee || assignee.status !== "Active" || assignee.role === "Client" || assignee.role === "SuperAdmin" || Number(assignee.organization_id) !== organizationId) {
    return NextResponse.json({ error: "Select an active team member from this organization." }, { status: 400 });
  }

  const taskResult = await db.execute({
    sql: `INSERT INTO tasks (organization_id, project_id, assigned_to, title, description, priority, status, created_by, assigned_by, source)
          VALUES (?, ?, ?, ?, ?, 'Medium', 'Pending', ?, ?, 'client_request')`,
    args: [organizationId, Number(taskRequest.project_id), assignedTo, String(taskRequest.title), taskRequest.description ? String(taskRequest.description) : null, Number(taskRequest.user_id), session.id],
  });
  const taskId = Number(taskResult.lastInsertRowid);
  const refs = await db.execute({
    sql: "SELECT file_name, file_path, file_size, mime_type, created_at FROM client_task_request_files WHERE request_id = ? ORDER BY id ASC",
    args: [requestId],
  });
  const taskUploadDir = getUploadDirectory("tasks");
  if (refs.rows.length) await mkdir(taskUploadDir, { recursive: true });
  for (const file of refs.rows) {
    const originalPath = getUploadPath("task-requests", String(file.file_path));
    const safeName = String(file.file_name).replace(/[^a-zA-Z0-9._-]/g, "_");
    const fileName = `client_request_${requestId}_${Date.now()}_${safeName}`;
    await copyFile(originalPath, path.join(taskUploadDir, fileName));
    await db.execute({
      sql: `INSERT INTO task_files (task_id, file_name, file_path, file_size, mime_type, uploaded_by)
            VALUES (?, ?, ?, ?, ?, ?)`,
      args: [taskId, String(file.file_name), `uploads/tasks/${fileName}`, Number(file.file_size || 0), String(file.mime_type || "application/octet-stream"), Number(taskRequest.user_id)],
    });
  }
  await db.execute({
    sql: `UPDATE client_task_requests SET status = 'Approved', review_note = ?, reviewed_by = ?, task_id = ?, updated_at = datetime('now') WHERE id = ?`,
    args: [reviewNote || null, session.id, taskId, requestId],
  });
  await db.execute({
    sql: `INSERT INTO notifications (user_id, message, type, task_id, read_status, is_read)
          VALUES (?, ?, 'task_assigned', ?, 'Unread', 0)`,
    args: [assignedTo, `Client request "${String(taskRequest.title)}" was approved and assigned to you.`, taskId],
  });
  await db.execute({
    sql: `INSERT INTO notifications (user_id, message, type, task_id, read_status, is_read)
          VALUES (?, ?, 'client_task_request', ?, 'Unread', 0)`,
    args: [Number(taskRequest.user_id), `Your request "${String(taskRequest.title)}" was approved and sent to the team.`, taskId],
  });
  return NextResponse.json({ success: true, status: "Approved", task_id: taskId });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.role === "Employee") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const requestId = Number((await params).id);
  if (!requestId) return NextResponse.json({ error: "Invalid request ID." }, { status: 400 });

  const db = await ensureDbInitialized();
  const requestResult = await db.execute({
    sql: `SELECT r.id, r.user_id, p.organization_id
          FROM client_task_requests r
          JOIN projects p ON p.id = r.project_id
          WHERE r.id = ? LIMIT 1`,
    args: [requestId],
  });
  const taskRequest = requestResult.rows[0];
  if (!taskRequest) return NextResponse.json({ error: "Request not found." }, { status: 404 });

  if (session.role === "Client" && Number(taskRequest.user_id) !== session.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (
    session.role === "Admin" &&
    session.organization_id &&
    Number(taskRequest.organization_id) !== session.organization_id
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const refs = await db.execute({
    sql: "SELECT file_path FROM client_task_request_files WHERE request_id = ?",
    args: [requestId],
  });
  for (const file of refs.rows) {
    const absPath = getUploadPath("task-requests", String(file.file_path));
    await unlink(absPath).catch(() => {});
  }

  await db.execute({
    sql: "DELETE FROM client_task_requests WHERE id = ?",
    args: [requestId],
  });

  return NextResponse.json({ success: true });
}
