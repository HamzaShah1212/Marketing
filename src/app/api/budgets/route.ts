import { NextRequest, NextResponse } from "next/server";
import { ensureDbInitialized } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

const currencies = new Set(["PKR", "USD", "AED", "GBP", "EUR", "SAR"]);

function canManageBudgets(role: string) {
  return role === "Admin" || role === "SuperAdmin" || role === "Performance Marketer";
}

export async function GET() {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!canManageBudgets(session.role) && session.role !== "Client") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const db = await ensureDbInitialized();
  const isSuper = session.role === "SuperAdmin";
  const isProjectScoped = session.role === "Client" || session.role === "Performance Marketer";
  const result = await db.execute({
    sql: `SELECT p.id AS project_id, p.name AS project_name,
                 COALESCE(b.id, legacy.id) AS budget_id,
                 COALESCE(b.service_name, 'General') AS service_name,
                 COALESCE(b.budget_amount, legacy.budget_amount) AS budget_amount,
                 COALESCE(b.spent_amount, legacy.spent_amount) AS spent_amount,
                 COALESCE(b.currency, legacy.currency, 'PKR') AS currency,
                 COALESCE(b.notes, legacy.notes) AS notes,
                 COALESCE(b.updated_at, legacy.updated_at) AS updated_at,
                 COALESCE(service_user.name, legacy_user.name) AS updated_by_name
          FROM projects p
          LEFT JOIN project_service_budgets b ON b.project_id = p.id
          LEFT JOIN project_budgets legacy ON legacy.project_id = p.id AND b.id IS NULL
          LEFT JOIN users service_user ON service_user.id = b.updated_by
          LEFT JOIN users legacy_user ON legacy_user.id = legacy.updated_by
          ${isSuper ? "" : isProjectScoped
            ? "WHERE p.id IN (SELECT project_id FROM client_project_access WHERE user_id = ?)"
            : "WHERE p.organization_id = ?"}
          ORDER BY LOWER(p.name) ASC, p.id ASC`,
    args: isSuper ? [] : [isProjectScoped ? session.id : session.organization_id || 1],
  });

  const budgets = result.rows.map((row) => ({
    project_id: Number(row.project_id),
    project_name: String(row.project_name),
    service_name: String(row.service_name || "General"),
    budget_id: row.budget_id ? Number(row.budget_id) : null,
    budget_amount: row.budget_amount === null || row.budget_amount === undefined ? null : Number(row.budget_amount),
    spent_amount: row.spent_amount === null || row.spent_amount === undefined ? null : Number(row.spent_amount),
    currency: row.currency ? String(row.currency) : "PKR",
    notes: row.notes ? String(row.notes) : null,
    updated_at: row.updated_at ? String(row.updated_at) : null,
    updated_by_name: row.updated_by_name ? String(row.updated_by_name) : null,
  }));

  // Keep older single-budget entries visible as a separate General service when
  // a project already has newer service-specific budget rows.
  const legacyResult = await db.execute({
    sql: `SELECT p.id AS project_id, p.name AS project_name, legacy.id AS budget_id,
                 legacy.budget_amount, legacy.spent_amount, legacy.currency, legacy.notes,
                 legacy.updated_at, u.name AS updated_by_name
          FROM projects p
          JOIN project_budgets legacy ON legacy.project_id = p.id
          LEFT JOIN users u ON u.id = legacy.updated_by
          WHERE NOT EXISTS (
            SELECT 1 FROM project_service_budgets b
            WHERE b.project_id = p.id AND LOWER(b.service_name) = 'general'
          )
          ${isSuper ? "" : isProjectScoped
            ? "AND p.id IN (SELECT project_id FROM client_project_access WHERE user_id = ?)"
            : "AND p.organization_id = ?"}`,
    args: isSuper ? [] : [isProjectScoped ? session.id : session.organization_id || 1],
  });
  for (const row of legacyResult.rows) {
    if (budgets.some((budget) => budget.project_id === Number(row.project_id) && budget.service_name.toLowerCase() === "general")) continue;
    budgets.push({
      project_id: Number(row.project_id),
      project_name: String(row.project_name),
      service_name: "General",
      budget_id: Number(row.budget_id),
      budget_amount: Number(row.budget_amount),
      spent_amount: Number(row.spent_amount),
      currency: String(row.currency || "PKR"),
      notes: row.notes ? String(row.notes) : null,
      updated_at: row.updated_at ? String(row.updated_at) : null,
      updated_by_name: row.updated_by_name ? String(row.updated_by_name) : null,
    });
  }

  return NextResponse.json({ budgets });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!canManageBudgets(session.role)) {
    return NextResponse.json({ error: "Only Admins and Performance Marketers can update budgets." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const projectId = Number(body.project_id);
    const serviceName = String(body.service_name || "").trim();
    const budgetAmount = Number(body.budget_amount);
    const spentAmount = Number(body.spent_amount);
    const currency = String(body.currency || "PKR").toUpperCase();
    const notes = String(body.notes || "").trim();

    if (!Number.isInteger(projectId) || projectId < 1) {
      return NextResponse.json({ error: "Select a project." }, { status: 400 });
    }
    if (!serviceName || serviceName.length > 120) {
      return NextResponse.json({ error: "Enter a service name (up to 120 characters)." }, { status: 400 });
    }
    if (!Number.isFinite(budgetAmount) || budgetAmount < 0 || !Number.isFinite(spentAmount) || spentAmount < 0) {
      return NextResponse.json({ error: "Budget and spent amounts must be zero or greater." }, { status: 400 });
    }
    if (!currencies.has(currency)) {
      return NextResponse.json({ error: "Select a supported currency." }, { status: 400 });
    }

    const db = await ensureDbInitialized();
    const projectResult = await db.execute({
      sql: "SELECT id, organization_id FROM projects WHERE id = ? LIMIT 1",
      args: [projectId],
    });
    const project = projectResult.rows[0];
    if (!project) return NextResponse.json({ error: "Project not found." }, { status: 404 });

    if (session.role === "Performance Marketer") {
      const access = await db.execute({
        sql: "SELECT 1 FROM client_project_access WHERE user_id = ? AND project_id = ? LIMIT 1",
        args: [session.id, projectId],
      });
      if (!access.rows.length) return NextResponse.json({ error: "You can only manage budgets for your assigned projects." }, { status: 403 });
    } else if (
      session.role !== "SuperAdmin" &&
      Number(project.organization_id) !== session.organization_id
    ) {
      return NextResponse.json({ error: "You can only manage budgets in your organization." }, { status: 403 });
    }

    const existing = await db.execute({
      sql: "SELECT id FROM project_service_budgets WHERE project_id = ? AND service_name = ? LIMIT 1",
      args: [projectId, serviceName],
    });
    if (existing.rows[0]) {
      await db.execute({
        sql: `UPDATE project_service_budgets
              SET budget_amount = ?, spent_amount = ?, currency = ?, notes = ?, updated_by = ?, updated_at = CURRENT_TIMESTAMP
              WHERE project_id = ? AND service_name = ?`,
        args: [budgetAmount, spentAmount, currency, notes || null, session.id, projectId, serviceName],
      });
    } else {
      await db.execute({
        sql: `INSERT INTO project_service_budgets (project_id, service_name, budget_amount, spent_amount, currency, notes, updated_by)
              VALUES (?, ?, ?, ?, ?, ?, ?)`,
        args: [projectId, serviceName, budgetAmount, spentAmount, currency, notes || null, session.id],
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Save project budget error:", error);
    return NextResponse.json({ error: "Could not save project budget." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!canManageBudgets(session.role)) {
    return NextResponse.json({ error: "Only Admins and Performance Marketers can delete budgets." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const projectId = Number(body.project_id);
    const serviceName = String(body.service_name || "").trim();
    if (!Number.isInteger(projectId) || projectId < 1 || !serviceName) {
      return NextResponse.json({ error: "A project and service are required." }, { status: 400 });
    }

    const db = await ensureDbInitialized();
    const projectResult = await db.execute({
      sql: "SELECT id, organization_id FROM projects WHERE id = ? LIMIT 1",
      args: [projectId],
    });
    const project = projectResult.rows[0];
    if (!project) return NextResponse.json({ error: "Project not found." }, { status: 404 });

    if (session.role === "Performance Marketer") {
      const access = await db.execute({
        sql: "SELECT 1 FROM client_project_access WHERE user_id = ? AND project_id = ? LIMIT 1",
        args: [session.id, projectId],
      });
      if (!access.rows.length) return NextResponse.json({ error: "You can only manage budgets for your assigned projects." }, { status: 403 });
    } else if (session.role !== "SuperAdmin" && Number(project.organization_id) !== session.organization_id) {
      return NextResponse.json({ error: "You can only manage budgets in your organization." }, { status: 403 });
    }

    const service = await db.execute({
      sql: "SELECT id FROM project_service_budgets WHERE project_id = ? AND LOWER(service_name) = LOWER(?) LIMIT 1",
      args: [projectId, serviceName],
    });
    if (service.rows[0]) {
      await db.execute({ sql: "DELETE FROM project_service_budgets WHERE id = ?", args: [service.rows[0].id] });
      if (serviceName.toLowerCase() === "general") {
        await db.execute({ sql: "DELETE FROM project_budgets WHERE project_id = ?", args: [projectId] });
      }
    } else if (serviceName.toLowerCase() === "general") {
      await db.execute({ sql: "DELETE FROM project_budgets WHERE project_id = ?", args: [projectId] });
    } else {
      return NextResponse.json({ error: "Service budget not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete project budget error:", error);
    return NextResponse.json({ error: "Could not delete service budget." }, { status: 500 });
  }
}
