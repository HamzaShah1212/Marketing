import type { DbClient } from "@/lib/db";
import type { SessionUser } from "@/lib/auth";

export async function clientCanAccessTask(
  db: DbClient,
  user: SessionUser,
  taskId: number
): Promise<boolean> {
  if (
    user.role !== "Client" &&
    user.role !== "Performance Marketer" &&
    user.role !== "Social Media Manager"
  ) return true;
  const result = await db.execute({
    sql: `SELECT 1 FROM tasks t
          JOIN client_project_access cpa ON cpa.project_id = t.project_id
          WHERE t.id = ? AND cpa.user_id = ? LIMIT 1`,
    args: [taskId, user.id],
  });
  return result.rows.length > 0;
}

export async function clientCanAccessProject(
  db: DbClient,
  user: SessionUser,
  projectId: number
): Promise<boolean> {
  if (
    user.role !== "Client" &&
    user.role !== "Performance Marketer" &&
    user.role !== "Social Media Manager"
  ) return true;
  const result = await db.execute({
    sql: "SELECT 1 FROM client_project_access WHERE user_id = ? AND project_id = ? LIMIT 1",
    args: [user.id, projectId],
  });
  return result.rows.length > 0;
}
