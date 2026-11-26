import { createClient, type Client } from "@libsql/client";
import bcrypt from "bcryptjs";

const globalForDb = globalThis as unknown as {
  tursoClient?: Client;
  dbInitialized?: Promise<void>;
};

export function getDb(): Client {
  if (!globalForDb.tursoClient) {
    const url = process.env.TURSO_DATABASE_URL || "file:./local.db";
    const authToken = process.env.TURSO_AUTH_TOKEN || undefined;

    globalForDb.tursoClient = createClient({
      url,
      authToken,
    });
  }
  return globalForDb.tursoClient;
}

export async function ensureDbInitialized(): Promise<Client> {
  const db = getDb();
  if (!globalForDb.dbInitialized) {
    globalForDb.dbInitialized = initSchemaAndSeed(db).catch((err) => {
      globalForDb.dbInitialized = undefined;
      throw err;
    });
  }
  await globalForDb.dbInitialized;
  return db;
}

async function initSchemaAndSeed(db: Client): Promise<void> {
  await db.executeMultiple(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS organizations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      logo_url TEXT,
      status TEXT NOT NULL CHECK(status IN ('Active', 'Inactive')) DEFAULT 'Active',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('SuperAdmin', 'Admin', 'Employee')) DEFAULT 'Employee',
      status TEXT NOT NULL CHECK(status IN ('Active', 'Inactive')) DEFAULT 'Active',
      department TEXT DEFAULT 'Operations',
      organization_id INTEGER,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      start_date TEXT,
      end_date TEXT,
      organization_id INTEGER,
      created_by INTEGER,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      organization_id INTEGER,
      project_id INTEGER,
      assigned_to INTEGER,
      title TEXT NOT NULL,
      description TEXT,
      priority TEXT NOT NULL CHECK(priority IN ('Critical', 'High', 'Medium', 'Low')) DEFAULT 'Medium',
      status TEXT NOT NULL CHECK(status IN ('Pending', 'In Progress', 'Completed', 'Paused', 'Approved', 'Rejected')) DEFAULT 'Pending',
      deadline TEXT,
      created_by INTEGER,
      assigned_by INTEGER,
      approved_by INTEGER,
      approved_at TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
      FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (assigned_by) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS task_files (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      task_id INTEGER NOT NULL,
      file_name TEXT NOT NULL,
      file_path TEXT NOT NULL,
      file_size INTEGER DEFAULT 0,
      mime_type TEXT DEFAULT 'application/octet-stream',
      uploaded_by INTEGER,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
      FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS task_shared_links (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      task_id INTEGER NOT NULL,
      user_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      url TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      message TEXT NOT NULL,
      type TEXT DEFAULT 'info',
      task_id INTEGER,
      read_status TEXT NOT NULL CHECK(read_status IN ('Unread', 'Read')) DEFAULT 'Unread',
      is_read INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS task_comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      task_id INTEGER NOT NULL,
      user_id INTEGER NOT NULL,
      comment TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS chat_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sender_id INTEGER NOT NULL,
      receiver_id INTEGER NOT NULL,
      message TEXT NOT NULL,
      attachment_name TEXT,
      attachment_path TEXT,
      attachment_mime TEXT,
      attachment_size INTEGER DEFAULT 0,
      is_read INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS attendance_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      organization_id INTEGER,
      date TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Present',
      check_in TEXT,
      check_out TEXT,
      extra_time INTEGER DEFAULT 0,
      notes TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      UNIQUE(user_id, date),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS project_meta (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL UNIQUE,
      main_drive_link TEXT,
      figma_link TEXT,
      docs_link TEXT,
      repo_link TEXT,
      scope_summary TEXT,
      tech_stack TEXT,
      primary_color TEXT DEFAULT '#0263b7',
      secondary_color TEXT DEFAULT '#0ea5e9',
      accent_color TEXT DEFAULT '#10b981',
      updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS project_resources (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      url TEXT,
      category TEXT NOT NULL DEFAULT 'Drive',
      description TEXT,
      file_name TEXT,
      file_path TEXT,
      file_size INTEGER DEFAULT 0,
      created_by INTEGER,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
    );
  `);

  // Ensure default organizations exist
  const orgCountRes = await db.execute("SELECT COUNT(*) as cnt FROM organizations");
  if (Number(orgCountRes.rows[0]?.cnt ?? 0) === 0) {
    await db.execute(`
      INSERT INTO organizations (id, name, slug, status) VALUES
      (1, 'CrawlBytes', 'crawlbytes', 'Active'),
      (2, 'SafeCity', 'safecity', 'Active')
    `);
  }

  // Migrate existing tables if upgrading from single-org schema
  const orgCols = await db.execute("PRAGMA table_info(organizations)");
  if (!orgCols.rows.some((r) => r.name === "logo_url")) {
    await db.execute("ALTER TABLE organizations ADD COLUMN logo_url TEXT");
  }

  const userCols = await db.execute("PRAGMA table_info(users)");
  const hasOrgInUsers = userCols.rows.some((r) => r.name === "organization_id");
  if (!hasOrgInUsers) {
    await db.executeMultiple(`
      PRAGMA foreign_keys = OFF;
      CREATE TABLE users_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('SuperAdmin', 'Admin', 'Employee')) DEFAULT 'Employee',
        status TEXT NOT NULL CHECK(status IN ('Active', 'Inactive')) DEFAULT 'Active',
        department TEXT DEFAULT 'Operations',
        organization_id INTEGER,
        created_at TEXT DEFAULT (datetime('now')),
        FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE SET NULL
      );
      INSERT INTO users_new (id, name, email, password, role, status, department, organization_id, created_at)
      SELECT id, name, email, password, role, status, department, 1, created_at FROM users;
      DROP TABLE users;
      ALTER TABLE users_new RENAME TO users;
      PRAGMA foreign_keys = ON;
    `);
  }

  const projCols = await db.execute("PRAGMA table_info(projects)");
  if (!projCols.rows.some((r) => r.name === "organization_id")) {
    await db.execute("ALTER TABLE projects ADD COLUMN organization_id INTEGER");
    await db.execute("UPDATE projects SET organization_id = 1 WHERE organization_id IS NULL");
  }

  const taskCols = await db.execute("PRAGMA table_info(tasks)");
  if (!taskCols.rows.some((r) => r.name === "organization_id")) {
    await db.execute("ALTER TABLE tasks ADD COLUMN organization_id INTEGER");
    await db.execute("UPDATE tasks SET organization_id = 1 WHERE organization_id IS NULL");
  }

  const chatCols = await db.execute("PRAGMA table_info(chat_messages)");
  if (!chatCols.rows.some((r) => r.name === "attachment_name")) {
    await db.execute("ALTER TABLE chat_messages ADD COLUMN attachment_name TEXT");
    await db.execute("ALTER TABLE chat_messages ADD COLUMN attachment_path TEXT");
    await db.execute("ALTER TABLE chat_messages ADD COLUMN attachment_mime TEXT");
    await db.execute("ALTER TABLE chat_messages ADD COLUMN attachment_size INTEGER DEFAULT 0");
  }

  // Ensure SuperAdmin exists
  const superAdminRes = await db.execute(
    "SELECT id FROM users WHERE role = 'SuperAdmin' LIMIT 1"
  );
  if (superAdminRes.rows.length === 0) {
    const superHash = await bcrypt.hash("super123", 10);
    await db.execute({
      sql: `INSERT INTO users (name, email, password, role, status, department, organization_id)
            VALUES ('Super Admin', 'superadmin@taskflow.com', ?, 'SuperAdmin', 'Active', 'Platform', NULL)`,
      args: [superHash],
    });
  }

  const countRes = await db.execute(
    "SELECT COUNT(*) as cnt FROM users WHERE role != 'SuperAdmin'"
  );
  if (Number(countRes.rows[0]?.cnt ?? 0) > 0) return;

  const adminHash = await bcrypt.hash("admin123", 10);
  const userHash = await bcrypt.hash("user123", 10);

  await db.execute({
    sql: `INSERT INTO users (name, email, password, role, status, department, organization_id) VALUES
      ('CrawlBytes Admin', 'admin@safecity.com', ?, 'Admin', 'Active', 'Management', 1),
      ('Saif Shah', 'saif@safecity.com', ?, 'Employee', 'Active', 'Creative & Design', 1),
      ('Mohsin Ali', 'mohsin@safecity.com', ?, 'Employee', 'Active', 'Video & Media', 1),
      ('Ilyas Khan', 'ilyas@safecity.com', ?, 'Employee', 'Active', 'Digital Marketing', 1),
      ('SafeCity Admin', 'admin@safecity-org.com', ?, 'Admin', 'Active', 'Operations', 2)`,
    args: [adminHash, userHash, userHash, userHash, adminHash],
  });

  await db.execute({
    sql: `INSERT INTO projects (name, description, start_date, end_date, organization_id, created_by) VALUES
      ('Azure Clinic Campaign', 'Social media creatives, reels, and ad campaigns for Azure Clinic', '2026-11-01', '2027-06-30', 1, 2),
      ('Regal Dental Clinic', 'Dental implants and zirconium crown video & static post campaigns', '2026-11-01', '2027-12-31', 1, 2),
      ('SafeCity Patrol Ops', 'Field operations and daily reporting for SafeCity', '2026-11-01', '2027-12-31', 2, 6)`,
    args: [],
  });
}
