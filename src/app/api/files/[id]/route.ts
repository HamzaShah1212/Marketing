import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { getUploadPath } from "@/lib/uploads";
import { clientCanAccessTask } from "@/lib/client-access";
import { isTaskManagerRole } from "@/lib/types";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const fileId = Number(id);
  if (!fileId) {
    return NextResponse.json({ error: "Invalid file ID" }, { status: 400 });
  }

  const inline = new URL(req.url).searchParams.get("inline") === "1";

  const db = await ensureDbInitialized();
  const res = await db.execute({
    sql: `SELECT tf.*, t.assigned_to, t.organization_id FROM task_files tf
          JOIN tasks t ON t.id = tf.task_id
          WHERE tf.id = ? LIMIT 1`,
    args: [fileId],
  });

  const fileRow = res.rows[0];
  if (!fileRow) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }
  if (!(await clientCanAccessTask(db, session, Number(fileRow.task_id)))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const isTaskManager = isTaskManagerRole(session.role);
  if (!isTaskManager && session.role !== "Client" && Number(fileRow.assigned_to) !== session.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (
    session.role !== "SuperAdmin" &&
    isTaskManager &&
    session.organization_id &&
    Number(fileRow.organization_id) !== session.organization_id
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const absPath = getUploadPath("tasks", String(fileRow.file_path));
    const buffer = await readFile(absPath);
    const fileName = String(fileRow.file_name);
    const ext = path.extname(fileName).toLowerCase();
    const extMimeMap: Record<string, string> = {
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".png": "image/png",
      ".gif": "image/gif",
      ".webp": "image/webp",
      ".svg": "image/svg+xml",
      ".pdf": "application/pdf",
    };
    const storedMime = String(fileRow.mime_type || "application/octet-stream");
    const mimeType =
      storedMime === "application/octet-stream" && extMimeMap[ext]
        ? extMimeMap[ext]
        : storedMime;

    const isSafeInline = inline && ext !== ".svg";
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": mimeType,
        "X-Content-Type-Options": "nosniff",
        "Content-Disposition": `${isSafeInline ? "inline" : "attachment"}; filename="${encodeURIComponent(fileName)}"`,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "File could not be read from storage." },
      { status: 404 }
    );
  }
}
