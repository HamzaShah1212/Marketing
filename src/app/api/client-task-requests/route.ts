import { mkdir, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { clientCanAccessProject } from "@/lib/client-access";
import { getUploadDirectory } from "@/lib/uploads";

const MAX_FILE_SIZE = 20 * 1024 * 1024;
const allowedTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "application/pdf",
]);

export async function GET() {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.role !== "Client" && session.role !== "Admin" && session.role !== "SuperAdmin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const db = await ensureDbInitialized();
  const conditions: string[] = [];
  const args: number[] = [];
  if (session.role === "Client") {
    conditions.push("r.user_id = ?");
    args.push(session.id);
  } else if (session.role === "Admin") {
    conditions.push("p.organization_id = ?");
    args.push(session.organization_id || 1);
  }

  const result = await db.execute({
    sql: `SELECT r.*, p.name AS project_name, u.name AS client_name,
                 reviewer.name AS reviewer_name, t.assigned_to, assignee.name AS assignee_name
          FROM client_task_requests r
          JOIN projects p ON p.id = r.project_id
          JOIN users u ON u.id = r.user_id
          LEFT JOIN users reviewer ON reviewer.id = r.reviewed_by
          LEFT JOIN tasks t ON t.id = r.task_id
          LEFT JOIN users assignee ON assignee.id = t.assigned_to
          ${conditions.length ? `WHERE ${conditions.join(" AND ")}` : ""}
          ORDER BY r.id DESC`,
    args,
  });
  const fileResult = await db.execute(
    "SELECT id, request_id, file_name, file_size, mime_type FROM client_task_request_files ORDER BY id ASC"
  );
  const filesByRequest = new Map<number, Record<string, unknown>[]>();
  for (const file of fileResult.rows) {
    const requestId = Number(file.request_id);
    filesByRequest.set(requestId, [...(filesByRequest.get(requestId) || []), {
      id: Number(file.id),
      file_name: String(file.file_name),
      file_size: Number(file.file_size || 0),
      mime_type: String(file.mime_type || "application/octet-stream"),
      download_url: `/api/client-task-requests/files/${Number(file.id)}`,
    }]);
  }

  return NextResponse.json({
    requests: result.rows.map((row) => ({
      id: Number(row.id),
      user_id: Number(row.user_id),
      client_name: String(row.client_name),
      project_id: Number(row.project_id),
      project_name: String(row.project_name),
      title: String(row.title),
      description: row.description ? String(row.description) : "",
      status: String(row.status),
      review_note: row.review_note ? String(row.review_note) : "",
      reviewed_by_name: row.reviewer_name ? String(row.reviewer_name) : null,
      task_id: row.task_id ? Number(row.task_id) : null,
      assigned_to: row.assigned_to ? Number(row.assigned_to) : null,
      assignee_name: row.assignee_name ? String(row.assignee_name) : null,
      created_at: String(row.created_at),
      files: filesByRequest.get(Number(row.id)) || [],
    })),
  });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.role !== "Client") return NextResponse.json({ error: "Only clients can submit task requests." }, { status: 403 });

  const form = await req.formData();
  const projectId = Number(form.get("project_id") || 0);
  const title = String(form.get("title") || "").trim();
  const description = String(form.get("description") || "").trim();
  const files = form.getAll("files").filter((value): value is File => value instanceof File && value.size > 0);
  if (!projectId || !title) {
    return NextResponse.json({ error: "Choose a project and enter a request title." }, { status: 400 });
  }
  if (title.length > 255 || description.length > 10000) {
    return NextResponse.json({ error: "Title or description is too long." }, { status: 400 });
  }
  if (files.length > 10 || files.some((file) => file.size > MAX_FILE_SIZE || !allowedTypes.has(file.type))) {
    return NextResponse.json({ error: "Attach up to 10 PNG, JPEG, GIF, WebP, or PDF files (20 MB each)." }, { status: 400 });
  }

  const db = await ensureDbInitialized();
  if (!(await clientCanAccessProject(db, session, projectId))) {
    return NextResponse.json({ error: "You do not have access to that project." }, { status: 403 });
  }
  const projectResult = await db.execute({
    sql: "SELECT id, organization_id, name FROM projects WHERE id = ? LIMIT 1",
    args: [projectId],
  });
  const project = projectResult.rows[0];
  if (!project) return NextResponse.json({ error: "Project not found." }, { status: 404 });

  try {
    const requestResult = await db.execute({
      sql: `INSERT INTO client_task_requests (user_id, project_id, title, description, status)
            VALUES (?, ?, ?, ?, 'Pending')`,
      args: [session.id, projectId, title, description || null],
    });
    const requestId = Number(requestResult.lastInsertRowid);
    const uploadDir = getUploadDirectory("task-requests");
    if (files.length) await mkdir(uploadDir, { recursive: true });
    for (const file of files) {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const uniqueName = `${Date.now()}_${crypto.randomBytes(5).toString("hex")}_${safeName}`;
      await writeFile(path.join(uploadDir, uniqueName), Buffer.from(await file.arrayBuffer()));
      await db.execute({
        sql: `INSERT INTO client_task_request_files (request_id, file_name, file_path, file_size, mime_type)
              VALUES (?, ?, ?, ?, ?)`,
        args: [requestId, file.name, `uploads/task-requests/${uniqueName}`, file.size, file.type],
      });
    }

    const admins = await db.execute({
      sql: `SELECT id FROM users WHERE status = 'Active'
            AND (role = 'SuperAdmin' OR (role = 'Admin' AND organization_id = ?))`,
      args: [Number(project.organization_id)],
    });
    for (const admin of admins.rows) {
      await db.execute({
        sql: `INSERT INTO notifications (user_id, message, type, read_status, is_read)
              VALUES (?, ?, 'client_task_request', 'Unread', 0)`,
        args: [Number(admin.id), `${session.name} requested a task for ${String(project.name)}: ${title}`],
      });
    }
    return NextResponse.json({ id: requestId, success: true }, { status: 201 });
  } catch (error) {
    console.error("Client task request error:", error);
    return NextResponse.json({ error: "Could not submit task request." }, { status: 500 });
  }
}
