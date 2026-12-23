import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

function getKarachiDateAndTime(): { today: string; nowTime: string } {
  const now = new Date();
  const tz = "Asia/Karachi";
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const nowTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now);
  return { today, nowTime };
}

export async function GET(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role === "Client") {
    return NextResponse.json({ error: "Clients do not have attendance records." }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const month = searchParams.get("month") || new Date().toISOString().slice(0, 7);
  const requestedUserId = Number(searchParams.get("userId") || session.id);

  const isAdminOrSuper =
    session.role === "Admin" || session.role === "SuperAdmin";
  const targetUserId = isAdminOrSuper ? requestedUserId : session.id;

  const db = await ensureDbInitialized();

  // Only non-client users can have attendance records.
  if (isAdminOrSuper) {
    const uRes = await db.execute({
      sql: "SELECT organization_id, role FROM users WHERE id = ? LIMIT 1",
      args: [targetUserId],
    });
    if (
      !uRes.rows[0] ||
      uRes.rows[0].role === "Client" ||
      (session.role === "Admin" && Number(uRes.rows[0].organization_id) !== session.organization_id)
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  const res = await db.execute({
    sql: `SELECT * FROM attendance_logs
          WHERE user_id = ? AND date LIKE ?
          ORDER BY date ASC`,
    args: [targetUserId, `${month}%`],
  });

  const logs = res.rows.map((r) => ({
    id: Number(r.id),
    user_id: Number(r.user_id),
    date: String(r.date),
    status: String(r.status),
    check_in: r.check_in ? String(r.check_in) : "",
    check_out: r.check_out ? String(r.check_out) : "",
    extra_time: Number(r.extra_time ?? 0) === 1,
    notes: r.notes ? String(r.notes) : "",
  }));

  const { today } = getKarachiDateAndTime();
  const todayRes = await db.execute({
    sql: "SELECT * FROM attendance_logs WHERE user_id = ? AND date = ? LIMIT 1",
    args: [session.id, today],
  });
  const todayRow = todayRes.rows[0]
    ? {
        date: String(todayRes.rows[0].date),
        status: String(todayRes.rows[0].status),
        check_in: todayRes.rows[0].check_in
          ? String(todayRes.rows[0].check_in)
          : null,
        check_out: todayRes.rows[0].check_out
          ? String(todayRes.rows[0].check_out)
          : null,
      }
    : null;

  return NextResponse.json({ logs, todayLog: todayRow });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role === "Client") {
    return NextResponse.json({ error: "Clients do not have attendance records." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const db = await ensureDbInitialized();
    const { today, nowTime } = getKarachiDateAndTime();

    // Quick Check In / Check Out for current user
    if (body.action === "check_in") {
      const existing = await db.execute({
        sql: "SELECT id, check_in FROM attendance_logs WHERE user_id = ? AND date = ? LIMIT 1",
        args: [session.id, today],
      });
      if (existing.rows.length > 0) {
        await db.execute({
          sql: "UPDATE attendance_logs SET status = 'Present', check_in = COALESCE(check_in, ?) WHERE id = ?",
          args: [nowTime, Number(existing.rows[0].id)],
        });
      } else {
        await db.execute({
          sql: "INSERT INTO attendance_logs (user_id, organization_id, date, status, check_in) VALUES (?, ?, ?, 'Present', ?)",
          args: [session.id, session.organization_id, today, nowTime],
        });
      }
      return NextResponse.json({ success: true, check_in: nowTime });
    }

    if (body.action === "check_out") {
      const existing = await db.execute({
        sql: "SELECT id FROM attendance_logs WHERE user_id = ? AND date = ? LIMIT 1",
        args: [session.id, today],
      });
      if (existing.rows.length > 0) {
        await db.execute({
          sql: "UPDATE attendance_logs SET check_out = ? WHERE id = ?",
          args: [nowTime, Number(existing.rows[0].id)],
        });
      } else {
        await db.execute({
          sql: "INSERT INTO attendance_logs (user_id, organization_id, date, status, check_out) VALUES (?, ?, ?, 'Present', ?)",
          args: [session.id, session.organization_id, today, nowTime],
        });
      }
      return NextResponse.json({ success: true, check_out: nowTime });
    }

    // Save specific day row (Admin/SuperAdmin for any org user, or self)
    const isAdminOrSuper =
      session.role === "Admin" || session.role === "SuperAdmin";
    const targetUserId = isAdminOrSuper && body.user_id ? Number(body.user_id) : session.id;
    if (isAdminOrSuper) {
      const targetUser = await db.execute({
        sql: "SELECT organization_id, role FROM users WHERE id = ? LIMIT 1",
        args: [targetUserId],
      });
      if (
        !targetUser.rows[0] ||
        targetUser.rows[0].role === "Client" ||
        (session.role === "Admin" && Number(targetUser.rows[0].organization_id) !== session.organization_id)
      ) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
    }
    const date = String(body.date || "").trim();
    const status = String(body.status || "Present");
    const checkIn = body.check_in ? String(body.check_in) : null;
    const checkOut = body.check_out ? String(body.check_out) : null;
    const extraTime = body.extra_time ? 1 : 0;
    const notes = body.notes ? String(body.notes).trim() : null;

    if (!date) {
      return NextResponse.json({ error: "Date is required." }, { status: 400 });
    }

    const existingRow = await db.execute({
      sql: "SELECT id, status, check_in, check_out FROM attendance_logs WHERE user_id = ? AND date = ? LIMIT 1",
      args: [targetUserId, date],
    });
    if (existingRow.rows.length > 0) {
      if (isAdminOrSuper) {
        await db.execute({
          sql: `UPDATE attendance_logs
                SET status = ?, check_in = ?, check_out = ?, extra_time = ?, notes = ?
                WHERE id = ?`,
          args: [status, checkIn, checkOut, extraTime, notes, Number(existingRow.rows[0].id)],
        });
      } else {
        // Employees cannot alter recorded check_in, check_out, or status manually
        await db.execute({
          sql: `UPDATE attendance_logs SET extra_time = ?, notes = ? WHERE id = ?`,
          args: [extraTime, notes, Number(existingRow.rows[0].id)],
        });
      }
    } else {
      if (!isAdminOrSuper) {
        return NextResponse.json(
          { error: "Please use Check In / Check Out buttons to record attendance." },
          { status: 403 }
        );
      }
      await db.execute({
        sql: `INSERT INTO attendance_logs (user_id, organization_id, date, status, check_in, check_out, extra_time, notes)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          targetUserId,
          session.organization_id,
          date,
          status,
          checkIn,
          checkOut,
          extraTime,
          notes,
        ],
      });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Attendance save error:", err);
    return NextResponse.json(
      { error: "Failed to save attendance." },
      { status: 500 }
    );
  }
}
