import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export async function GET(
  _req: NextRequest,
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

  const db = await ensureDbInitialized();
  const res = await db.execute({
    sql: `SELECT tf.*, t.assigned_to FROM task_files tf
          JOIN tasks t ON t.id = tf.task_id
          WHERE tf.id = ? LIMIT 1`,
    args: [fileId],
  });

  const fileRow = res.rows[0];
  if (!fileRow) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  if (session.role !== "Admin" && Number(fileRow.assigned_to) !== session.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const fileNameOnly = path.basename(String(fileRow.file_path));
    const absPath = path.join(process.cwd(), "uploads", "tasks", fileNameOnly);
    const buffer = await readFile(absPath);
    const fileName = String(fileRow.file_name);
    const mimeType = String(fileRow.mime_type || "application/octet-stream");

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": mimeType,
        "Content-Disposition": `attachment; filename="${encodeURIComponent(fileName)}"`,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "File could not be read from storage." },
      { status: 404 }
    );
  }
}
