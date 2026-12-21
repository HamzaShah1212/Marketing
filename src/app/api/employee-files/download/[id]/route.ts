import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { getUploadPath } from "@/lib/uploads";
import { isTaskManagerRole } from "@/lib/types";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const fileId = Number(id);
  if (!fileId) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  const db = await ensureDbInitialized();
  const res = await db.execute({
    sql: "SELECT * FROM employee_files WHERE id = ? LIMIT 1",
    args: [fileId],
  });
  const row = res.rows[0];
  if (!row || !row.file_path) return NextResponse.json({ error: "File not found" }, { status: 404 });

  if (
    session.role !== "SuperAdmin" &&
    !isTaskManagerRole(session.role) &&
    Number(row.user_id) !== session.id
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (
    session.role !== "SuperAdmin" &&
    session.organization_id &&
    row.organization_id &&
    Number(row.organization_id) !== session.organization_id
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const absPath = getUploadPath("employee-files", String(row.file_path));
    const buffer = await readFile(absPath);
    const fileName = String(row.file_name || "file");

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": String(row.mime_type || "application/octet-stream"),
        "Content-Disposition": `attachment; filename="${encodeURIComponent(fileName)}"`,
      },
    });
  } catch {
    return NextResponse.json({ error: "File could not be read." }, { status: 404 });
  }
}
