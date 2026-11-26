import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { ensureDbInitialized } from "./db";
import type { UserRole } from "./types";

export interface SessionUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: "Active" | "Inactive";
  department: string | null;
  organization_id: number | null;
  organization_name: string | null;
  organization_logo: string | null;
}

const COOKIE_NAME = "taskflow_session";

function getJwtSecret(): Uint8Array {
  const secret =
    process.env.JWT_SECRET || "safecity-task-management-super-secret-key-2026";
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(user: SessionUser): Promise<string> {
  return new SignJWT({
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
    organization_id: user.organization_id,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getJwtSecret());
}

export async function setSessionCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
    secure: process.env.FORCE_HTTPS_COOKIE === "true",
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return null;

    const { payload } = await jwtVerify(token, getJwtSecret());
    const userId = Number(payload.id);
    if (!userId) return null;

    const db = await ensureDbInitialized();
    const res = await db.execute({
      sql: `
        SELECT u.id, u.name, u.email, u.role, u.status, u.department, u.organization_id,
               o.name AS organization_name, o.logo_url AS organization_logo, o.status AS org_status
        FROM users u
        LEFT JOIN organizations o ON o.id = u.organization_id
        WHERE u.id = ? LIMIT 1
      `,
      args: [userId],
    });

    const row = res.rows[0];
    if (!row || row.status !== "Active") return null;
    if (row.organization_id && row.org_status === "Inactive") return null;

    return {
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
  } catch {
    return null;
  }
}
