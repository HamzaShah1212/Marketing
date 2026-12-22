import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { clientCanAccessTask } from "@/lib/client-access";
import { isTaskManagerRole } from "@/lib/types";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const taskId = Number(id);
  if (!taskId) {
    return NextResponse.json({ error: "Invalid task ID" }, { status: 400 });
  }

  const db = await ensureDbInitialized();
  const taskRes = await db.execute({
    sql: `
                  SELECT t.*, p.name AS project_name, u.name AS assignee_name,
                    u.email AS assignee_email, u.role AS assignee_role,
                    c.name AS creator_name, c.role AS creator_role,
                    a.name AS assigned_by_name, a.role AS assigned_by_role
      FROM tasks t
      LEFT JOIN projects p ON p.id = t.project_id
      LEFT JOIN users u ON u.id = t.assigned_to
      LEFT JOIN users c ON c.id = t.created_by
            LEFT JOIN users a ON a.id = t.assigned_by
      WHERE t.id = ?
      LIMIT 1
    `,
    args: [taskId],
  });

  const task = taskRes.rows[0];
  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  if (!(await clientCanAccessTask(db, session, taskId))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (session.role === "Performance Marketer" || session.role === "Social Media Manager") {
    const projectAccess = await db.execute({
      sql: "SELECT 1 FROM client_project_access WHERE user_id = ? AND project_id = ? LIMIT 1",
      args: [session.id, Number(task.project_id)],
    });
    if (!projectAccess.rows.length) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const isAdminOrSuper =
    isTaskManagerRole(session.role);

  if (!isAdminOrSuper && session.role !== "Client" && Number(task.assigned_to) !== session.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (
    session.role !== "SuperAdmin" && isTaskManagerRole(session.role) &&
    session.organization_id &&
    task.organization_id &&
    Number(task.organization_id) !== session.organization_id
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const [filesRes, linksRes, commentsRes] = await Promise.all([
    db.execute({
      sql: `SELECT tf.*, u.name AS uploader_name FROM task_files tf
            LEFT JOIN users u ON u.id = tf.uploaded_by
            WHERE tf.task_id = ? ORDER BY tf.id DESC`,
      args: [taskId],
    }),
    db.execute({
      sql: `SELECT tsl.*, u.name AS user_name FROM task_shared_links tsl
            LEFT JOIN users u ON u.id = tsl.user_id
            WHERE tsl.task_id = ? ORDER BY tsl.id DESC`,
      args: [taskId],
    }),
    db.execute({
      sql: `SELECT tc.*, u.name AS user_name, u.role AS user_role FROM task_comments tc
            JOIN users u ON u.id = tc.user_id
            WHERE tc.task_id = ? ORDER BY tc.id ASC`,
      args: [taskId],
    }),
  ]);

  return NextResponse.json({
    task: {
      id: Number(task.id),
      project_id: task.project_id ? Number(task.project_id) : null,
      project_name: task.project_name ? String(task.project_name) : null,
      assigned_to: task.assigned_to ? Number(task.assigned_to) : null,
      assignee_role: task.assignee_role ? String(task.assignee_role) : null,
      assigned_by: task.assigned_by ? Number(task.assigned_by) : null,
      assigned_by_name: task.assigned_by_name
        ? String(task.assigned_by_name)
        : null,
      assigned_by_role: task.assigned_by_role
        ? String(task.assigned_by_role)
        : null,
      assignee_name: task.assignee_name ? String(task.assignee_name) : null,
      assignee_email: task.assignee_email ? String(task.assignee_email) : null,
      title: String(task.title),
      description: task.description ? String(task.description) : null,
      priority: String(task.priority),
      status: String(task.status),
      deadline: task.deadline ? String(task.deadline) : null,
      created_by: task.created_by ? Number(task.created_by) : null,
      creator_name: task.creator_name ? String(task.creator_name) : null,
      creator_role: task.creator_role ? String(task.creator_role) : null,
      approved_by: task.approved_by ? Number(task.approved_by) : null,
      approved_at: task.approved_at ? String(task.approved_at) : null,
      completed_at: task.completed_at ? String(task.completed_at) : null,
      created_at: String(task.created_at),
    },
    files: filesRes.rows.map((f) => ({
      id: Number(f.id),
      task_id: Number(f.task_id),
      file_name: String(f.file_name),
      file_path: String(f.file_path),
      file_size: Number(f.file_size ?? 0),
      mime_type: String(f.mime_type || "application/octet-stream"),
      uploaded_by: f.uploaded_by ? Number(f.uploaded_by) : null,
      uploader_name: f.uploader_name ? String(f.uploader_name) : null,
      created_at: String(f.created_at),
    })),
    links: linksRes.rows.map((l) => ({
      id: Number(l.id),
      task_id: Number(l.task_id),
      user_id: Number(l.user_id),
      user_name: l.user_name ? String(l.user_name) : null,
      title: String(l.title),
      url: String(l.url),
      created_at: String(l.created_at),
    })),
    comments: commentsRes.rows.map((c) => ({
      id: Number(c.id),
      task_id: Number(c.task_id),
      user_id: Number(c.user_id),
      user_name: String(c.user_name),
      user_role: String(c.user_role),
      comment: String(c.comment),
      created_at: String(c.created_at),
    })),
  });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const taskId = Number(id);
  if (!taskId) {
    return NextResponse.json({ error: "Invalid task ID" }, { status: 400 });
  }

  const db = await ensureDbInitialized();
  const existingRes = await db.execute({
    sql: "SELECT * FROM tasks WHERE id = ? LIMIT 1",
    args: [taskId],
  });
  const existing = existingRes.rows[0];
  if (!existing) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }
  if (
    session.role !== "SuperAdmin" &&
    isTaskManagerRole(session.role) &&
    session.organization_id &&
    Number(existing.organization_id) !== session.organization_id
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (session.role === "Performance Marketer" || session.role === "Social Media Manager") {
    const projectAccess = await db.execute({
      sql: "SELECT 1 FROM client_project_access WHERE user_id = ? AND project_id = ? LIMIT 1",
      args: [session.id, Number(existing.project_id)],
    });
    if (!projectAccess.rows.length) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (session.role === "Client") {
    return NextResponse.json({ error: "Clients cannot change task status." }, { status: 403 });
  }

  const body = await req.json();

  // Normal User (Employee) can only update status on their own assigned task
  if (!isTaskManagerRole(session.role)) {
    if (Number(existing.assigned_to) !== session.id) {
      return NextResponse.json(
        { error: "You can only update your own tasks." },
        { status: 403 }
      );
    }

    const allowedStatuses = ["Pending", "In Progress", "Completed", "Paused"];
    const nextStatus = String(body.status || "");
    if (!allowedStatuses.includes(nextStatus)) {
      return NextResponse.json(
        { error: "Employees can only set Pending, In Progress, Completed, or Paused." },
        { status: 400 }
      );
    }

    await db.execute({
      sql: `UPDATE tasks
            SET status = ?,
                completed_at = CASE
                  WHEN ? = 'Completed' THEN COALESCE(completed_at, datetime('now'))
                  ELSE NULL
                END
            WHERE id = ?`,
      args: [nextStatus, nextStatus, taskId],
    });

    // Notify Admins when an employee updates status
    const adminsRes = await db.execute(
      "SELECT id FROM users WHERE role IN ('Admin', 'SuperAdmin', 'Performance Marketer', 'Social Media Manager') AND status = 'Active'"
    );
    const msg =
      nextStatus === "Completed"
        ? `${session.name} marked "${String(existing.title)}" as Completed and awaiting approval.`
        : `${session.name} updated "${String(existing.title)}" status to ${nextStatus}.`;

    for (const admin of adminsRes.rows) {
      await db.execute({
        sql: `INSERT INTO notifications (user_id, message, type, task_id, read_status, is_read)
              VALUES (?, ?, 'status_update', ?, 'Unread', 0)`,
        args: [Number(admin.id), msg, taskId],
      });
    }

    return NextResponse.json({ success: true, status: nextStatus });
  }

  // Admin: Approve or Reject shortcut
  if (body.action === "approve" || body.action === "reject") {
    const newStatus = body.action === "approve" ? "Approved" : "Rejected";
    await db.execute({
      sql: `UPDATE tasks
            SET status = ?, approved_by = ?, approved_at = datetime('now'),
                completed_at = CASE
                  WHEN ? = 'Approved' THEN completed_at
                  ELSE NULL
                END
            WHERE id = ?`,
      args: [newStatus, session.id, newStatus, taskId],
    });

    if (existing.assigned_to) {
      await db.execute({
        sql: `INSERT INTO notifications (user_id, message, type, task_id, read_status, is_read)
              VALUES (?, ?, ?, ?, 'Unread', 0)`,
        args: [
          Number(existing.assigned_to),
          `Your task "${String(existing.title)}" has been ${newStatus} by ${session.name}.`,
          body.action === "approve" ? "task_approved" : "task_rejected",
          taskId,
        ],
      });
    }

    return NextResponse.json({ success: true, status: newStatus });
  }

  // Admin: Full Edit
  const title =
    body.title !== undefined ? String(body.title).trim() : String(existing.title);
  const description =
    body.description !== undefined
      ? String(body.description).trim()
      : existing.description
        ? String(existing.description)
        : null;
  const projectId =
    body.project_id !== undefined
      ? body.project_id
        ? Number(body.project_id)
        : null
      : existing.project_id
        ? Number(existing.project_id)
        : null;
  const assignedTo =
    body.assigned_to !== undefined
      ? body.assigned_to
        ? Number(body.assigned_to)
        : null
      : existing.assigned_to
        ? Number(existing.assigned_to)
        : null;
  const assignmentChanged =
    assignedTo !==
    (existing.assigned_to ? Number(existing.assigned_to) : null);
  const priority = body.priority
    ? String(body.priority)
    : String(existing.priority);
  const status = body.status ? String(body.status) : String(existing.status);
  const deadline =
    body.deadline !== undefined
      ? body.deadline
        ? String(body.deadline)
        : null
      : existing.deadline
        ? String(existing.deadline)
        : null;

  if (session.role === "Performance Marketer" || session.role === "Social Media Manager") {
    if (!projectId) {
      return NextResponse.json({ error: "Choose one of your assigned projects for this task." }, { status: 400 });
    }
    const projectAccess = await db.execute({
      sql: "SELECT 1 FROM client_project_access WHERE user_id = ? AND project_id = ? LIMIT 1",
      args: [session.id, projectId],
    });
    if (!projectAccess.rows.length) return NextResponse.json({ error: "You can only manage tasks in your assigned projects." }, { status: 403 });
  }

  if (!title) {
    return NextResponse.json(
      { error: "Task title cannot be empty." },
      { status: 400 }
    );
  }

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
      session.role !== "SuperAdmin" && isTaskManagerRole(session.role) &&
      session.organization_id &&
      Number(targetUser.organization_id) !== session.organization_id
    ) {
      return NextResponse.json(
        { error: "You can only assign tasks to users in your organization." },
        { status: 403 }
      );
    }
  }

  await db.execute({
    sql: `UPDATE tasks
          SET title = ?, description = ?, project_id = ?, assigned_to = ?,
              assigned_by = CASE WHEN ? = 1 THEN ? ELSE assigned_by END,
              priority = ?, status = ?, deadline = ?,
              completed_at = CASE
                WHEN ? = 'Completed' THEN COALESCE(completed_at, datetime('now'))
                WHEN ? = 'Approved' THEN completed_at
                ELSE NULL
              END
          WHERE id = ?`,
    args: [
      title,
      description,
      projectId,
      assignedTo,
      assignmentChanged ? 1 : 0,
      session.id,
      priority,
      status,
      deadline,
      status,
      status,
      taskId,
    ],
  });

  if (assignedTo && assignedTo !== Number(existing.assigned_to)) {
    await db.execute({
      sql: `INSERT INTO notifications (user_id, message, type, task_id, read_status, is_read)
            VALUES (?, ?, 'task_assigned', ?, 'Unread', 0)`,
      args: [
        assignedTo,
        `Task "${title}" has been assigned to you by ${session.name}.`,
        taskId,
      ],
    });
  }

  return NextResponse.json({ success: true });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const isSocialMediaManager = session.role === "Social Media Manager";
  if (session.role !== "Admin" && session.role !== "SuperAdmin" && !isSocialMediaManager) {
    return NextResponse.json(
      { error: "You do not have permission to delete tasks." },
      { status: 403 }
    );
  }

  const { id } = await params;
  const taskId = Number(id);
  if (!taskId) {
    return NextResponse.json({ error: "Invalid task ID" }, { status: 400 });
  }

  const db = await ensureDbInitialized();
  const taskRes = await db.execute({
    sql: "SELECT id, project_id, organization_id FROM tasks WHERE id = ? LIMIT 1",
    args: [taskId],
  });
  const task = taskRes.rows[0];
  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }
  if (isSocialMediaManager && !(await clientCanAccessTask(db, session, taskId))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (
    session.role !== "SuperAdmin" &&
    session.organization_id &&
    Number(task.organization_id) !== session.organization_id
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  await db.execute({ sql: "DELETE FROM tasks WHERE id = ?", args: [taskId] });
  return NextResponse.json({ success: true });
}
