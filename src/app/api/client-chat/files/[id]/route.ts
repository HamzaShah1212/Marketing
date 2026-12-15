import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { getUploadPath } from "@/lib/uploads";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role === "Employee") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  const msgId = Number(id);
  if (!msgId) {
    return NextResponse.json({ error: "Invalid message ID" }, { status: 400 });
  }

  const inline = new URL(req.url).searchParams.get("inline") === "1";

  const db = await ensureDbInitialized();
  const res = await db.execute({
    sql: "SELECT organization_id, client_id, attachment_name, attachment_path, attachment_mime FROM client_chat_messages WHERE id = ? LIMIT 1",
    args: [msgId],
  });

  const row = res.rows[0];
  if (!row || !row.attachment_path) {
    return NextResponse.json({ error: "Attachment not found" }, { status: 404 });
  }

  if (session.role === "Client") {
    if (Number(row.client_id) !== session.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  } else if (
    session.role === "Admin" &&
    session.organization_id &&
    Number(row.organization_id) !== session.organization_id
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const absPath = getUploadPath("client-chat", String(row.attachment_path));
    const buffer = await readFile(absPath);
    const fileName = String(row.attachment_name || "attachment");
    const mimeType = String(row.attachment_mime || "application/octet-stream");

    const isSafeInline = inline && !fileName.toLowerCase().endsWith(".svg");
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
      { error: "File could not be read." },
      { status: 404 }
    );
  }
}
