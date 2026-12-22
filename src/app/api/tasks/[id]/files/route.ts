import { NextRequest, NextResponse } from "next/server";
import { mkdir, writeFile, unlink } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { clientCanAccessTask } from "@/lib/client-access";
import { getUploadDirectory, getUploadPath } from "@/lib/uploads";
import { isTaskManagerRole } from "@/lib/types";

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
  if (!taskId) {
    return NextResponse.json({ error: "Invalid task ID" }, { status: 400 });
  }

  const db = await ensureDbInitialized();
  const taskRes = await db.execute({
    sql: "SELECT id, title, assigned_to, organization_id FROM tasks WHERE id = ? LIMIT 1",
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
    if (!isTaskManagerRole(session.role) && session.role !== "Client" && Number(task.assigned_to) !== session.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  try {
    const formData = await req.formData();
    const files = formData.getAll("files") as File[];
    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: "No files provided." },
        { status: 400 }
      );
    }

    const uploadDir = getUploadDirectory("tasks");
    await mkdir(uploadDir, { recursive: true });
    const savedFiles = [];

    for (const file of files) {
      if (!(file instanceof File) || file.size === 0) continue;
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const uniqueName = `${Date.now()}_${crypto.randomBytes(4).toString("hex")}_${safeName}`;
      const fullPath = path.join(uploadDir, uniqueName);
      const buffer = Buffer.from(await file.arrayBuffer());
      await writeFile(fullPath, buffer);

      const relPath = `uploads/tasks/${uniqueName}`;
      const insertRes = await db.execute({
        sql: `INSERT INTO task_files (task_id, file_name, file_path, file_size, mime_type, uploaded_by)
              VALUES (?, ?, ?, ?, ?, ?)`,
        args: [
          taskId,
          file.name,
          relPath,
          file.size,
          file.type || "application/octet-stream",
          session.id,
        ],
      });

      savedFiles.push({
        id: Number(insertRes.lastInsertRowid),
        task_id: taskId,
        file_name: file.name,
        file_path: relPath,
        file_size: file.size,
        mime_type: file.type || "application/octet-stream",
        uploaded_by: session.id,
        uploader_name: session.name,
      });
    }

    // Notify assignee if Admin uploaded files, or notify Admin if Employee uploaded files
    if (session.role === "Admin" && task.assigned_to) {
      await db.execute({
        sql: `INSERT INTO notifications (user_id, message, type, task_id, read_status, is_read)
              VALUES (?, ?, 'file_shared', ?, 'Unread', 0)`,
        args: [
          Number(task.assigned_to),
          `${session.name} shared ${savedFiles.length} file(s) on task "${String(task.title)}".`,
          taskId,
        ],
      });
    } else if (session.role !== "Admin") {
      const adminsRes = await db.execute(
        "SELECT id FROM users WHERE role = 'Admin' AND status = 'Active'"
      );
      for (const admin of adminsRes.rows) {
        await db.execute({
          sql: `INSERT INTO notifications (user_id, message, type, task_id, read_status, is_read)
                VALUES (?, ?, 'file_shared', ?, 'Unread', 0)`,
          args: [
            Number(admin.id),
            `${session.name} uploaded ${savedFiles.length} file(s) to "${String(task.title)}".`,
            taskId,
          ],
        });
      }
    }

    return NextResponse.json({ files: savedFiles }, { status: 201 });
  } catch (err) {
    console.error("File upload error:", err);
    return NextResponse.json(
      { error: "Failed to upload file(s)." },
      { status: 500 }
    );
  }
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
    return NextResponse.json({ error: "Clients cannot remove shared files." }, { status: 403 });
  }

  const { id } = await params;
  const taskId = Number(id);
  const { searchParams } = new URL(req.url);
  const fileId = Number(searchParams.get("fileId"));

  if (!taskId || !fileId) {
    return NextResponse.json(
      { error: "Task ID and File ID are required." },
      { status: 400 }
    );
  }

  const db = await ensureDbInitialized();
  const fileRes = await db.execute({
    sql: `SELECT tf.*, t.organization_id FROM task_files tf
          JOIN tasks t ON t.id = tf.task_id
          WHERE tf.id = ? AND tf.task_id = ? LIMIT 1`,
    args: [fileId, taskId],
  });
  const fileRow = fileRes.rows[0];
  if (!fileRow) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  if (session.role !== "SuperAdmin") {
    if (!(await clientCanAccessTask(db, session, taskId))) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    if (
      session.organization_id &&
      Number(fileRow.organization_id) !== session.organization_id
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    if (
      !isTaskManagerRole(session.role) &&
      Number(fileRow.uploaded_by) !== session.id
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  const absPath = getUploadPath("tasks", String(fileRow.file_path));
  await unlink(absPath).catch(() => {});
  await db.execute({ sql: "DELETE FROM task_files WHERE id = ?", args: [fileId] });

  return NextResponse.json({ success: true });
}
