import { NextRequest, NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { getUploadDirectory } from "@/lib/uploads";
import { isTaskManagerRole } from "@/lib/types";

export async function GET(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const userIdParam = searchParams.get("userId");
  const db = await ensureDbInitialized();
  const conds: string[] = [];
  const args: any[] = [];

  if (session.role === "SuperAdmin") {
    if (userIdParam && userIdParam !== "All") { conds.push("ef.user_id = ?"); args.push(Number(userIdParam)); }
  } else if (isTaskManagerRole(session.role)) {
    if (session.organization_id) { conds.push("ef.organization_id = ?"); args.push(session.organization_id); }
    if (userIdParam && userIdParam !== "All") { conds.push("ef.user_id = ?"); args.push(Number(userIdParam)); }
  } else {
    conds.push("ef.user_id = ?"); args.push(session.id);
  }

  const where = conds.length ? `WHERE ${conds.join(" AND ")}` : "";
  const res = await db.execute({
    sql: `SELECT ef.*, u.name AS employee_name, u.email AS employee_email, admin.name AS uploader_name
          FROM employee_files ef JOIN users u ON u.id = ef.user_id LEFT JOIN users admin ON admin.id = ef.uploaded_by
          ${where} ORDER BY ef.id DESC`,
    args,
  });

  const files = res.rows.map((r) => ({
    id: Number(r.id),
    organization_id: r.organization_id ? Number(r.organization_id) : null,
    user_id: Number(r.user_id),
    employee_name: String(r.employee_name),
    employee_email: String(r.employee_email),
    title: String(r.title),
    file_name: String(r.file_name),
    file_path: String(r.file_path),
    drive_url: String(r.mime_type || "") === "text/uri-list" ? String(r.file_path) : null,
    has_file: Boolean(r.file_path) && String(r.mime_type || "") !== "text/uri-list",
    file_size: Number(r.file_size ?? 0),
    mime_type: String(r.mime_type || "application/octet-stream"),
    notes: r.notes ? String(r.notes) : null,
    uploaded_by: r.uploaded_by ? Number(r.uploaded_by) : null,
    uploader_name: r.uploader_name ? String(r.uploader_name) : "Admin",
    created_at: String(r.created_at),
  }));

  return NextResponse.json({ files });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isTaskManagerRole(session.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  try {
    const contentType = req.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const body = await req.json();
      const userId = Number(body.user_id || 0);
      const title = String(body.title || "").trim();
      const notes = String(body.notes || "").trim();
      const driveUrl = String(body.drive_url || "").trim();
      if (!userId || !title) {
        return NextResponse.json({ error: "Employee and title are required." }, { status: 400 });
      }
      if (driveUrl) {
        try {
          const parsed = new URL(driveUrl);
          if (parsed.protocol !== "https:" && parsed.protocol !== "http:") throw new Error("Invalid protocol");
        } catch {
          return NextResponse.json({ error: "Enter a valid HTTP or HTTPS Drive link." }, { status: 400 });
        }
      }
      const db = await ensureDbInitialized();
      const userRes = await db.execute({ sql: "SELECT id, organization_id FROM users WHERE id = ? LIMIT 1", args: [userId] });
      const targetUser = userRes.rows[0];
      if (!targetUser) return NextResponse.json({ error: "Employee not found." }, { status: 404 });
      if (session.role !== "SuperAdmin" && session.organization_id && Number(targetUser.organization_id) !== session.organization_id) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
      const orgId = targetUser.organization_id ? Number(targetUser.organization_id) : session.organization_id || 1;
      const result = await db.execute({
        sql: `INSERT INTO employee_files (organization_id, user_id, title, file_name, file_path, file_size, mime_type, notes, uploaded_by)
              VALUES (?, ?, ?, ?, ?, 0, ?, ?, ?)`,
        args: [orgId, userId, title, driveUrl ? "Google Drive Link" : "No attachment", driveUrl, driveUrl ? "text/uri-list" : "application/x-empty", notes || null, session.id],
      });
      return NextResponse.json({ id: Number(result.lastInsertRowid), success: true }, { status: 201 });
    }
    const fd = await req.formData();
    const userId = Number(fd.get("user_id") || 0);
    const title = String(fd.get("title") || "").trim();
    const notes = String(fd.get("notes") || "").trim();
    const file = fd.get("file") as File | null;

    if (!userId || !title || !file || file.size === 0) {
      return NextResponse.json({ error: "Employee, title, and file are required." }, { status: 400 });
    }

    const db = await ensureDbInitialized();
    const userRes = await db.execute({ sql: "SELECT id, organization_id FROM users WHERE id = ? LIMIT 1", args: [userId] });
    const targetUser = userRes.rows[0];
    if (!targetUser) return NextResponse.json({ error: "Employee not found." }, { status: 404 });

    if (session.role !== "SuperAdmin" && session.organization_id && Number(targetUser.organization_id) !== session.organization_id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const orgId = targetUser.organization_id ? Number(targetUser.organization_id) : session.organization_id || 1;
    const uploadDir = getUploadDirectory("employee-files");
    await mkdir(uploadDir, { recursive: true });
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const uniqueName = `${Date.now()}_${crypto.randomBytes(4).toString("hex")}_${safeName}`;
    await writeFile(path.join(uploadDir, uniqueName), Buffer.from(await file.arrayBuffer()));

    const filePath = `uploads/employee-files/${uniqueName}`;
    const res = await db.execute({
      sql: `INSERT INTO employee_files (organization_id, user_id, title, file_name, file_path, file_size, mime_type, notes, uploaded_by)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [orgId, userId, title, file.name, filePath, file.size, file.type || "application/octet-stream", notes || null, session.id],
    });

    return NextResponse.json({ id: Number(res.lastInsertRowid), success: true }, { status: 201 });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Failed to upload file." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isTaskManagerRole(session.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const id = Number(new URL(req.url).searchParams.get("id") || 0);
  if (!id) return NextResponse.json({ error: "ID required." }, { status: 400 });

  const db = await ensureDbInitialized();
  const resRow = await db.execute({ sql: "SELECT organization_id FROM employee_files WHERE id = ? LIMIT 1", args: [id] });
  const fileRecord = resRow.rows[0];
  if (!fileRecord) return NextResponse.json({ error: "Not found." }, { status: 404 });

  if (session.role !== "SuperAdmin" && session.organization_id && Number(fileRecord.organization_id) !== session.organization_id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await db.execute({ sql: "DELETE FROM employee_files WHERE id = ?", args: [id] });
  return NextResponse.json({ success: true });
}
