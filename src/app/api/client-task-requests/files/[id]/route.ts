import { readFile } from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { getUploadPath } from "@/lib/uploads";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const fileId = Number((await params).id);
  if (!fileId) return NextResponse.json({ error: "Invalid file ID." }, { status: 400 });

  const db = await ensureDbInitialized();
  const result = await db.execute({
    sql: `SELECT f.*, r.user_id, p.organization_id
          FROM client_task_request_files f
          JOIN client_task_requests r ON r.id = f.request_id
          JOIN projects p ON p.id = r.project_id
          WHERE f.id = ? LIMIT 1`,
    args: [fileId],
  });
  const file = result.rows[0];
  if (!file) return NextResponse.json({ error: "File not found." }, { status: 404 });
  if (session.role === "Client" && Number(file.user_id) !== session.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (session.role === "Admin" && Number(file.organization_id) !== session.organization_id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (session.role !== "Client" && session.role !== "Admin" && session.role !== "SuperAdmin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const buffer = await readFile(getUploadPath("task-requests", String(file.file_path)));
    const fileName = String(file.file_name);
    const mimeType = String(file.mime_type || "application/octet-stream");
    const inline = new URL(req.url).searchParams.get("inline") === "1" && mimeType.startsWith("image/");
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": mimeType,
        "X-Content-Type-Options": "nosniff",
        "Content-Disposition": `${inline ? "inline" : "attachment"}; filename="${encodeURIComponent(path.basename(fileName))}"`,
      },
    });
  } catch {
    return NextResponse.json({ error: "File could not be read." }, { status: 404 });
  }
}
