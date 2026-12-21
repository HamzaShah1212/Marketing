import { NextRequest, NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { getUploadDirectory } from "@/lib/uploads";
import { toUtcIsoString, toUtcSqlDateTime } from "@/lib/date-time";

async function upsertReadCursor(
  db: Awaited<ReturnType<typeof ensureDbInitialized>>,
  userId: number,
  clientId: number,
  lastReadId: number
) {
  const existing = await db.execute({
    sql: "SELECT last_read_id FROM client_chat_reads WHERE user_id = ? AND client_id = ? LIMIT 1",
    args: [userId, clientId],
  });
  if (existing.rows.length > 0) {
    await db.execute({
      sql: "UPDATE client_chat_reads SET last_read_id = ? WHERE user_id = ? AND client_id = ?",
      args: [lastReadId, userId, clientId],
    });
  } else {
    await db.execute({
      sql: "INSERT INTO client_chat_reads (user_id, client_id, last_read_id) VALUES (?, ?, ?)",
      args: [userId, clientId, lastReadId],
    });
  }
}

export async function GET(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role === "Employee") {
    return NextResponse.json(
      { error: "Employees do not have access to Client Chat." },
      { status: 403 }
    );
  }

  const { searchParams } = new URL(req.url);
  const summaryOnly = searchParams.get("summary") === "1";
  const requestedClientId = Number(searchParams.get("clientId") || 0);
  const db = await ensureDbInitialized();

  // Client view: sees only their own Admins-only group thread
  if (session.role === "Client") {
    const clientId = session.id;
    const msgRes = await db.execute({
      sql: `
        SELECT m.id, m.organization_id, m.client_id, m.sender_id, m.message,
               m.attachment_name, m.attachment_mime, m.attachment_size, m.created_at,
               u.name AS sender_name, u.role AS sender_role
        FROM client_chat_messages m
        JOIN users u ON u.id = m.sender_id
        WHERE m.client_id = ?
        ORDER BY m.id ASC
        LIMIT 300
      `,
      args: [clientId],
    });

    const messages = msgRes.rows.map((m) => ({
      id: Number(m.id),
      organization_id: m.organization_id ? Number(m.organization_id) : null,
      client_id: Number(m.client_id),
      sender_id: Number(m.sender_id),
      sender_name: String(m.sender_name),
      sender_role: String(m.sender_role),
      message: String(m.message),
      attachment_name: m.attachment_name ? String(m.attachment_name) : null,
      attachment_mime: m.attachment_mime ? String(m.attachment_mime) : null,
      attachment_size: Number(m.attachment_size ?? 0),
      created_at: toUtcIsoString(m.created_at),
    }));

    const readRes = await db.execute({
      sql: "SELECT last_read_id FROM client_chat_reads WHERE user_id = ? AND client_id = ? LIMIT 1",
      args: [session.id, clientId],
    });
    const lastReadId = Number(readRes.rows[0]?.last_read_id ?? 0);
    const unreadCount = messages.filter(
      (m) => m.id > lastReadId && m.sender_id !== session.id
    ).length;

    const latestId = messages.length > 0 ? messages[messages.length - 1].id : 0;
    if (!summaryOnly && latestId > lastReadId) {
      await upsertReadCursor(db, session.id, clientId, latestId);
    }

    return NextResponse.json({
      clients: [],
      messages: summaryOnly ? [] : messages,
      unreadCount,
    });
  }

  // Admin / SuperAdmin view: list all Clients in org (or all orgs for SuperAdmin)
  const isSuper = session.role === "SuperAdmin";
  const clientsRes = await db.execute({
    sql: `
      SELECT
        u.id, u.name, u.email, u.organization_id,
        o.name AS organization_name,
        (
          SELECT cm.message FROM client_chat_messages cm
          WHERE cm.client_id = u.id
          ORDER BY cm.id DESC LIMIT 1
        ) AS last_message,
        (
          SELECT cm.created_at FROM client_chat_messages cm
          WHERE cm.client_id = u.id
          ORDER BY cm.id DESC LIMIT 1
        ) AS last_message_at,
        (
          SELECT COUNT(*) FROM client_chat_messages cm
          WHERE cm.client_id = u.id
            AND cm.sender_id != ?
            AND cm.id > COALESCE(
              (SELECT ccr.last_read_id FROM client_chat_reads ccr WHERE ccr.user_id = ? AND ccr.client_id = u.id LIMIT 1),
              0
            )
        ) AS unread_count
      FROM users u
      LEFT JOIN organizations o ON o.id = u.organization_id
      WHERE u.role = 'Client' AND u.status = 'Active'
      ${isSuper ? "" : "AND u.organization_id = ?"}
      ORDER BY last_message_at DESC, u.name ASC
    `,
    args: isSuper
      ? [session.id, session.id]
      : [session.id, session.id, session.organization_id || 1],
  });

  const clients = clientsRes.rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    email: String(r.email),
    organization_id: r.organization_id ? Number(r.organization_id) : null,
    organization_name: r.organization_name ? String(r.organization_name) : null,
    last_message: r.last_message ? String(r.last_message) : null,
    last_message_at: r.last_message_at ? String(r.last_message_at) : null,
    unread_count: Number(r.unread_count ?? 0),
  }));

  const unreadCount = clients.reduce((sum, c) => sum + c.unread_count, 0);

  if (summaryOnly || !requestedClientId) {
    return NextResponse.json({ clients, messages: [], unreadCount });
  }

  // Verify selected client belongs to Admin's organization
  const targetClient = clients.find((c) => c.id === requestedClientId);
  if (!targetClient) {
    return NextResponse.json({ error: "Client not found" }, { status: 404 });
  }

  const msgRes = await db.execute({
    sql: `
      SELECT m.id, m.organization_id, m.client_id, m.sender_id, m.message,
             m.attachment_name, m.attachment_mime, m.attachment_size, m.created_at,
             u.name AS sender_name, u.role AS sender_role
      FROM client_chat_messages m
      JOIN users u ON u.id = m.sender_id
      WHERE m.client_id = ?
      ORDER BY m.id ASC
      LIMIT 300
    `,
    args: [requestedClientId],
  });

  const messages = msgRes.rows.map((m) => ({
    id: Number(m.id),
    organization_id: m.organization_id ? Number(m.organization_id) : null,
    client_id: Number(m.client_id),
    sender_id: Number(m.sender_id),
    sender_name: String(m.sender_name),
    sender_role: String(m.sender_role),
    message: String(m.message),
    attachment_name: m.attachment_name ? String(m.attachment_name) : null,
    attachment_mime: m.attachment_mime ? String(m.attachment_mime) : null,
    attachment_size: Number(m.attachment_size ?? 0),
    created_at: toUtcIsoString(m.created_at),
  }));

  if (messages.length > 0) {
    await upsertReadCursor(
      db,
      session.id,
      requestedClientId,
      messages[messages.length - 1].id
    );
  }

  return NextResponse.json({ clients, messages, unreadCount });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role === "Employee") {
    return NextResponse.json(
      { error: "Employees do not have access to Client Chat." },
      { status: 403 }
    );
  }

  try {
    const contentType = req.headers.get("content-type") || "";
    let clientId = 0;
    let message = "";
    let attachmentName: string | null = null;
    let attachmentPath: string | null = null;
    let attachmentMime: string | null = null;
    let attachmentSize = 0;

    if (contentType.includes("multipart/form-data")) {
      const fd = await req.formData();
      clientId = Number(fd.get("client_id") || 0);
      message = String(fd.get("message") || "").trim();
      const file = fd.get("file") as File | null;

      if (file && file instanceof File && file.size > 0) {
        const uploadDir = getUploadDirectory("client-chat");
        await mkdir(uploadDir, { recursive: true });
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const uniqueName = `${Date.now()}_${crypto.randomBytes(4).toString("hex")}_${safeName}`;
        await writeFile(
          path.join(uploadDir, uniqueName),
          Buffer.from(await file.arrayBuffer())
        );

        attachmentName = file.name;
        attachmentPath = `uploads/client-chat/${uniqueName}`;
        attachmentMime = file.type || "application/octet-stream";
        attachmentSize = file.size;
      }
    } else {
      const body = await req.json();
      clientId = Number(body.client_id || 0);
      message = String(body.message || "").trim();
    }

    const db = await ensureDbInitialized();
    let orgId = session.organization_id || null;

    if (session.role === "Client") {
      clientId = session.id;
    } else {
      if (!clientId) {
        return NextResponse.json(
          { error: "Client ID is required." },
          { status: 400 }
        );
      }
      const cRes = await db.execute({
        sql: "SELECT id, role, organization_id FROM users WHERE id = ? LIMIT 1",
        args: [clientId],
      });
      const target = cRes.rows[0];
      if (!target || String(target.role) !== "Client") {
        return NextResponse.json(
          { error: "Client account not found." },
          { status: 404 }
        );
      }
      if (
        session.role === "Admin" &&
        session.organization_id &&
        Number(target.organization_id) !== session.organization_id
      ) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
      orgId = target.organization_id ? Number(target.organization_id) : null;
    }

    if (!message && !attachmentName) {
      return NextResponse.json(
        { error: "Message or file attachment is required." },
        { status: 400 }
      );
    }

    const displayMessage = message || `[Shared File] ${attachmentName}`;
    const sentAt = new Date();

    const res = await db.execute({
      sql: `INSERT INTO client_chat_messages (organization_id, client_id, sender_id, message, attachment_name, attachment_path, attachment_mime, attachment_size, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        orgId,
        clientId,
        session.id,
        displayMessage,
        attachmentName,
        attachmentPath,
        attachmentMime,
        attachmentSize,
        toUtcSqlDateTime(sentAt),
      ],
    });

    const newId = Number(res.lastInsertRowid);
    if (newId) {
      await upsertReadCursor(db, session.id, clientId, newId);
    }

    return NextResponse.json(
      {
        message: {
          id: newId,
          organization_id: orgId,
          client_id: clientId,
          sender_id: session.id,
          sender_name: session.name,
          sender_role: session.role,
          message: displayMessage,
          attachment_name: attachmentName,
          attachment_mime: attachmentMime,
          attachment_size: attachmentSize,
          created_at: sentAt.toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Client chat send error:", err);
    return NextResponse.json(
      { error: "Failed to send message." },
      { status: 500 }
    );
  }
}
