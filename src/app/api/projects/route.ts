import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

const socialFields = [
  "instagram_url",
  "facebook_url",
  "youtube_url",
  "tiktok_url",
] as const;

function normalizeSocialUrl(value: unknown): string | null | undefined {
  const raw = String(value || "").trim();
  if (!raw) return null;

  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    if (url.protocol !== "http:" && url.protocol !== "https:") return undefined;
    return url.toString();
  } catch {
    return undefined;
  }
}

function readSocialUrls(body: Record<string, unknown>) {
  const socialUrls = Object.fromEntries(
    socialFields.map((field) => [field, normalizeSocialUrl(body[field])])
  ) as Record<(typeof socialFields)[number], string | null | undefined>;

  if (Object.values(socialUrls).some((value) => value === undefined)) {
    return null;
  }
  return socialUrls as Record<(typeof socialFields)[number], string | null>;
}

export async function GET() {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await ensureDbInitialized();
  const isSuper = session.role === "SuperAdmin";
  const isClient = session.role === "Client";
  const isMarketingManager = session.role === "Performance Marketer" || session.role === "Social Media Manager";
  const res = await db.execute({
    sql: `SELECT id, name, description, scope_summary, scope_details, instagram_url, facebook_url, youtube_url, tiktok_url,
                 start_date, end_date, status, organization_id, created_by, created_at
          FROM projects
          ${isSuper ? "" : isClient || isMarketingManager ? "WHERE id IN (SELECT project_id FROM client_project_access WHERE user_id = ?)" : "WHERE organization_id = ?"}
          ORDER BY LOWER(name) ASC, id ASC`,
    args: isSuper ? [] : [isClient || isMarketingManager ? session.id : session.organization_id || 1],
  });

  const projects = res.rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    description: r.description ? String(r.description) : null,
    scope_summary: r.scope_summary ? String(r.scope_summary) : null,
    scope_details: r.scope_details ? String(r.scope_details) : null,
    instagram_url: r.instagram_url ? String(r.instagram_url) : null,
    facebook_url: r.facebook_url ? String(r.facebook_url) : null,
    youtube_url: r.youtube_url ? String(r.youtube_url) : null,
    tiktok_url: r.tiktok_url ? String(r.tiktok_url) : null,
    start_date: r.start_date ? String(r.start_date) : null,
    end_date: r.end_date ? String(r.end_date) : null,
    status: r.status === "On Hold" || r.status === "Offboarded" ? r.status : "Active",
    organization_id: r.organization_id ? Number(r.organization_id) : null,
    created_by: r.created_by ? Number(r.created_by) : null,
    created_at: String(r.created_at),
  }));

  return NextResponse.json({ projects });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || (session.role !== "Admin" && session.role !== "SuperAdmin")) {
    return NextResponse.json(
      { error: "Only Admins can create projects." },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const description = String(body.description || "").trim();
    const scopeSummary = String(body.scope_summary || "").trim();
    const scopeDetails = String(body.scope_details || "").trim();
    const status = body.status === "On Hold" || body.status === "Offboarded" ? body.status : "Active";
    const socialUrls = readSocialUrls(body);
    const orgId =
      session.role === "SuperAdmin" && body.organization_id
        ? Number(body.organization_id)
        : session.organization_id || 1;

    if (!name) {
      return NextResponse.json(
        { error: "Project name is required." },
        { status: 400 }
      );
    }
    if (!socialUrls) {
      return NextResponse.json(
        { error: "Enter valid URLs for any social links provided." },
        { status: 400 }
      );
    }

    const db = await ensureDbInitialized();
    const result = await db.execute({
      sql: `INSERT INTO projects (
              name, description, scope_summary, scope_details, instagram_url, facebook_url, youtube_url,
              tiktok_url, status, organization_id, created_by
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        name,
        description || null,
        scopeSummary || null,
        scopeDetails || null,
        socialUrls.instagram_url,
        socialUrls.facebook_url,
        socialUrls.youtube_url,
        socialUrls.tiktok_url,
        status,
        orgId,
        session.id,
      ],
    });

    return NextResponse.json(
      {
        project: {
          id: Number(result.lastInsertRowid),
          name,
          description: description || null,
          scope_summary: scopeSummary || null,
          scope_details: scopeDetails || null,
          ...socialUrls,
          organization_id: orgId,
          created_by: session.id,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Create project error:", err);
    return NextResponse.json(
      { error: "Failed to create project." },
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
    const id = Number(body.id);
    const name = String(body.name || "").trim();
    const description = String(body.description || "").trim();
    const scopeSummary = String(body.scope_summary || "").trim();
    const scopeDetails = String(body.scope_details || "").trim();
    const status = body.status === "On Hold" || body.status === "Offboarded" ? body.status : "Active";
    const socialUrls = readSocialUrls(body);
    if (!id || !name) {
      return NextResponse.json(
        { error: "Project ID and name are required." },
        { status: 400 }
      );
    }
    if (!socialUrls) {
      return NextResponse.json(
        { error: "Enter valid URLs for any social links provided." },
        { status: 400 }
      );
    }

    const db = await ensureDbInitialized();
    const projectRes = await db.execute({
      sql: "SELECT organization_id FROM projects WHERE id = ? LIMIT 1",
      args: [id],
    });
    const project = projectRes.rows[0];
    if (!project) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }
    if (
      session.role !== "SuperAdmin" &&
      Number(project.organization_id) !== session.organization_id
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await db.execute({
      sql: `UPDATE projects
            SET name = ?, description = ?, scope_summary = ?, scope_details = ?, instagram_url = ?, facebook_url = ?,
                youtube_url = ?, tiktok_url = ?, status = ?
            WHERE id = ?`,
      args: [
        name,
        description || null,
        scopeSummary || null,
        scopeDetails || null,
        socialUrls.instagram_url,
        socialUrls.facebook_url,
        socialUrls.youtube_url,
        socialUrls.tiktok_url,
        status,
        id,
      ],
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Update project error:", err);
    return NextResponse.json(
      { error: "Failed to update project." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || (session.role !== "Admin" && session.role !== "SuperAdmin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  if (!id) {
    return NextResponse.json({ error: "Project ID required" }, { status: 400 });
  }
  const db = await ensureDbInitialized();
  if (session.role !== "SuperAdmin") {
    const projRes = await db.execute({
      sql: "SELECT organization_id FROM projects WHERE id = ? LIMIT 1",
      args: [id],
    });
    if (
      !projRes.rows[0] ||
      Number(projRes.rows[0].organization_id) !== session.organization_id
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }
  await db.execute({ sql: "DELETE FROM projects WHERE id = ?", args: [id] });
  return NextResponse.json({ success: true });
}
