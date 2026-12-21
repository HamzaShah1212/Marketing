import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "SuperAdmin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const db = await ensureDbInitialized();
  const res = await db.execute(`
    SELECT
      o.*,
      (SELECT COUNT(*) FROM users u WHERE u.organization_id = o.id) AS user_count,
      (SELECT COUNT(*) FROM projects p WHERE p.organization_id = o.id) AS project_count,
      (SELECT COUNT(*) FROM tasks t WHERE t.organization_id = o.id) AS task_count
    FROM organizations o
    ORDER BY o.id ASC
  `);

  const organizations = res.rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    slug: String(r.slug),
    logo_url: r.logo_url ? String(r.logo_url) : null,
    status: String(r.status) as "Active" | "Inactive",
    created_at: String(r.created_at),
    user_count: Number(r.user_count ?? 0),
    project_count: Number(r.project_count ?? 0),
    task_count: Number(r.task_count ?? 0),
  }));

  return NextResponse.json({ organizations });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || session.role !== "SuperAdmin") {
    return NextResponse.json(
      { error: "Only Super Admin can create organizations." },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const logoUrl = body.logo_url ? String(body.logo_url).trim() : null;
    const adminName = String(body.adminName || "").trim();
    const adminEmail = String(body.adminEmail || "").trim().toLowerCase();
    const adminPassword = String(body.adminPassword || "");

    if (!name) {
      return NextResponse.json(
        { error: "Organization name is required." },
        { status: 400 }
      );
    }

    const slug =
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") || `org-${Date.now()}`;

    const db = await ensureDbInitialized();
    const existingSlug = await db.execute({
      sql: "SELECT id FROM organizations WHERE slug = ? LIMIT 1",
      args: [slug],
    });
    const finalSlug =
      existingSlug.rows.length > 0 ? `${slug}-${Date.now()}` : slug;

    const orgRes = await db.execute({
      sql: "INSERT INTO organizations (name, slug, logo_url, status) VALUES (?, ?, ?, 'Active')",
      args: [name, finalSlug, logoUrl],
    });
    const orgId = Number(orgRes.lastInsertRowid);

    if (adminName && adminEmail && adminPassword.length >= 6) {
      const dupUser = await db.execute({
        sql: "SELECT id FROM users WHERE lower(email) = ? LIMIT 1",
        args: [adminEmail],
      });
      if (dupUser.rows.length > 0) {
        return NextResponse.json(
          {
            error:
              "Organization created, but Admin email already exists. Please add a different Admin in User Management.",
          },
          { status: 409 }
        );
      }
      const hash = await bcrypt.hash(adminPassword, 10);
      await db.execute({
        sql: `INSERT INTO users (name, email, password, role, status, department, organization_id)
              VALUES (?, ?, ?, 'Admin', 'Active', 'Management', ?)`,
        args: [adminName, adminEmail, hash, orgId],
      });
    }

    return NextResponse.json(
      {
        organization: {
          id: orgId,
          name,
          slug: finalSlug,
          logo_url: logoUrl,
          status: "Active",
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Create organization error:", err);
    return NextResponse.json(
      { error: "Failed to create organization." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || (session.role !== "SuperAdmin" && session.role !== "Admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const id =
      session.role === "SuperAdmin"
        ? Number(body.id)
        : session.organization_id || 0;

    if (!id) {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    const db = await ensureDbInitialized();

    if (body.name !== undefined) {
      const name = String(body.name || "").trim();
      if (!name) {
        return NextResponse.json(
          { error: "Organization name cannot be empty." },
          { status: 400 }
        );
      }
      await db.execute({
        sql: "UPDATE organizations SET name = ? WHERE id = ?",
        args: [name, id],
      });
    }

    if (body.logo_url !== undefined) {
      const logoUrl = body.logo_url ? String(body.logo_url).trim() : null;
      await db.execute({
        sql: "UPDATE organizations SET logo_url = ? WHERE id = ?",
        args: [logoUrl, id],
      });
    }

    if (body.status && session.role === "SuperAdmin") {
      const status = body.status === "Inactive" ? "Inactive" : "Active";
      await db.execute({
        sql: "UPDATE organizations SET status = ? WHERE id = ?",
        args: [status, id],
      });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to update organization." },
      { status: 500 }
    );
  }
}
