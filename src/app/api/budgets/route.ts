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
                 b.id AS budget_id, b.budget_amount, b.spent_amount, b.currency,
                 b.notes, b.updated_at, u.name AS updated_by_name
          FROM projects p
          LEFT JOIN project_budgets b ON b.project_id = p.id
          LEFT JOIN users u ON u.id = b.updated_by
          ${isSuper ? "" : isProjectScoped
            ? "WHERE p.id IN (SELECT project_id FROM client_project_access WHERE user_id = ?)"
            : "WHERE p.organization_id = ?"}
          ORDER BY LOWER(p.name) ASC, p.id ASC`,
    args: isSuper ? [] : [isProjectScoped ? session.id : session.organization_id || 1],
  });

  return NextResponse.json({ budgets: result.rows.map((row) => ({
    project_id: Number(row.project_id),
    project_name: String(row.project_name),
    budget_id: row.budget_id ? Number(row.budget_id) : null,
    budget_amount: row.budget_amount === null || row.budget_amount === undefined ? null : Number(row.budget_amount),
    spent_amount: row.spent_amount === null || row.spent_amount === undefined ? null : Number(row.spent_amount),
    currency: row.currency ? String(row.currency) : "PKR",
    notes: row.notes ? String(row.notes) : null,
    updated_at: row.updated_at ? String(row.updated_at) : null,
    updated_by_name: row.updated_by_name ? String(row.updated_by_name) : null,
  })) });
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
    const budgetAmount = Number(body.budget_amount);
    const spentAmount = Number(body.spent_amount);
    const currency = String(body.currency || "PKR").toUpperCase();
    const notes = String(body.notes || "").trim();

    if (!Number.isInteger(projectId) || projectId < 1) {
      return NextResponse.json({ error: "Select a project." }, { status: 400 });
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
      sql: "SELECT id FROM project_budgets WHERE project_id = ? LIMIT 1",
      args: [projectId],
    });
    if (existing.rows[0]) {
      await db.execute({
        sql: `UPDATE project_budgets
              SET budget_amount = ?, spent_amount = ?, currency = ?, notes = ?, updated_by = ?, updated_at = CURRENT_TIMESTAMP
              WHERE project_id = ?`,
        args: [budgetAmount, spentAmount, currency, notes || null, session.id, projectId],
      });
    } else {
      await db.execute({
        sql: `INSERT INTO project_budgets (project_id, budget_amount, spent_amount, currency, notes, updated_by)
              VALUES (?, ?, ?, ?, ?, ?)`,
        args: [projectId, budgetAmount, spentAmount, currency, notes || null, session.id],
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Save project budget error:", error);
    return NextResponse.json({ error: "Could not save project budget." }, { status: 500 });
  }
}
