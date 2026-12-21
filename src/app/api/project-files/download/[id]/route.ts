import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { getUploadPath } from "@/lib/uploads";
import { clientCanAccessProject } from "@/lib/client-access";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const resourceId = Number(id);
  if (!resourceId) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const db = await ensureDbInitialized();
  const res = await db.execute({
    sql: `SELECT pr.file_name, pr.file_path, p.organization_id, p.id AS project_id
          FROM project_resources pr
          JOIN projects p ON p.id = pr.project_id
          WHERE pr.id = ? LIMIT 1`,
    args: [resourceId],
  });

  const row = res.rows[0];
  if (!row || !row.file_path) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  if (!(await clientCanAccessProject(db, session, Number(row.project_id)))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (
    session.role !== "SuperAdmin" &&
    session.organization_id &&
    Number(row.organization_id) !== session.organization_id
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const absPath = getUploadPath("projects", String(row.file_path));
    const buffer = await readFile(absPath);
    const fileName = String(row.file_name || "file");

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="${encodeURIComponent(fileName)}"`,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "File could not be read." },
      { status: 404 }
    );
  }
}
