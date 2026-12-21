import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const orgIdParam = searchParams.get("organizationId");

  const conditions: string[] = [];
  const args: (string | number)[] = [];

  if (session.role === "SuperAdmin") {
    if (orgIdParam && orgIdParam !== "All") {
      conditions.push("cp.organization_id = ?");
      args.push(Number(orgIdParam));
    }
  } else if (session.role === "Admin") {
    if (session.organization_id) {
      conditions.push("cp.organization_id = ?");
      args.push(session.organization_id);
    }
  } else {
    conditions.push("cp.assigned_to = ?");
    args.push(session.id);
    if (session.organization_id) {
      conditions.push("cp.organization_id = ?");
      args.push(session.organization_id);
    }
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const db = await ensureDbInitialized();
  const res = await db.execute({
    sql: `
      SELECT
        cp.*,
        p.name AS project_name,
        u.name AS assignee_name,
        l.name AS lead_name,
        COALESCE(t.status, 'Pending') AS status
      FROM content_plans cp
      LEFT JOIN projects p ON p.id = cp.project_id
      LEFT JOIN users u ON u.id = cp.assigned_to
      LEFT JOIN users l ON l.id = cp.lead_id
      LEFT JOIN tasks t ON t.id = cp.task_id
      ${whereClause}
      ORDER BY cp.publish_date ASC, cp.id DESC
    `,
    args,
  });

  const plans = res.rows.map((r) => ({
    id: Number(r.id),
    organization_id: r.organization_id ? Number(r.organization_id) : null,
    project_id: r.project_id ? Number(r.project_id) : null,
    project_name: r.project_name ? String(r.project_name) : null,
    task_id: r.task_id ? Number(r.task_id) : null,
    lead_id: r.lead_id ? Number(r.lead_id) : null,
    lead_name: r.lead_name ? String(r.lead_name) : null,
    assigned_to: r.assigned_to ? Number(r.assigned_to) : null,
    assignee_name: r.assignee_name ? String(r.assignee_name) : null,
    platform: String(r.platform || "Instagram"),
    content_type: String(r.content_type || "Post"),
    publish_date: String(r.publish_date),
    end_date: r.end_date ? String(r.end_date) : null,
    week_label: r.week_label ? String(r.week_label) : null,
    priority: String(r.priority || "Medium"),
    title: String(r.title),
    caption_notes: r.caption_notes ? String(r.caption_notes) : null,
    status: String(r.status || "Pending"),
    created_at: String(r.created_at),
  }));

  return NextResponse.json({ plans });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "Admin" && session.role !== "SuperAdmin") {
    return NextResponse.json(
      { error: "Only Admins can create content plans." },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    const projectId = body.project_id ? Number(body.project_id) : null;
    const leadId = body.lead_id ? Number(body.lead_id) : null;
    const assignedTo = body.assigned_to ? Number(body.assigned_to) : null;
    const platform = String(body.platform || "Instagram").trim();
    const contentType = String(body.content_type || "Post").trim();
    const publishDate = String(body.publish_date || "").trim();
    const endDate = body.end_date ? String(body.end_date).trim() : publishDate;
    const weekLabel = body.week_label ? String(body.week_label).trim() : null;
    const priority = ["Critical", "High", "Medium", "Low"].includes(
      body.priority
    )
      ? String(body.priority)
      : "Medium";
    const captionNotes = String(body.caption_notes || "").trim();

    if (!title || !publishDate) {
      return NextResponse.json(
        { error: "Content title and publish date are required." },
        { status: 400 }
      );
    }

    const db = await ensureDbInitialized();
    let finalOrgId = session.organization_id || 1;

    if (assignedTo) {
      const targetRes = await db.execute({
        sql: "SELECT id, role, organization_id FROM users WHERE id = ? LIMIT 1",
        args: [assignedTo],
      });
      const targetUser = targetRes.rows[0];
      if (!targetUser) {
        return NextResponse.json(
          { error: "Assigned user not found." },
          { status: 404 }
        );
      }
      if (String(targetUser.role) === "SuperAdmin") {
        return NextResponse.json(
          { error: "Tasks cannot be assigned to a Super Admin." },
          { status: 403 }
        );
      }
      if (
        session.role === "Admin" &&
        session.organization_id &&
        Number(targetUser.organization_id) !== session.organization_id
      ) {
        return NextResponse.json(
          { error: "You can only assign plans to users in your organization." },
          { status: 403 }
        );
      }
      if (session.role === "SuperAdmin" && targetUser.organization_id) {
        finalOrgId = Number(targetUser.organization_id);
      }
    }

    const rangeText =
      endDate && endDate !== publishDate
        ? `${publishDate} to ${endDate}${weekLabel ? ` (${weekLabel})` : ""}`
        : `${publishDate}${weekLabel ? ` (${weekLabel})` : ""}`;
    const taskDescription = `[Content Plan • ${platform} • ${contentType} • ${rangeText}]${
      captionNotes ? `\n\n${captionNotes}` : ""
    }`;

    // 1. Create the linked Task with source = 'content_plan'
    const taskRes = await db.execute({
      sql: `INSERT INTO tasks (organization_id, project_id, assigned_to, title, description, priority, status, deadline, created_by, assigned_by, source)
            VALUES (?, ?, ?, ?, ?, ?, 'Pending', ?, ?, ?, 'content_plan')`,
      args: [
        finalOrgId,
        projectId,
        assignedTo,
        title,
        taskDescription,
        priority,
        endDate || publishDate,
        session.id,
        session.id,
      ],
    });
    const taskId = Number(taskRes.lastInsertRowid);

    // 2. Create the Content Plan entry
    const planRes = await db.execute({
      sql: `INSERT INTO content_plans (organization_id, project_id, task_id, lead_id, assigned_to, platform, content_type, publish_date, end_date, week_label, priority, title, caption_notes, created_by)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        finalOrgId,
        projectId,
        taskId,
        leadId,
        assignedTo,
        platform,
        contentType,
        publishDate,
        endDate || publishDate,
        weekLabel,
        priority,
        title,
        captionNotes || null,
        session.id,
      ],
    });

    // 3. Notify assignee
    if (assignedTo) {
      await db.execute({
        sql: `INSERT INTO notifications (user_id, message, type, task_id, read_status, is_read)
              VALUES (?, ?, 'task_assigned', ?, 'Unread', 0)`,
        args: [
          assignedTo,
          `New Content Plan task "${title}" (${platform} ${contentType}) has been assigned to you by ${session.name}.`,
          taskId,
        ],
      });
    }

    return NextResponse.json(
      { id: Number(planRes.lastInsertRowid), task_id: taskId, success: true },
      { status: 201 }
    );
  } catch (err) {
    console.error("Create content plan error:", err);
    return NextResponse.json(
      { error: "Failed to create content plan." },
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
    const id = Number(body.id || 0);
    if (!id) {
      return NextResponse.json({ error: "Plan ID is required." }, { status: 400 });
    }

    const db = await ensureDbInitialized();
    const existingRes = await db.execute({
      sql: "SELECT * FROM content_plans WHERE id = ? LIMIT 1",
      args: [id],
    });
    const existing = existingRes.rows[0];
    if (!existing) {
      return NextResponse.json({ error: "Content plan not found." }, { status: 404 });
    }

    if (
      session.role !== "SuperAdmin" &&
      session.organization_id &&
      Number(existing.organization_id) !== session.organization_id
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const title = String(body.title || existing.title).trim();
    const projectId =
      body.project_id !== undefined
        ? body.project_id
          ? Number(body.project_id)
          : null
        : existing.project_id
          ? Number(existing.project_id)
          : null;
    const leadId =
      body.lead_id !== undefined
        ? body.lead_id
          ? Number(body.lead_id)
          : null
        : existing.lead_id
          ? Number(existing.lead_id)
          : null;
    const assignedTo =
      body.assigned_to !== undefined
        ? body.assigned_to
          ? Number(body.assigned_to)
          : null
        : existing.assigned_to
          ? Number(existing.assigned_to)
          : null;
    const platform = String(body.platform || existing.platform).trim();
    const contentType = String(body.content_type || existing.content_type).trim();
    const publishDate = String(body.publish_date || existing.publish_date).trim();
    const endDate = body.end_date
      ? String(body.end_date).trim()
      : publishDate;
    const weekLabel =
      body.week_label !== undefined
        ? body.week_label
          ? String(body.week_label).trim()
          : null
        : existing.week_label
          ? String(existing.week_label)
          : null;
    const priority = ["Critical", "High", "Medium", "Low"].includes(
      body.priority
    )
      ? String(body.priority)
      : String(existing.priority);
    const captionNotes =
      body.caption_notes !== undefined
        ? String(body.caption_notes || "").trim()
        : existing.caption_notes
          ? String(existing.caption_notes)
          : "";

    if (assignedTo) {
      const targetRes = await db.execute({
        sql: "SELECT role, organization_id FROM users WHERE id = ? LIMIT 1",
        args: [assignedTo],
      });
      const targetUser = targetRes.rows[0];
      if (!targetUser || String(targetUser.role) === "SuperAdmin") {
        return NextResponse.json(
          { error: "Invalid assignee (cannot assign to Super Admin)." },
          { status: 403 }
        );
      }
      if (
        session.role === "Admin" &&
        session.organization_id &&
        Number(targetUser.organization_id) !== session.organization_id
      ) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
    }

    await db.execute({
      sql: `UPDATE content_plans
            SET project_id = ?, lead_id = ?, assigned_to = ?, platform = ?, content_type = ?,
                publish_date = ?, end_date = ?, week_label = ?, priority = ?, title = ?, caption_notes = ?
            WHERE id = ?`,
      args: [
        projectId,
        leadId,
        assignedTo,
        platform,
        contentType,
        publishDate,
        endDate,
        weekLabel,
        priority,
        title,
        captionNotes || null,
        id,
      ],
    });

    if (existing.task_id) {
      const rangeText =
        endDate && endDate !== publishDate
          ? `${publishDate} to ${endDate}${weekLabel ? ` (${weekLabel})` : ""}`
          : `${publishDate}${weekLabel ? ` (${weekLabel})` : ""}`;
      const taskDescription = `[Content Plan • ${platform} • ${contentType} • ${rangeText}]${
        captionNotes ? `\n\n${captionNotes}` : ""
      }`;

      await db.execute({
        sql: `UPDATE tasks
              SET project_id = ?, assigned_to = ?, title = ?, description = ?, priority = ?, deadline = ?
              WHERE id = ?`,
        args: [
          projectId,
          assignedTo,
          title,
          taskDescription,
          priority,
          endDate || publishDate,
          Number(existing.task_id),
        ],
      });

      if (assignedTo && assignedTo !== Number(existing.assigned_to)) {
        await db.execute({
          sql: `INSERT INTO notifications (user_id, message, type, task_id, read_status, is_read)
                VALUES (?, ?, 'task_assigned', ?, 'Unread', 0)`,
          args: [
            assignedTo,
            `Content Plan task "${title}" (${platform} ${contentType}) has been assigned to you by ${session.name}.`,
            Number(existing.task_id),
          ],
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Update content plan error:", err);
    return NextResponse.json(
      { error: "Failed to update content plan." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getSessionUser();
  if (!session || (session.role !== "Admin" && session.role !== "SuperAdmin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const id = Number(new URL(req.url).searchParams.get("id") || 0);
  if (!id) {
    return NextResponse.json({ error: "Plan ID required" }, { status: 400 });
  }

  const db = await ensureDbInitialized();
  const planRes = await db.execute({
    sql: "SELECT organization_id, task_id FROM content_plans WHERE id = ? LIMIT 1",
    args: [id],
  });
  const plan = planRes.rows[0];
  if (!plan) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (
    session.role !== "SuperAdmin" &&
    session.organization_id &&
    Number(plan.organization_id) !== session.organization_id
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (plan.task_id) {
    await db.execute({
      sql: "DELETE FROM tasks WHERE id = ?",
      args: [Number(plan.task_id)],
    });
  }
  await db.execute({ sql: "DELETE FROM content_plans WHERE id = ?", args: [id] });

  return NextResponse.json({ success: true });
}
