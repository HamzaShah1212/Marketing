import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "Admin" && session.role !== "SuperAdmin" && session.role !== "Performance Marketer" && session.role !== "Social Media Manager") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const db = await ensureDbInitialized();
  const isSuper = session.role === "SuperAdmin";
  const res = await db.execute({
    sql: `
      SELECT
        u.id, u.name, u.email, u.role, u.status, u.department, u.organization_id, u.created_at,
        o.name AS organization_name,
        COUNT(t.id) as task_count
      FROM users u
      LEFT JOIN organizations o ON o.id = u.organization_id
      LEFT JOIN tasks t ON t.assigned_to = u.id
      ${isSuper ? "" : "WHERE u.organization_id = ? AND u.role != 'SuperAdmin'"}
      GROUP BY u.id
      ORDER BY u.id ASC
    `,
    args: isSuper ? [] : [session.organization_id || 1],
  });

  const accessRes = await db.execute("SELECT user_id, project_id FROM client_project_access");
  const projectsByUser = new Map<number, number[]>();
  for (const access of accessRes.rows) {
    const owner = Number(access.user_id);
    projectsByUser.set(owner, [...(projectsByUser.get(owner) || []), Number(access.project_id)]);
  }
  const users = res.rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    email: String(r.email),
    role: String(r.role),
    status: String(r.status),
    department: r.department ? String(r.department) : null,
    organization_id: r.organization_id ? Number(r.organization_id) : null,
    organization_name: r.organization_name ? String(r.organization_name) : null,
    created_at: String(r.created_at),
    task_count: Number(r.task_count ?? 0),
    project_ids: projectsByUser.get(Number(r.id)) || [],
  }));

  if (session.role === "Performance Marketer" || session.role === "Social Media Manager") {
    return NextResponse.json({ users: users.map(({ id, name, role, status, department, organization_id, project_ids }) => ({ id, name, role, status, department, organization_id, project_ids })) });
  }

  return NextResponse.json({ users });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "Admin" && session.role !== "SuperAdmin") {
    return NextResponse.json(
      { error: "Only Admins can add users." },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const role =
      body.role === "Performance Marketer" || body.role === "Social Media Manager"
        ? body.role
        : body.role === "Admin"
        ? "Admin"
        : body.role === "Client"
          ? "Client"
        : body.role === "SuperAdmin" && session.role === "SuperAdmin"
          ? "SuperAdmin"
          : "Employee";
    const department = String(body.department || "Operations").trim();
    const organizationId =
      role === "SuperAdmin"
        ? null
        : session.role === "SuperAdmin" && body.organization_id
          ? Number(body.organization_id)
          : session.organization_id || 1;

    if (!name || !email || password.length < 6) {
      return NextResponse.json(
        { error: "Name, valid email, and password (min 6 chars) are required." },
        { status: 400 }
      );
    }

    const db = await ensureDbInitialized();
    const existing = await db.execute({
      sql: "SELECT id FROM users WHERE lower(email) = ? LIMIT 1",
      args: [email],
    });
    if (existing.rows.length > 0) {
      return NextResponse.json(
        { error: "A user with this email already exists." },
        { status: 409 }
      );
    }

    const hash = await bcrypt.hash(password, 10);
    const result = await db.execute({
      sql: "INSERT INTO users (name, email, password, role, status, department, organization_id) VALUES (?, ?, ?, ?, 'Active', ?, ?)",
      args: [name, email, hash, role, department, organizationId],
    });

    const newUserId = Number(result.lastInsertRowid);
    if (role === "Client" || role === "Performance Marketer" || role === "Social Media Manager") {
      const projectIds = Array.isArray(body.project_ids)
        ? [...new Set(body.project_ids.map(Number).filter((id: number) => Number.isInteger(id) && id > 0))]
        : [];
      if (!projectIds.length) {
        await db.execute({ sql: "DELETE FROM users WHERE id = ?", args: [newUserId] });
        return NextResponse.json({ error: "Select at least one project for this account." }, { status: 400 });
      }
      const projectRes = await db.execute({
        sql: `SELECT id, organization_id FROM projects WHERE id IN (${projectIds.map(() => "?").join(",")})${session.role === "SuperAdmin" ? "" : " AND organization_id = ?"}`,
        args: session.role === "SuperAdmin" ? projectIds : [...projectIds, organizationId],
      });
      if (projectRes.rows.length !== projectIds.length) {
        await db.execute({ sql: "DELETE FROM users WHERE id = ?", args: [newUserId] });
        return NextResponse.json({ error: "One or more selected projects are unavailable." }, { status: 400 });
      }
      const assignedOrgIds = new Set(projectRes.rows.map((project) => Number(project.organization_id)));
      if (assignedOrgIds.size !== 1) {
        await db.execute({ sql: "DELETE FROM users WHERE id = ?", args: [newUserId] });
        return NextResponse.json({ error: "A client account can only be assigned projects from one organization." }, { status: 400 });
      }
      await db.execute({ sql: "UPDATE users SET organization_id = ? WHERE id = ?", args: [Number(projectRes.rows[0].organization_id), newUserId] });
      for (const projectId of projectIds) {
        await db.execute({ sql: "INSERT INTO client_project_access (user_id, project_id) VALUES (?, ?)", args: [newUserId, projectId] });
      }
    }
    await db.execute({
      sql: "INSERT INTO notifications (user_id, message, type, read_status, is_read) VALUES (?, ?, 'welcome', 'Unread', 0)",
      args: [
        newUserId,
        `Welcome to TaskFlow, ${name}! Your ${role} account is ready.`,
      ],
    });

    return NextResponse.json(
      {
        user: {
          id: newUserId,
          name,
          email,
          role,
          status: "Active",
          department,
          organization_id: organizationId,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Create user error:", err);
    return NextResponse.json(
      { error: "Failed to create user." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || (session.role !== "Admin" && session.role !== "SuperAdmin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const userId = Number(body.id);
    if (!userId) {
      return NextResponse.json({ error: "User ID is required." }, { status: 400 });
    }
    if (userId === session.id && body.status === "Inactive") {
      return NextResponse.json(
        { error: "You cannot deactivate your own account." },
        { status: 400 }
      );
    }

    const db = await ensureDbInitialized();
    const targetRes = await db.execute({
      sql: "SELECT id, role, organization_id FROM users WHERE id = ? LIMIT 1",
      args: [userId],
    });
    const targetUser = targetRes.rows[0];
    if (!targetUser) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }
    if (session.role !== "SuperAdmin") {
      if (
        String(targetUser.role) === "SuperAdmin" ||
        Number(targetUser.organization_id) !== session.organization_id
      ) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
    }

    if (body.name !== undefined) {
      const name = String(body.name || "").trim();
      if (!name) {
        return NextResponse.json(
          { error: "Name cannot be empty." },
          { status: 400 }
        );
      }
      await db.execute({
        sql: "UPDATE users SET name = ? WHERE id = ?",
        args: [name, userId],
      });
    }

    if (body.email !== undefined) {
      const email = String(body.email || "").trim().toLowerCase();
      if (!email) {
        return NextResponse.json(
          { error: "Email cannot be empty." },
          { status: 400 }
        );
      }
      const dup = await db.execute({
        sql: "SELECT id FROM users WHERE lower(email) = ? AND id != ? LIMIT 1",
        args: [email, userId],
      });
      if (dup.rows.length > 0) {
        return NextResponse.json(
          { error: "Another user already uses this email." },
          { status: 409 }
        );
      }
      await db.execute({
        sql: "UPDATE users SET email = ? WHERE id = ?",
        args: [email, userId],
      });
    }

    if (body.password && String(body.password).length > 0) {
      const pw = String(body.password);
      if (pw.length < 6) {
        return NextResponse.json(
          { error: "Password must be at least 6 characters." },
          { status: 400 }
        );
      }
      const hash = await bcrypt.hash(pw, 10);
      await db.execute({
        sql: "UPDATE users SET password = ? WHERE id = ?",
        args: [hash, userId],
      });
    }

    if (body.department !== undefined) {
      const dept = String(body.department || "Operations").trim();
      await db.execute({
        sql: "UPDATE users SET department = ? WHERE id = ?",
        args: [dept, userId],
      });
    }

    if (
      session.role === "SuperAdmin" &&
      body.organization_id !== undefined
    ) {
      const orgId = body.organization_id ? Number(body.organization_id) : null;
      await db.execute({
        sql: "UPDATE users SET organization_id = ? WHERE id = ?",
        args: [orgId, userId],
      });
    }

    if (body.status && (body.status === "Active" || body.status === "Inactive")) {
      await db.execute({
        sql: "UPDATE users SET status = ? WHERE id = ?",
        args: [body.status, userId],
      });
    }
    if (
      body.role &&
      (body.role === "Admin" ||
        body.role === "Performance Marketer" ||
        body.role === "Social Media Manager" ||
        body.role === "Employee" ||
        body.role === "Client" ||
        (body.role === "SuperAdmin" && session.role === "SuperAdmin"))
    ) {
      await db.execute({
        sql: "UPDATE users SET role = ? WHERE id = ?",
        args: [body.role, userId],
      });
      if (body.role !== "Client" && body.role !== "Performance Marketer" && body.role !== "Social Media Manager") {
        await db.execute({ sql: "DELETE FROM client_project_access WHERE user_id = ?", args: [userId] });
      }
    }

    if (body.project_ids !== undefined) {
      const projectScopedRole = (role: unknown) => role === "Client" || role === "Performance Marketer" || role === "Social Media Manager";
      if (!projectScopedRole(targetUser.role) && !projectScopedRole(body.role)) {
        return NextResponse.json({ error: "Project assignments are only available for clients and marketing managers." }, { status: 400 });
      }
      const projectIds = Array.isArray(body.project_ids)
        ? [...new Set(body.project_ids.map(Number).filter((id: number) => Number.isInteger(id) && id > 0))]
        : [];
      if (!projectIds.length) return NextResponse.json({ error: "Select at least one project for this account." }, { status: 400 });
      const projectRes = await db.execute({
        sql: `SELECT id, organization_id FROM projects WHERE id IN (${projectIds.map(() => "?").join(",")})${session.role === "SuperAdmin" ? "" : " AND organization_id = ?"}`,
        args: session.role === "SuperAdmin" ? projectIds : [...projectIds, session.organization_id || 1],
      });
      if (projectRes.rows.length !== projectIds.length) return NextResponse.json({ error: "One or more selected projects are unavailable." }, { status: 400 });
      const clientOrgIds = new Set(projectRes.rows.map((project) => Number(project.organization_id)));
      if (clientOrgIds.size !== 1) return NextResponse.json({ error: "A client account can only be assigned projects from one organization." }, { status: 400 });
      await db.execute({ sql: "UPDATE users SET organization_id = ? WHERE id = ?", args: [Number(projectRes.rows[0].organization_id), userId] });
      await db.execute({ sql: "DELETE FROM client_project_access WHERE user_id = ?", args: [userId] });
      for (const projectId of projectIds) await db.execute({ sql: "INSERT INTO client_project_access (user_id, project_id) VALUES (?, ?)", args: [userId, projectId] });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Update user error:", err);
    return NextResponse.json(
      { error: "Failed to update user." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || (session.role !== "Admin" && session.role !== "SuperAdmin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const userId = Number(new URL(req.url).searchParams.get("id") || 0);
  if (!userId) {
    return NextResponse.json({ error: "User ID is required." }, { status: 400 });
  }
  if (userId === session.id) {
    return NextResponse.json(
      { error: "You cannot delete your own account." },
      { status: 400 }
    );
  }

  const db = await ensureDbInitialized();
  const targetRes = await db.execute({
    sql: "SELECT id, role, organization_id FROM users WHERE id = ? LIMIT 1",
    args: [userId],
  });
  const targetUser = targetRes.rows[0];
  if (!targetUser) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }

  if (session.role !== "SuperAdmin") {
    if (
      String(targetUser.role) === "SuperAdmin" ||
      Number(targetUser.organization_id) !== session.organization_id
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  await db.execute({ sql: "DELETE FROM users WHERE id = ?", args: [userId] });
  return NextResponse.json({ success: true });
}
