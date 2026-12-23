import { NextRequest, NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { getUploadDirectory } from "@/lib/uploads";
import { clientCanAccessProject } from "@/lib/client-access";
import { isTaskManagerRole } from "@/lib/types";

export async function GET(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const projectId = Number(searchParams.get("projectId") || 0);
  if (!projectId) {
    return NextResponse.json({ meta: null, resources: [] });
  }

  const db = await ensureDbInitialized();
  const projRes = await db.execute({
    sql: "SELECT id, organization_id FROM projects WHERE id = ? LIMIT 1",
    args: [projectId],
  });
  const proj = projRes.rows[0];
  if (!proj) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }
  if (!(await clientCanAccessProject(db, session, projectId))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (
    session.role !== "SuperAdmin" &&
    session.organization_id &&
    Number(proj.organization_id) !== session.organization_id
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const [metaRes, resRes] = await Promise.all([
    db.execute({
      sql: "SELECT * FROM project_meta WHERE project_id = ? LIMIT 1",
      args: [projectId],
    }),
    db.execute({
      sql: `SELECT pr.*, u.name AS creator_name
            FROM project_resources pr
            LEFT JOIN users u ON u.id = pr.created_by
            WHERE pr.project_id = ?
            ORDER BY pr.id DESC`,
      args: [projectId],
    }),
  ]);

  const m = metaRes.rows[0];
  const meta = m
    ? {
        project_id: Number(m.project_id),
        main_drive_link: m.main_drive_link ? String(m.main_drive_link) : "",
        figma_link: m.figma_link ? String(m.figma_link) : "",
        docs_link: m.docs_link ? String(m.docs_link) : "",
        repo_link: m.repo_link ? String(m.repo_link) : "",
        scope_summary: m.scope_summary ? String(m.scope_summary) : "",
        tech_stack: m.tech_stack ? String(m.tech_stack) : "",
        primary_color: m.primary_color ? String(m.primary_color) : "#0263b7",
        secondary_color: m.secondary_color
          ? String(m.secondary_color)
          : "#0ea5e9",
        accent_color: m.accent_color ? String(m.accent_color) : "#10b981",
      }
    : {
        project_id: projectId,
        main_drive_link: "",
        figma_link: "",
        docs_link: "",
        repo_link: "",
        scope_summary: "",
        tech_stack: "",
        primary_color: "#0263b7",
        secondary_color: "#0ea5e9",
        accent_color: "#10b981",
      };

  const resources = resRes.rows.map((r) => ({
    id: Number(r.id),
    project_id: Number(r.project_id),
    title: String(r.title),
    url: r.url ? String(r.url) : null,
    category: String(r.category || "Drive"),
    description: r.description ? String(r.description) : null,
    file_name: r.file_name ? String(r.file_name) : null,
    file_size: Number(r.file_size ?? 0),
    created_by: r.created_by ? Number(r.created_by) : null,
    creator_name: r.creator_name ? String(r.creator_name) : "Admin",
    created_at: String(r.created_at),
  }));

  return NextResponse.json({ meta: session.role === "Client" ? null : meta, resources });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isTaskManagerRole(session.role) && session.role !== "Client") {
    return NextResponse.json(
      { error: "Only Admins or managers can add or modify project files." },
      { status: 403 }
    );
  }

  try {
    const contentType = req.headers.get("content-type") || "";
    const db = await ensureDbInitialized();

    if (contentType.includes("multipart/form-data")) {
      const fd = await req.formData();
      const projectId = Number(fd.get("project_id") || 0);
      const title = String(fd.get("title") || "").trim();
      const category = String(fd.get("category") || "File");
      const description = String(fd.get("description") || "").trim();
      const url = String(fd.get("url") || "").trim() || null;
      const file = fd.get("file") as File | null;

      if (!projectId || !title) {
        return NextResponse.json(
          { error: "Project and title are required." },
          { status: 400 }
        );
      }
      if ((!file || file.size === 0) && !url) {
        return NextResponse.json({ error: "Add a Drive link or choose a file to share." }, { status: 400 });
      }
      if (url) {
        try {
          const parsedUrl = new URL(url);
          if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") throw new Error("Invalid protocol");
        } catch {
          return NextResponse.json({ error: "Enter a valid HTTP or HTTPS link." }, { status: 400 });
        }
      }
      if (!(await clientCanAccessProject(db, session, projectId))) {
        return NextResponse.json({ error: "You do not have access to this project." }, { status: 403 });
      }
      if (session.role === "Client" && file && file.size > 20 * 1024 * 1024) {
        return NextResponse.json({ error: "Client uploads must be 20 MB or smaller." }, { status: 400 });
      }
      if (session.role === "Client" && file && !new Set(["image/jpeg", "image/png", "image/gif", "image/webp", "application/pdf"]).has(file.type)) {
        return NextResponse.json({ error: "Upload a PNG, JPEG, GIF, WebP, or PDF file." }, { status: 400 });
      }

      if (session.role !== "SuperAdmin") {
        const pCheck = await db.execute({
          sql: "SELECT organization_id FROM projects WHERE id = ? LIMIT 1",
          args: [projectId],
        });
        if (
          !pCheck.rows[0] ||
          Number(pCheck.rows[0].organization_id) !== session.organization_id
        ) {
          return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
      }

      let fileName: string | null = null;
      let filePath: string | null = null;
      let fileSize = 0;

      if (file && file instanceof File && file.size > 0) {
        const uploadDir = getUploadDirectory("projects");
        await mkdir(uploadDir, { recursive: true });
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const uniqueName = `${Date.now()}_${crypto.randomBytes(4).toString("hex")}_${safeName}`;
        await writeFile(
          path.join(uploadDir, uniqueName),
          Buffer.from(await file.arrayBuffer())
        );
        fileName = file.name;
        filePath = `uploads/projects/${uniqueName}`;
        fileSize = file.size;
      }

      const res = await db.execute({
        sql: `INSERT INTO project_resources (project_id, title, url, category, description, file_name, file_path, file_size, created_by)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          projectId,
          title,
          url,
          category,
          description || null,
          fileName,
          filePath,
          fileSize,
          session.id,
        ],
      });

      return NextResponse.json(
        { id: Number(res.lastInsertRowid), success: true },
        { status: 201 }
      );
    }

    const body = await req.json();

    if (body.action === "edit_resource") {
      if (session.role !== "Admin" && session.role !== "SuperAdmin") {
        return NextResponse.json({ error: "Only Admins can edit project resources." }, { status: 403 });
      }
      const id = Number(body.id);
      const title = String(body.title || "").trim();
      const url = String(body.url || "").trim();
      const category = String(body.category || "Drive").trim();
      const description = String(body.description || "").trim();
      if (!id || !title) return NextResponse.json({ error: "Resource ID and title are required." }, { status: 400 });
      if (url) {
        try {
          const parsedUrl = new URL(url);
          if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") throw new Error("Invalid protocol");
        } catch {
          return NextResponse.json({ error: "Enter a valid HTTP or HTTPS link." }, { status: 400 });
        }
      }
      const existing = await db.execute({
        sql: `SELECT pr.id, pr.file_name, p.organization_id
              FROM project_resources pr JOIN projects p ON p.id = pr.project_id
              WHERE pr.id = ? LIMIT 1`,
        args: [id],
      });
      const resource = existing.rows[0];
      if (!resource) return NextResponse.json({ error: "Resource not found." }, { status: 404 });
      if (session.role !== "SuperAdmin" && Number(resource.organization_id) !== session.organization_id) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
      if (!url && !resource.file_name) return NextResponse.json({ error: "A resource must have a URL or uploaded file." }, { status: 400 });
      await db.execute({
        sql: "UPDATE project_resources SET title = ?, url = ?, category = ?, description = ? WHERE id = ?",
        args: [title, url || null, category || "Drive", description || null, id],
      });
      return NextResponse.json({ success: true });
    }

    // Update project_meta (Primary URLs, Scope, Colors)
    if (body.action === "save_meta") {
      if (session.role !== "Admin" && session.role !== "SuperAdmin") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
      const projectId = Number(body.project_id);
      if (!projectId) {
        return NextResponse.json(
          { error: "Project ID required" },
          { status: 400 }
        );
      }
      if (session.role !== "SuperAdmin") {
        const pCheck = await db.execute({
          sql: "SELECT organization_id FROM projects WHERE id = ? LIMIT 1",
          args: [projectId],
        });
        if (
          !pCheck.rows[0] ||
          Number(pCheck.rows[0].organization_id) !== session.organization_id
        ) {
          return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
      }

      const existingMeta = await db.execute({
        sql: "SELECT id FROM project_meta WHERE project_id = ? LIMIT 1",
        args: [projectId],
      });
      if (existingMeta.rows.length > 0) {
        await db.execute({
          sql: `UPDATE project_meta
                SET main_drive_link = ?, figma_link = ?, docs_link = ?, repo_link = ?,
                    scope_summary = ?, tech_stack = ?, primary_color = ?, secondary_color = ?,
                    accent_color = ?, updated_at = datetime('now')
                WHERE project_id = ?`,
          args: [
            body.main_drive_link || null,
            body.figma_link || null,
            body.docs_link || null,
            body.repo_link || null,
            body.scope_summary || null,
            body.tech_stack || null,
            body.primary_color || "#0263b7",
            body.secondary_color || "#0ea5e9",
            body.accent_color || "#10b981",
            projectId,
          ],
        });
      } else {
        await db.execute({
          sql: `INSERT INTO project_meta (project_id, main_drive_link, figma_link, docs_link, repo_link, scope_summary, tech_stack, primary_color, secondary_color, accent_color, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
          args: [
            projectId,
            body.main_drive_link || null,
            body.figma_link || null,
            body.docs_link || null,
            body.repo_link || null,
            body.scope_summary || null,
            body.tech_stack || null,
            body.primary_color || "#0263b7",
            body.secondary_color || "#0ea5e9",
            body.accent_color || "#10b981",
          ],
        });
      }

      return NextResponse.json({ success: true });
    }

    // Add URL resource
    const projectId = Number(body.project_id);
    const title = String(body.title || "").trim();
    const url = String(body.url || "").trim();
    const category = String(body.category || "Drive");
    const description = String(body.description || "").trim();

    if (!projectId || !title || !url) {
      return NextResponse.json(
        { error: "Project, title, and URL are required." },
        { status: 400 }
      );
    }
    try {
      const parsedUrl = new URL(url);
      if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") throw new Error("Invalid protocol");
    } catch {
      return NextResponse.json({ error: "Enter a valid HTTP or HTTPS link." }, { status: 400 });
    }
    if (!(await clientCanAccessProject(db, session, projectId))) {
      return NextResponse.json({ error: "You do not have access to this project." }, { status: 403 });
    }
    if (session.role !== "SuperAdmin") {
      const pCheck = await db.execute({
        sql: "SELECT organization_id FROM projects WHERE id = ? LIMIT 1",
        args: [projectId],
      });
      if (
        !pCheck.rows[0] ||
        Number(pCheck.rows[0].organization_id) !== session.organization_id
      ) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
    }

    const res = await db.execute({
      sql: `INSERT INTO project_resources (project_id, title, url, category, description, created_by)
            VALUES (?, ?, ?, ?, ?, ?)`,
      args: [projectId, title, url, category, description || null, session.id],
    });

    return NextResponse.json(
      { id: Number(res.lastInsertRowid), success: true },
      { status: 201 }
    );
  } catch (err) {
    console.error("Project files POST error:", err);
    return NextResponse.json(
      { error: "Failed to save project resource." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "Admin" && session.role !== "SuperAdmin") {
    return NextResponse.json(
      { error: "Only Admins can delete project files." },
      { status: 403 }
    );
  }

  const id = Number(new URL(req.url).searchParams.get("id") || 0);
  if (!id) {
    return NextResponse.json({ error: "Resource ID required" }, { status: 400 });
  }

  const db = await ensureDbInitialized();
  const resRow = await db.execute({
    sql: `SELECT pr.created_by, p.organization_id
          FROM project_resources pr
          JOIN projects p ON p.id = pr.project_id
          WHERE pr.id = ? LIMIT 1`,
    args: [id],
  });
  const resource = resRow.rows[0];
  if (!resource) {
    return NextResponse.json({ error: "Resource not found" }, { status: 404 });
  }
  if (session.role !== "SuperAdmin") {
    if (Number(resource.organization_id) !== session.organization_id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    if (
      session.role !== "Admin" &&
      Number(resource.created_by) !== session.id
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }
  await db.execute({
    sql: "DELETE FROM project_resources WHERE id = ?",
    args: [id],
  });
  return NextResponse.json({ success: true });
}
