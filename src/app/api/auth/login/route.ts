import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { ensureDbInitialized } from "@/lib/db";
import { createSessionToken, setSessionCookie, type SessionUser } from "@/lib/auth";
import type { UserRole } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const db = await ensureDbInitialized();
    const res = await db.execute({
      sql: `
        SELECT u.id, u.name, u.email, u.password, u.role, u.status, u.department, u.organization_id,
               o.name AS organization_name, o.logo_url AS organization_logo, o.status AS org_status
        FROM users u
        LEFT JOIN organizations o ON o.id = u.organization_id
        WHERE lower(u.email) = ? LIMIT 1
      `,
      args: [email],
    });

    const row = res.rows[0];
    if (!row) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    if (row.status !== "Active") {
      return NextResponse.json(
        { error: "Your account is inactive. Please contact an administrator." },
        { status: 403 }
      );
    }

    if (row.organization_id && row.org_status === "Inactive") {
      return NextResponse.json(
        { error: "Your organization is currently inactive. Contact Super Admin." },
        { status: 403 }
      );
    }

    const rawHash = String(row.password).replace(/^\$2y\$/, "$2a$");
    const isValid = await bcrypt.compare(password, rawHash);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    if (String(row.role) === "Client") {
      const loggedInAt = new Date().toISOString().slice(0, 19).replace("T", " ");
      await db.execute({
        sql: "INSERT INTO client_login_history (user_id, logged_in_at) VALUES (?, ?)",
        args: [Number(row.id), loggedInAt],
      });
    }

    const user: SessionUser = {
      id: Number(row.id),
      name: String(row.name),
      email: String(row.email),
      role: String(row.role) as UserRole,
      status: String(row.status) as "Active" | "Inactive",
      department: row.department ? String(row.department) : null,
      organization_id: row.organization_id ? Number(row.organization_id) : null,
      organization_name: row.organization_name
        ? String(row.organization_name)
        : null,
      organization_logo: row.organization_logo
        ? String(row.organization_logo)
        : null,
    };

    const token = await createSessionToken(user);
    await setSessionCookie(token);

    return NextResponse.json({ user });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "Failed to sign in." },
      { status: 500 }
    );
  }
}
