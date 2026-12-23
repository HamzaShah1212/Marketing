import { NextRequest, NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { getUploadDirectory } from "@/lib/uploads";
import { toUtcIsoString, toUtcSqlDateTime } from "@/lib/date-time";

export async function GET(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role === "Client") {
    return NextResponse.json({ error: "Client accounts do not have team chat access." }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const withUserId = Number(searchParams.get("withUserId") || 0);

  const db = await ensureDbInitialized();

  const isSuper = session.role === "SuperAdmin";
  const peopleRes = await db.execute({
    sql: `
      SELECT
        u.id, u.name, u.email, u.role, u.department,
        (
          SELECT cm.message FROM chat_messages cm
          WHERE (cm.sender_id = u.id AND cm.receiver_id = ?)
             OR (cm.sender_id = ? AND cm.receiver_id = u.id)
          ORDER BY cm.id DESC LIMIT 1
        ) AS last_message,
        (
          SELECT cm.created_at FROM chat_messages cm
          WHERE (cm.sender_id = u.id AND cm.receiver_id = ?)
             OR (cm.sender_id = ? AND cm.receiver_id = u.id)
          ORDER BY cm.id DESC LIMIT 1
        ) AS last_message_at,
        (
          SELECT COUNT(*) FROM chat_messages cm
          WHERE cm.sender_id = u.id AND cm.receiver_id = ? AND cm.is_read = 0
        ) AS unread_count
      FROM users u
      WHERE u.id != ? AND u.status = 'Active' AND u.role != 'Client'
      ${isSuper ? "" : "AND u.organization_id = ?"}
      ORDER BY last_message_at DESC, u.name ASC
    `,
    args: isSuper
      ? [
          session.id,
          session.id,
          session.id,
          session.id,
          session.id,
          session.id,
        ]
      : [
          session.id,
          session.id,
          session.id,
          session.id,
          session.id,
          session.id,
          session.organization_id || 1,
        ],
  });

  const people = peopleRes.rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    email: String(r.email),
    role: String(r.role),
    department: r.department ? String(r.department) : null,
    last_message: r.last_message ? String(r.last_message) : null,
    last_message_at: r.last_message_at ? String(r.last_message_at) : null,
    unread_count: Number(r.unread_count ?? 0),
  }));

  let messages: {
    id: number;
    sender_id: number;
    receiver_id: number;
    message: string;
    attachment_name: string | null;
    attachment_mime: string | null;
    attachment_size: number;
    is_read: number;
    created_at: string;
  }[] = [];

  if (withUserId) {
    await db.execute({
      sql: "UPDATE chat_messages SET is_read = 1 WHERE sender_id = ? AND receiver_id = ? AND is_read = 0",
      args: [withUserId, session.id],
    });

    const msgRes = await db.execute({
      sql: `
        SELECT id, sender_id, receiver_id, message, attachment_name, attachment_mime, attachment_size, is_read, created_at
        FROM chat_messages
        WHERE (sender_id = ? AND receiver_id = ?)
           OR (sender_id = ? AND receiver_id = ?)
        ORDER BY id DESC
        LIMIT 200
      `,
      args: [session.id, withUserId, withUserId, session.id],
    });

    messages = [...msgRes.rows].reverse().map((m) => ({
      id: Number(m.id),
      sender_id: Number(m.sender_id),
      receiver_id: Number(m.receiver_id),
      message: String(m.message),
      attachment_name: m.attachment_name ? String(m.attachment_name) : null,
      attachment_mime: m.attachment_mime ? String(m.attachment_mime) : null,
      attachment_size: Number(m.attachment_size ?? 0),
      is_read: Number(m.is_read ?? 0),
      created_at: toUtcIsoString(m.created_at),
    }));
  }

  return NextResponse.json({ people, messages });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role === "Client") {
    return NextResponse.json({ error: "Client accounts do not have team chat access." }, { status: 403 });
  }

  try {
    const contentType = req.headers.get("content-type") || "";
    let receiverId = 0;
    let message = "";
    let attachmentName: string | null = null;
    let attachmentPath: string | null = null;
    let attachmentMime: string | null = null;
    let attachmentSize = 0;

    if (contentType.includes("multipart/form-data")) {
      const fd = await req.formData();
      receiverId = Number(fd.get("receiver_id") || 0);
      message = String(fd.get("message") || "").trim();
      const file = fd.get("file") as File | null;

      if (file && file instanceof File && file.size > 0) {
        const uploadDir = getUploadDirectory("chat");
        await mkdir(uploadDir, { recursive: true });
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const uniqueName = `${Date.now()}_${crypto.randomBytes(4).toString("hex")}_${safeName}`;
        const fullPath = path.join(uploadDir, uniqueName);
        await writeFile(fullPath, Buffer.from(await file.arrayBuffer()));

        attachmentName = file.name;
        attachmentPath = `uploads/chat/${uniqueName}`;
        attachmentMime = file.type || "application/octet-stream";
        attachmentSize = file.size;
      }
    } else {
      const body = await req.json();
      receiverId = Number(body.receiver_id);
      message = String(body.message || "").trim();
    }

    if (!receiverId || (!message && !attachmentName)) {
      return NextResponse.json(
        { error: "Recipient and message or file are required." },
        { status: 400 }
      );
    }

    const displayMessage = message || `[Shared File] ${attachmentName}`;
    const sentAt = new Date();

    const db = await ensureDbInitialized();
    const res = await db.execute({
      sql: `INSERT INTO chat_messages (sender_id, receiver_id, message, attachment_name, attachment_path, attachment_mime, attachment_size, is_read, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?)`,
      args: [
        session.id,
        receiverId,
        displayMessage,
        attachmentName,
        attachmentPath,
        attachmentMime,
        attachmentSize,
        toUtcSqlDateTime(sentAt),
      ],
    });

    return NextResponse.json(
      {
        message: {
          id: Number(res.lastInsertRowid),
          sender_id: session.id,
          receiver_id: receiverId,
          message: displayMessage,
          attachment_name: attachmentName,
          attachment_mime: attachmentMime,
          attachment_size: attachmentSize,
          is_read: 0,
          created_at: sentAt.toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Chat send error:", err);
    return NextResponse.json(
      { error: "Failed to send message." },
      { status: 500 }
    );
  }
}
