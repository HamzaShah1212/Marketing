import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const withUserId = Number(searchParams.get("withUserId") || 0);

  const db = await ensureDbInitialized();

  // Fetch active users in the same organization (SuperAdmin sees all active users)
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
      WHERE u.id != ? AND u.status = 'Active'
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
        SELECT * FROM chat_messages
        WHERE (sender_id = ? AND receiver_id = ?)
           OR (sender_id = ? AND receiver_id = ?)
        ORDER BY id ASC
        LIMIT 200
      `,
      args: [session.id, withUserId, withUserId, session.id],
    });

    messages = msgRes.rows.map((m) => ({
      id: Number(m.id),
      sender_id: Number(m.sender_id),
      receiver_id: Number(m.receiver_id),
      message: String(m.message),
      is_read: Number(m.is_read ?? 0),
      created_at: String(m.created_at),
    }));
  }

  return NextResponse.json({ people, messages });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const receiverId = Number(body.receiver_id);
    const message = String(body.message || "").trim();

    if (!receiverId || !message) {
      return NextResponse.json(
        { error: "Recipient and message are required." },
        { status: 400 }
      );
    }

    const db = await ensureDbInitialized();
    const res = await db.execute({
      sql: "INSERT INTO chat_messages (sender_id, receiver_id, message, is_read) VALUES (?, ?, ?, 0)",
      args: [session.id, receiverId, message],
    });

    return NextResponse.json(
      {
        message: {
          id: Number(res.lastInsertRowid),
          sender_id: session.id,
          receiver_id: receiverId,
          message,
          is_read: 0,
          created_at: new Date().toISOString(),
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
