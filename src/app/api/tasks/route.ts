import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { isTaskManagerRole } from "@/lib/types";

export async function GET(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const priority = searchParams.get("priority");
  const projectId = searchParams.get("projectId");
  const search = searchParams.get("search");
  const orgIdParam = searchParams.get("organizationId");

  const conditions: string[] = [];
  const args: (string | number)[] = [];

  if (session.role === "SuperAdmin") {
    if (orgIdParam && orgIdParam !== "All") {
      conditions.push("t.organization_id = ?");
      args.push(Number(orgIdParam));
    }
  } else if (session.role === "Admin") {
    if (session.organization_id) {
      conditions.push("t.organization_id = ?");
      args.push(session.organization_id);
    }
  } else if (session.role === "Performance Marketer" || session.role === "Social Media Manager") {
    conditions.push("t.project_id IN (SELECT project_id FROM client_project_access WHERE user_id = ?)");
    args.push(session.id);
  } else if (session.role === "Client") {
    conditions.push("t.project_id IN (SELECT project_id FROM client_project_access WHERE user_id = ?)");
    args.push(session.id);
  } else {
    conditions.push("t.assigned_to = ?");
    args.push(session.id);
    if (session.organization_id) {
      conditions.push("t.organization_id = ?");
      args.push(session.organization_id);
    }
  }

  if (status && status !== "All") {
    conditions.push("t.status = ?");
    args.push(status);
  }
  if (priority && priority !== "All") {
    conditions.push("t.priority = ?");
    args.push(priority);
  }
  if (projectId && projectId !== "All") {
    conditions.push("t.project_id = ?");
    args.push(Number(projectId));
  }
  if (search && search.trim()) {
    conditions.push("(t.title LIKE ? OR t.description LIKE ?)");
    const term = `%${search.trim()}%`;
    args.push(term, term);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const db = await ensureDbInitialized();
  const res = await db.execute({
    sql: `
      SELECT
        t.*,
        o.name AS organization_name,
        p.name AS project_name,
        u.name AS assignee_name,
        u.email AS assignee_email,
        u.role AS assignee_role,
        c.name AS creator_name,
        c.role AS creator_role,
        a.name AS assigned_by_name,
        a.role AS assigned_by_role,
        (SELECT COUNT(*) FROM task_files tf WHERE tf.task_id = t.id) AS file_count,
        (SELECT COUNT(*) FROM task_shared_links tsl WHERE tsl.task_id = t.id) AS link_count,
        (SELECT COUNT(*) FROM task_comments tc WHERE tc.task_id = t.id) AS comment_count
      FROM tasks t
      LEFT JOIN organizations o ON o.id = t.organization_id
      LEFT JOIN projects p ON p.id = t.project_id
      LEFT JOIN users u ON u.id = t.assigned_to
      LEFT JOIN users c ON c.id = t.created_by
      LEFT JOIN users a ON a.id = t.assigned_by
      ${whereClause}
      ORDER BY t.id DESC
    `,
    args,
  });

  const tasks = res.rows.map((r) => ({
    id: Number(r.id),
    organization_id: r.organization_id ? Number(r.organization_id) : null,
    organization_name: r.organization_name ? String(r.organization_name) : null,
    project_id: r.project_id ? Number(r.project_id) : null,
    project_name: r.project_name ? String(r.project_name) : null,
    assigned_to: r.assigned_to ? Number(r.assigned_to) : null,
    assignee_role: r.assignee_role ? String(r.assignee_role) : null,
    assigned_by: r.assigned_by ? Number(r.assigned_by) : null,
    assigned_by_name: r.assigned_by_name
      ? String(r.assigned_by_name)
      : null,
    assigned_by_role: r.assigned_by_role
      ? String(r.assigned_by_role)
      : null,
    assignee_name: r.assignee_name ? String(r.assignee_name) : null,
    assignee_email: r.assignee_email ? String(r.assignee_email) : null,
    title: String(r.title),
    description: r.description ? String(r.description) : null,
    priority: String(r.priority),
    status: String(r.status),
    deadline: r.deadline ? String(r.deadline) : null,
    created_by: r.created_by ? Number(r.created_by) : null,
    creator_name: r.creator_name ? String(r.creator_name) : null,
    creator_role: r.creator_role ? String(r.creator_role) : null,
    approved_by: r.approved_by ? Number(r.approved_by) : null,
    approved_at: r.approved_at ? String(r.approved_at) : null,
    completed_at: r.completed_at ? String(r.completed_at) : null,
    created_at: String(r.created_at),
    source: r.source ? String(r.source) : "task",
    file_count: Number(r.file_count ?? 0),
    link_count: Number(r.link_count ?? 0),
    comment_count: Number(r.comment_count ?? 0),
  }));

  return NextResponse.json({ tasks });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isTaskManagerRole(session.role)) {
    return NextResponse.json(
      { error: "Only Admins can create tasks." },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    const description = String(body.description || "").trim();
    const projectId = body.project_id ? Number(body.project_id) : null;
    const assignedToIds: number[] = Array.isArray(body.assigned_to)
      ? [...new Set<number>((body.assigned_to as unknown[]).map((id) => Number(id)).filter((id) => Number.isInteger(id) && id > 0))]
      : body.assigned_to && Number(body.assigned_to) > 0
        ? [Number(body.assigned_to)]
        : [];
    const priority = ["Critical", "High", "Medium", "Low"].includes(
      body.priority
    )
      ? String(body.priority)
      : "Medium";
    const deadline = body.deadline ? String(body.deadline) : null;
    const sharedLinks = Array.isArray(body.shared_links)
      ? body.shared_links
      : [];

    const orgId =
      session.role === "SuperAdmin" && body.organization_id
        ? Number(body.organization_id)
        : session.organization_id || 1;

    if (!title) {
      return NextResponse.json(
        { error: "Task title is required." },
        { status: 400 }
      );
    }
    if (body.bulk_mode && assignedToIds.length === 0) {
      return NextResponse.json(
        { error: "Select at least one user for a bulk task." },
        { status: 400 }
      );
    }

    const db = await ensureDbInitialized();
    let projectOrganizationId: number | null = null;

    if (projectId) {
      const projectRes = await db.execute({
        sql: "SELECT id, organization_id FROM projects WHERE id = ? LIMIT 1",
        args: [projectId],
      });
      if (!projectRes.rows[0]) {
        return NextResponse.json({ error: "Project not found." }, { status: 404 });
      }
      projectOrganizationId = projectRes.rows[0].organization_id
        ? Number(projectRes.rows[0].organization_id)
        : null;
      if (
        session.role !== "SuperAdmin" &&
        projectOrganizationId &&
        projectOrganizationId !== session.organization_id
      ) {
        return NextResponse.json({ error: "You can only create tasks in your organization." }, { status: 403 });
      }
    }

    if (session.role === "Performance Marketer" || session.role === "Social Media Manager") {
      if (!projectId) {
        return NextResponse.json({ error: "Choose one of your assigned projects for this task." }, { status: 400 });
      }
      const allowedProject = await db.execute({
        sql: "SELECT 1 FROM client_project_access WHERE user_id = ? AND project_id = ? LIMIT 1",
        args: [session.id, projectId],
      });
      if (!allowedProject.rows.length) {
        return NextResponse.json({ error: "You can only create tasks in your assigned projects." }, { status: 403 });
      }
    }

    let assignees: Record<string, unknown>[] = [];
    if (assignedToIds.length) {
      const targetRes = await db.execute({
        sql: `SELECT id, role, organization_id FROM users WHERE id IN (${assignedToIds.map(() => "?").join(",")})`,
        args: assignedToIds,
      });
      assignees = targetRes.rows;
      if (assignees.length !== assignedToIds.length) {
        return NextResponse.json({ error: "One or more assigned users were not found." }, { status: 404 });
      }
      if (assignees.some((user) => String(user.role) === "SuperAdmin")) {
        return NextResponse.json(
          { error: "Tasks cannot be assigned to a Super Admin." },
          { status: 403 }
        );
      }
      if (session.role !== "SuperAdmin" && session.organization_id && assignees.some(
        (user) => Number(user.organization_id) !== session.organization_id
      )) {
        return NextResponse.json(
          { error: "You can only assign tasks to users in your organization." },
          { status: 403 }
        );
      }
      if (projectOrganizationId && assignees.some(
        (user) => Number(user.organization_id) !== projectOrganizationId
      )) {
        return NextResponse.json({ error: "All assignees must belong to the selected project's organization." }, { status: 403 });
      }
    }

    const tasksToCreate = assignees.length ? assignees : [null];
    const taskIds: number[] = [];
    for (const assignee of tasksToCreate) {
      const assigneeId = assignee ? Number(assignee.id) : null;
      const taskOrganizationId = assignee?.organization_id
        ? Number(assignee.organization_id)
        : projectOrganizationId || orgId;
      const result = await db.execute({
        sql: `INSERT INTO tasks (organization_id, project_id, assigned_to, title, description, priority, status, deadline, created_by, assigned_by)
              VALUES (?, ?, ?, ?, ?, ?, 'Pending', ?, ?, ?)`,
        args: [
          taskOrganizationId,
          projectId,
          assigneeId,
          title,
          description || null,
          priority,
          deadline,
          session.id,
          session.id,
        ],
      });
      const taskId = Number(result.lastInsertRowid);
      taskIds.push(taskId);

      for (const link of sharedLinks) {
        const linkTitle = String(link?.title || "").trim();
        const linkUrl = String(link?.url || "").trim();
        if (linkTitle && linkUrl) {
          await db.execute({
            sql: "INSERT INTO task_shared_links (task_id, user_id, title, url) VALUES (?, ?, ?, ?)",
            args: [taskId, session.id, linkTitle, linkUrl],
          });
        }
      }

      if (!assigneeId) continue;
      await db.execute({
        sql: `INSERT INTO notifications (user_id, message, type, task_id, read_status, is_read)
              VALUES (?, ?, 'task_assigned', ?, 'Unread', 0)`,
        args: [
          assigneeId,
          `New task "${title}" (${priority} priority) has been assigned to you by ${session.name}.`,
          taskId,
        ],
      });
    }

    return NextResponse.json({
      id: taskIds[0],
      ids: taskIds,
      count: taskIds.length,
      success: true,
    }, { status: 201 });
  } catch (err) {
    console.error("Create task error:", err);
    return NextResponse.json(
      { error: "Failed to create task." },
      { status: 500 }
    );
  }
}
