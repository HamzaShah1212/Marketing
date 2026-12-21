import { NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "Admin" && session.role !== "SuperAdmin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const db = await ensureDbInitialized();
  const result = await db.execute({
    sql: `SELECT h.id, h.user_id, h.logged_in_at,
                 u.name AS client_name, u.email AS client_email
          FROM client_login_history h
          JOIN users u ON u.id = h.user_id
          WHERE u.role = 'Client'
            ${session.role === "SuperAdmin" ? "" : "AND u.organization_id = ?"}
          ORDER BY h.logged_in_at DESC, h.id DESC`,
    args: session.role === "SuperAdmin" ? [] : [session.organization_id || 1],
  });

  return NextResponse.json({
    logins: result.rows.map((row) => ({
      id: Number(row.id),
      user_id: Number(row.user_id),
      client_name: String(row.client_name),
      client_email: String(row.client_email),
      logged_in_at: String(row.logged_in_at),
    })),
  });
}
