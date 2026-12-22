import { createClient, type Client, type InArgs } from "@libsql/client";
import mysql, { type Pool, type ResultSetHeader, type RowDataPacket } from "mysql2/promise";
import bcrypt from "bcryptjs";

export interface DbQueryResult {
  rows: Record<string, unknown>[];
  lastInsertRowid: number | bigint | undefined;
}

export interface DbClient {
  execute(
    input: string | { sql: string; args?: unknown[] }
  ): Promise<DbQueryResult>;
}

const globalForDb = globalThis as unknown as {
  tursoClient?: Client;
  mysqlPool?: Pool;
  dbClient?: DbClient;
  dbInitialized?: Promise<void>;
};

function isMySqlConfigured(): boolean {
  return Boolean(process.env.MYSQL_HOST && process.env.MYSQL_DATABASE);
}

function createMySqlWrapper(pool: Pool): DbClient {
  return {
    async execute(input) {
      const rawSql = typeof input === "string" ? input : input.sql;
      const args = typeof input === "string" ? [] : input.args || [];
      const sql = rawSql.replace(/datetime\('now'\)/gi, "NOW()");

      const [result] = await pool.query(sql, args);
      if (Array.isArray(result)) {
        return {
          rows: result as RowDataPacket[],
          lastInsertRowid: undefined,
        };
      }
      const header = result as ResultSetHeader;
      return {
        rows: [],
        lastInsertRowid: header.insertId,
      };
    },
  };
}

function createTursoWrapper(client: Client): DbClient {
  return {
    async execute(input) {
      const res =
        typeof input === "string"
          ? await client.execute(input)
          : await client.execute({
              sql: input.sql,
              args: (input.args || []) as InArgs,
            });
      return {
        rows: res.rows as unknown as Record<string, unknown>[],
        lastInsertRowid: res.lastInsertRowid,
      };
    },
  };
}

export function getDb(): DbClient {
  if (globalForDb.dbClient) return globalForDb.dbClient;

  if (isMySqlConfigured()) {
    if (!globalForDb.mysqlPool) {
      globalForDb.mysqlPool = mysql.createPool({
        host: process.env.MYSQL_HOST,
        port: Number(process.env.MYSQL_PORT || 3306),
        user: process.env.MYSQL_USER,
        password: process.env.MYSQL_PASSWORD,
        database: process.env.MYSQL_DATABASE,
        waitForConnections: true,
        connectionLimit: 25,
        dateStrings: true,
      });
    }
    globalForDb.dbClient = createMySqlWrapper(globalForDb.mysqlPool);
    return globalForDb.dbClient;
  }

  if (!globalForDb.tursoClient) {
    const url = process.env.TURSO_DATABASE_URL || "file:./local.db";
    const authToken = process.env.TURSO_AUTH_TOKEN || undefined;
    globalForDb.tursoClient = createClient({ url, authToken });
  }
  globalForDb.dbClient = createTursoWrapper(globalForDb.tursoClient);
  return globalForDb.dbClient;
}

export async function ensureDbInitialized(): Promise<DbClient> {
  const db = getDb();
  if (!globalForDb.dbInitialized) {
    const initFn = isMySqlConfigured()
      ? initMySqlSchemaAndSeed(db)
      : initTursoSchemaAndSeed(globalForDb.tursoClient!, db);

    globalForDb.dbInitialized = initFn.catch((err) => {
      globalForDb.dbInitialized = undefined;
      throw err;
    });
  }
  await globalForDb.dbInitialized;
  return db;
}

async function initMySqlSchemaAndSeed(db: DbClient): Promise<void> {
  const statements = [
    `CREATE TABLE IF NOT EXISTS organizations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(200) NOT NULL,
      slug VARCHAR(200) NOT NULL UNIQUE,
      logo_url LONGTEXT,
      status ENUM('Active', 'Inactive') NOT NULL DEFAULT 'Active',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      email VARCHAR(200) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      role ENUM('SuperAdmin', 'Admin', 'Performance Marketer', 'Social Media Manager', 'Employee', 'Client') NOT NULL DEFAULT 'Employee',
      status ENUM('Active', 'Inactive') NOT NULL DEFAULT 'Active',
      department VARCHAR(150) DEFAULT 'Operations',
      organization_id INT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS projects (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(200) NOT NULL,
      description TEXT,
      scope_summary TEXT,
      scope_details LONGTEXT,
      instagram_url TEXT,
      facebook_url TEXT,
      youtube_url TEXT,
      tiktok_url TEXT,
      start_date VARCHAR(30),
      end_date VARCHAR(30),
      status VARCHAR(30) DEFAULT 'Active',
      organization_id INT NULL,
      created_by INT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS project_budgets (
      id BIGINT AUTO_INCREMENT PRIMARY KEY,
      project_id INT NOT NULL UNIQUE,
      budget_amount DECIMAL(14, 2) NOT NULL DEFAULT 0,
      spent_amount DECIMAL(14, 2) NOT NULL DEFAULT 0,
      currency VARCHAR(3) NOT NULL DEFAULT 'PKR',
      notes TEXT,
      updated_by INT NULL,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
      FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS project_service_budgets (
      id BIGINT AUTO_INCREMENT PRIMARY KEY,
      project_id INT NOT NULL,
      service_name VARCHAR(120) NOT NULL,
      budget_amount DECIMAL(14, 2) NOT NULL DEFAULT 0,
      spent_amount DECIMAL(14, 2) NOT NULL DEFAULT 0,
      currency VARCHAR(3) NOT NULL DEFAULT 'PKR',
      notes TEXT,
      updated_by INT NULL,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      UNIQUE KEY uq_project_service_budget (project_id, service_name),
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
      FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS client_project_access (
      user_id INT NOT NULL,
      project_id INT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (user_id, project_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS client_login_history (
      id BIGINT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      logged_in_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      INDEX idx_client_login_history_user_time (user_id, logged_in_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS personal_todos (
      id BIGINT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      title VARCHAR(500) NOT NULL,
      due_date DATE NULL,
      completed_at DATETIME NULL,
      category VARCHAR(50) DEFAULT 'General',
      status VARCHAR(30) DEFAULT 'Pending',
      notes TEXT NULL,
      mentioned_user_id INT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      INDEX idx_personal_todos_user_date (user_id, due_date, completed_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS client_reports (
      id INT AUTO_INCREMENT PRIMARY KEY,
      organization_id INT NOT NULL,
      project_id INT NOT NULL,
      title VARCHAR(255) NOT NULL,
      report_type VARCHAR(20) NOT NULL DEFAULT 'Monthly',
      report_template VARCHAR(30) NOT NULL DEFAULT 'modern',
      period_label VARCHAR(100) NOT NULL,
      metrics TEXT NOT NULL,
      summary TEXT,
      work_items TEXT NOT NULL,
      next_plan TEXT,
      links TEXT NOT NULL,
      image_paths TEXT NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'Draft',
      share_token VARCHAR(64) NOT NULL UNIQUE,
      created_by INT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      published_at DATETIME NULL,
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS tasks (
      id INT AUTO_INCREMENT PRIMARY KEY,
      organization_id INT NULL,
      project_id INT NULL,
      assigned_to INT NULL,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      priority ENUM('Critical', 'High', 'Medium', 'Low') NOT NULL DEFAULT 'Medium',
      status ENUM('Pending', 'In Progress', 'Completed', 'Paused', 'Approved', 'Rejected') NOT NULL DEFAULT 'Pending',
      deadline VARCHAR(30),
      created_by INT NULL,
      assigned_by INT NULL,
      approved_by INT NULL,
      approved_at VARCHAR(40),
      completed_at VARCHAR(40),
      source VARCHAR(30) DEFAULT 'task',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
      FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (assigned_by) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS client_task_requests (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      project_id INT NOT NULL,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      status ENUM('Pending', 'Approved', 'Rejected') NOT NULL DEFAULT 'Pending',
      review_note TEXT,
      reviewed_by INT NULL,
      task_id INT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
      FOREIGN KEY (reviewed_by) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS client_task_request_files (
      id INT AUTO_INCREMENT PRIMARY KEY,
      request_id INT NOT NULL,
      file_name VARCHAR(255) NOT NULL,
      file_path VARCHAR(500) NOT NULL,
      file_size INT DEFAULT 0,
      mime_type VARCHAR(150) DEFAULT 'application/octet-stream',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (request_id) REFERENCES client_task_requests(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS task_files (
      id INT AUTO_INCREMENT PRIMARY KEY,
      task_id INT NOT NULL,
      file_name VARCHAR(255) NOT NULL,
      file_path VARCHAR(500) NOT NULL,
      file_size INT DEFAULT 0,
      mime_type VARCHAR(150) DEFAULT 'application/octet-stream',
      uploaded_by INT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
      FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS task_shared_links (
      id INT AUTO_INCREMENT PRIMARY KEY,
      task_id INT NOT NULL,
      user_id INT NOT NULL,
      title VARCHAR(255) NOT NULL,
      url TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS notifications (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      message TEXT NOT NULL,
      type VARCHAR(50) DEFAULT 'info',
      task_id INT NULL,
      read_status ENUM('Unread', 'Read') NOT NULL DEFAULT 'Unread',
      is_read TINYINT(1) DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS task_comments (
      id INT AUTO_INCREMENT PRIMARY KEY,
      task_id INT NOT NULL,
      user_id INT NOT NULL,
      comment TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS chat_messages (
      id INT AUTO_INCREMENT PRIMARY KEY,
      sender_id INT NOT NULL,
      receiver_id INT NOT NULL,
      message TEXT NOT NULL,
      attachment_name VARCHAR(255),
      attachment_path VARCHAR(500),
      attachment_mime VARCHAR(150),
      attachment_size INT DEFAULT 0,
      is_read TINYINT(1) DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS client_chat_messages (
      id INT AUTO_INCREMENT PRIMARY KEY,
      organization_id INT NULL,
      client_id INT NOT NULL,
      sender_id INT NOT NULL,
      message TEXT NOT NULL,
      attachment_name VARCHAR(255),
      attachment_path VARCHAR(500),
      attachment_mime VARCHAR(150),
      attachment_size INT DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
      FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS client_chat_reads (
      user_id INT NOT NULL,
      client_id INT NOT NULL,
      last_read_id INT NOT NULL DEFAULT 0,
      PRIMARY KEY (user_id, client_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS attendance_logs (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      organization_id INT NULL,
      date VARCHAR(20) NOT NULL,
      status VARCHAR(50) NOT NULL DEFAULT 'Present',
      check_in VARCHAR(20),
      check_out VARCHAR(20),
      extra_time TINYINT(1) DEFAULT 0,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY uniq_user_date (user_id, date),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS project_meta (
      id INT AUTO_INCREMENT PRIMARY KEY,
      project_id INT NOT NULL UNIQUE,
      main_drive_link TEXT,
      figma_link TEXT,
      docs_link TEXT,
      repo_link TEXT,
      scope_summary TEXT,
      tech_stack TEXT,
      primary_color VARCHAR(30) DEFAULT '#0263b7',
      secondary_color VARCHAR(30) DEFAULT '#0ea5e9',
      accent_color VARCHAR(30) DEFAULT '#10b981',
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS project_resources (
      id INT AUTO_INCREMENT PRIMARY KEY,
      project_id INT NOT NULL,
      title VARCHAR(255) NOT NULL,
      url TEXT,
      category VARCHAR(50) NOT NULL DEFAULT 'Drive',
      description TEXT,
      file_name VARCHAR(255),
      file_path VARCHAR(500),
      file_size INT DEFAULT 0,
      created_by INT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS content_plans (
      id INT AUTO_INCREMENT PRIMARY KEY,
      organization_id INT NULL,
      project_id INT NULL,
      task_id INT NULL,
      lead_id INT NULL,
      assigned_to INT NULL,
      platform VARCHAR(50) NOT NULL DEFAULT 'Instagram',
      content_type VARCHAR(50) NOT NULL DEFAULT 'Post',
      publish_date VARCHAR(30) NOT NULL,
      end_date VARCHAR(30),
      week_label VARCHAR(50),
      priority ENUM('Critical', 'High', 'Medium', 'Low') NOT NULL DEFAULT 'Medium',
      title VARCHAR(255) NOT NULL,
      caption_notes TEXT,
      created_by INT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
      FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
      FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

    `CREATE TABLE IF NOT EXISTS employee_files (
      id INT AUTO_INCREMENT PRIMARY KEY,
      organization_id INT NULL,
      user_id INT NOT NULL,
      title VARCHAR(255) NOT NULL,
      file_name VARCHAR(255) NOT NULL,
      file_path VARCHAR(500) NOT NULL,
      file_size INT DEFAULT 0,
      mime_type VARCHAR(150) DEFAULT 'application/octet-stream',
      notes TEXT,
      uploaded_by INT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  ];

  for (const sql of statements) {
    await db.execute(sql);
  }

  for (const column of ["instagram_url", "facebook_url", "youtube_url", "tiktok_url"]) {
    try {
      await db.execute(`SELECT ${column} FROM projects LIMIT 1`);
    } catch {
      await db.execute(`ALTER TABLE projects ADD COLUMN ${column} TEXT`);
    }
  }

  for (const [column, definition] of [
    ["report_type", "VARCHAR(20) NOT NULL DEFAULT 'Monthly'"],
    ["report_template", "VARCHAR(30) NOT NULL DEFAULT 'modern'"],
    ["links", "TEXT NULL"],
  ]) {
    try {
      await db.execute(`SELECT ${column} FROM client_reports LIMIT 1`);
    } catch {
      await db.execute(`ALTER TABLE client_reports ADD COLUMN ${column} ${definition}`);
    }
  }

  try {
    await db.execute("SELECT completed_at FROM tasks LIMIT 1");
  } catch {
    await db.execute("ALTER TABLE tasks ADD COLUMN completed_at VARCHAR(40)");
  }

  try {
    await db.execute("SELECT category FROM personal_todos LIMIT 1");
  } catch {
    await db.execute("ALTER TABLE personal_todos ADD COLUMN category VARCHAR(50) DEFAULT 'General'");
  }
  try {
    await db.execute("SELECT mentioned_user_id FROM personal_todos LIMIT 1");
  } catch {
    await db.execute("ALTER TABLE personal_todos ADD COLUMN mentioned_user_id INT NULL");
  }
  try {
    await db.execute("SELECT status FROM personal_todos LIMIT 1");
  } catch {
    await db.execute("ALTER TABLE personal_todos ADD COLUMN status VARCHAR(30) DEFAULT 'Pending'");
  }
  try {
    await db.execute("SELECT notes FROM personal_todos LIMIT 1");
  } catch {
    await db.execute("ALTER TABLE personal_todos ADD COLUMN notes TEXT NULL");
  }
  try {
    await db.execute("SELECT source FROM tasks LIMIT 1");
  } catch {
    await db.execute("ALTER TABLE tasks ADD COLUMN source VARCHAR(30) DEFAULT 'task'");
  }

  try {
    await db.execute("SELECT end_date FROM content_plans LIMIT 1");
  } catch {
    await db.execute("ALTER TABLE content_plans ADD COLUMN end_date VARCHAR(30)");
    await db.execute("ALTER TABLE content_plans ADD COLUMN week_label VARCHAR(50)");
  }

  try {
    await db.execute("SELECT lead_id FROM content_plans LIMIT 1");
  } catch {
    await db.execute("ALTER TABLE content_plans ADD COLUMN lead_id INT NULL");
  }
  try {
    await db.execute("SELECT status FROM projects LIMIT 1");
  } catch {
    await db.execute("ALTER TABLE projects ADD COLUMN status VARCHAR(30) DEFAULT 'Active'");
  }

  for (const [column, definition] of [
    ["scope_summary", "TEXT"],
    ["scope_details", "LONGTEXT"],
  ] as const) {
    try {
      await db.execute(`SELECT ${column} FROM projects LIMIT 1`);
    } catch {
      await db.execute(`ALTER TABLE projects ADD COLUMN ${column} ${definition}`);
    }
  }

  await db.execute("ALTER TABLE users MODIFY role ENUM('SuperAdmin', 'Admin', 'Performance Marketer', 'Social Media Manager', 'Employee', 'Client') NOT NULL DEFAULT 'Employee'");

  await seedInitialData(db);
}

async function initTursoSchemaAndSeed(
  rawClient: Client,
  db: DbClient
): Promise<void> {
  await rawClient.executeMultiple(`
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
      role TEXT NOT NULL CHECK(role IN ('SuperAdmin', 'Admin', 'Performance Marketer', 'Social Media Manager', 'Employee', 'Client')) DEFAULT 'Employee',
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
      scope_summary TEXT,
      scope_details TEXT,
      instagram_url TEXT,
      facebook_url TEXT,
      youtube_url TEXT,
      tiktok_url TEXT,
      start_date TEXT,
      end_date TEXT,
      status TEXT DEFAULT 'Active',
      organization_id INTEGER,
      created_by INTEGER,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS project_budgets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL UNIQUE,
      budget_amount REAL NOT NULL DEFAULT 0,
      spent_amount REAL NOT NULL DEFAULT 0,
      currency TEXT NOT NULL DEFAULT 'PKR',
      notes TEXT,
      updated_by INTEGER,
      updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
      FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS project_service_budgets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL,
      service_name TEXT NOT NULL,
      budget_amount REAL NOT NULL DEFAULT 0,
      spent_amount REAL NOT NULL DEFAULT 0,
      currency TEXT NOT NULL DEFAULT 'PKR',
      notes TEXT,
      updated_by INTEGER,
      updated_at TEXT DEFAULT (datetime('now')),
      UNIQUE (project_id, service_name),
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
      FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS client_project_access (
      user_id INTEGER NOT NULL,
      project_id INTEGER NOT NULL,
      created_at TEXT DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, project_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS client_login_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      logged_in_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS personal_todos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      due_date TEXT,
      completed_at TEXT,
      category TEXT DEFAULT 'General',
      status TEXT DEFAULT 'Pending',
      notes TEXT,
      mentioned_user_id INTEGER,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS client_reports (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      organization_id INTEGER NOT NULL,
      project_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      report_type TEXT NOT NULL DEFAULT 'Monthly' CHECK(report_type IN ('Weekly', 'Monthly')),
      report_template TEXT NOT NULL DEFAULT 'modern',
      period_label TEXT NOT NULL,
      metrics TEXT NOT NULL DEFAULT '[]',
      summary TEXT,
      work_items TEXT NOT NULL DEFAULT '[]',
      next_plan TEXT,
      links TEXT NOT NULL DEFAULT '[]',
      image_paths TEXT NOT NULL DEFAULT '[]',
      status TEXT NOT NULL DEFAULT 'Draft' CHECK(status IN ('Draft', 'Published')),
      share_token TEXT NOT NULL UNIQUE,
      created_by INTEGER,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      published_at TEXT,
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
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
      completed_at TEXT,
      source TEXT DEFAULT 'task',
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
      FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (assigned_by) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS client_task_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      project_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      status TEXT NOT NULL CHECK(status IN ('Pending', 'Approved', 'Rejected')) DEFAULT 'Pending',
      review_note TEXT,
      reviewed_by INTEGER,
      task_id INTEGER,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
      FOREIGN KEY (reviewed_by) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS client_task_request_files (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      request_id INTEGER NOT NULL,
      file_name TEXT NOT NULL,
      file_path TEXT NOT NULL,
      file_size INTEGER DEFAULT 0,
      mime_type TEXT DEFAULT 'application/octet-stream',
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (request_id) REFERENCES client_task_requests(id) ON DELETE CASCADE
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

    CREATE TABLE IF NOT EXISTS client_chat_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      organization_id INTEGER,
      client_id INTEGER NOT NULL,
      sender_id INTEGER NOT NULL,
      message TEXT NOT NULL,
      attachment_name TEXT,
      attachment_path TEXT,
      attachment_mime TEXT,
      attachment_size INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
      FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS client_chat_reads (
      user_id INTEGER NOT NULL,
      client_id INTEGER NOT NULL,
      last_read_id INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (user_id, client_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE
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

    CREATE TABLE IF NOT EXISTS content_plans (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      organization_id INTEGER,
      project_id INTEGER,
      task_id INTEGER,
      lead_id INTEGER,
      assigned_to INTEGER,
      platform TEXT NOT NULL DEFAULT 'Instagram',
      content_type TEXT NOT NULL DEFAULT 'Post',
      publish_date TEXT NOT NULL,
      end_date TEXT,
      week_label TEXT,
      priority TEXT NOT NULL CHECK(priority IN ('Critical', 'High', 'Medium', 'Low')) DEFAULT 'Medium',
      title TEXT NOT NULL,
      caption_notes TEXT,
      created_by INTEGER,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
      FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
      FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS employee_files (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      organization_id INTEGER,
      user_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      file_name TEXT NOT NULL,
      file_path TEXT NOT NULL,
      file_size INTEGER DEFAULT 0,
      mime_type TEXT DEFAULT 'application/octet-stream',
      notes TEXT,
      uploaded_by INTEGER,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL
    );
  `);

  const orgCols = await db.execute("PRAGMA table_info(organizations)");
  if (!orgCols.rows.some((r) => r.name === "logo_url")) {
    await db.execute("ALTER TABLE organizations ADD COLUMN logo_url TEXT");
  }

  const userCols = await db.execute("PRAGMA table_info(users)");
  if (!userCols.rows.some((r) => r.name === "organization_id")) {
    await rawClient.executeMultiple(`
      PRAGMA foreign_keys = OFF;
      CREATE TABLE users_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('SuperAdmin', 'Admin', 'Performance Marketer', 'Social Media Manager', 'Employee', 'Client')) DEFAULT 'Employee',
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

  const userSchema = await db.execute(
    "SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'users' LIMIT 1"
  );
  const userTableSql = String(userSchema.rows[0]?.sql || "");
  if (!userTableSql.includes("Performance Marketer") || !userTableSql.includes("Social Media Manager")) {
    await rawClient.executeMultiple(`
      PRAGMA foreign_keys = OFF;
      CREATE TABLE users_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('SuperAdmin', 'Admin', 'Performance Marketer', 'Social Media Manager', 'Employee', 'Client')) DEFAULT 'Employee',
        status TEXT NOT NULL CHECK(status IN ('Active', 'Inactive')) DEFAULT 'Active',
        department TEXT DEFAULT 'Operations',
        organization_id INTEGER,
        created_at TEXT DEFAULT (datetime('now')),
        FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE SET NULL
      );
      INSERT INTO users_new (id, name, email, password, role, status, department, organization_id, created_at)
      SELECT id, name, email, password, role, status, department, organization_id, created_at FROM users;
      DROP TABLE users;
      ALTER TABLE users_new RENAME TO users;
      PRAGMA foreign_keys = ON;
    `);
  }

  const projCols = await db.execute("PRAGMA table_info(projects)");
  for (const column of ["instagram_url", "facebook_url", "youtube_url", "tiktok_url"]) {
    if (!projCols.rows.some((r) => r.name === column)) {
      await db.execute(`ALTER TABLE projects ADD COLUMN ${column} TEXT`);
    }
  }
  if (!projCols.rows.some((r) => r.name === "scope_summary")) {
    await db.execute("ALTER TABLE projects ADD COLUMN scope_summary TEXT");
  }
  if (!projCols.rows.some((r) => r.name === "scope_details")) {
    await db.execute("ALTER TABLE projects ADD COLUMN scope_details TEXT");
  }
  if (!projCols.rows.some((r) => r.name === "organization_id")) {
    await db.execute("ALTER TABLE projects ADD COLUMN organization_id INTEGER");
    await db.execute("UPDATE projects SET organization_id = 1 WHERE organization_id IS NULL");
  }

  const reportCols = await db.execute("PRAGMA table_info(client_reports)");
  if (!reportCols.rows.some((r) => r.name === "report_type")) {
    await db.execute(
      "ALTER TABLE client_reports ADD COLUMN report_type TEXT NOT NULL DEFAULT 'Monthly'"
    );
  }
  if (!reportCols.rows.some((r) => r.name === "report_template")) {
    await db.execute(
      "ALTER TABLE client_reports ADD COLUMN report_template TEXT NOT NULL DEFAULT 'modern'"
    );
  }
  if (!reportCols.rows.some((r) => r.name === "links")) {
    await db.execute(
      "ALTER TABLE client_reports ADD COLUMN links TEXT NOT NULL DEFAULT '[]'"
    );
  }

  const taskCols = await db.execute("PRAGMA table_info(tasks)");
  if (!taskCols.rows.some((r) => r.name === "organization_id")) {
    await db.execute("ALTER TABLE tasks ADD COLUMN organization_id INTEGER");
    await db.execute("UPDATE tasks SET organization_id = 1 WHERE organization_id IS NULL");
  }
  if (!taskCols.rows.some((r) => r.name === "source")) {
    await db.execute("ALTER TABLE tasks ADD COLUMN source TEXT DEFAULT 'task'");
  }
  if (!taskCols.rows.some((r) => r.name === "completed_at")) {
    await db.execute("ALTER TABLE tasks ADD COLUMN completed_at TEXT");
  }

  const cpCols = await db.execute("PRAGMA table_info(content_plans)");
  if (!cpCols.rows.some((r) => r.name === "end_date")) {
    await db.execute("ALTER TABLE content_plans ADD COLUMN end_date TEXT");
    await db.execute("ALTER TABLE content_plans ADD COLUMN week_label TEXT");
  }
  if (!cpCols.rows.some((r) => r.name === "lead_id")) {
    await db.execute("ALTER TABLE content_plans ADD COLUMN lead_id INTEGER");
  }

  const todoCols = await db.execute("PRAGMA table_info(personal_todos)");
  if (!todoCols.rows.some((r: any) => r.name === "category")) {
    await db.execute("ALTER TABLE personal_todos ADD COLUMN category TEXT DEFAULT 'General'");
  }
  if (!todoCols.rows.some((r) => r.name === "mentioned_user_id")) {
    await db.execute("ALTER TABLE personal_todos ADD COLUMN mentioned_user_id INTEGER");
  }
  if (!todoCols.rows.some((r) => r.name === "status")) {
    await db.execute("ALTER TABLE personal_todos ADD COLUMN status TEXT DEFAULT 'Pending'");
  }
  if (!todoCols.rows.some((r) => r.name === "notes")) {
    await db.execute("ALTER TABLE personal_todos ADD COLUMN notes TEXT");
  }
  const projectCols = await db.execute("PRAGMA table_info(projects)");
  if (!projectCols.rows.some((r) => r.name === "status")) {
    await db.execute("ALTER TABLE projects ADD COLUMN status TEXT DEFAULT 'Active'");
  }
  const chatCols = await db.execute("PRAGMA table_info(chat_messages)");
  if (!chatCols.rows.some((r: any) => r.name === "attachment_name")) {
    await db.execute("ALTER TABLE chat_messages ADD COLUMN attachment_name TEXT");
    await db.execute("ALTER TABLE chat_messages ADD COLUMN attachment_path TEXT");
    await db.execute("ALTER TABLE chat_messages ADD COLUMN attachment_mime TEXT");
    await db.execute("ALTER TABLE chat_messages ADD COLUMN attachment_size INTEGER DEFAULT 0");
  }

  await seedInitialData(db);
}

async function seedInitialData(db: DbClient): Promise<void> {
  const orgCountRes = await db.execute("SELECT COUNT(*) as cnt FROM organizations");
  if (Number(orgCountRes.rows[0]?.cnt ?? 0) === 0) {
    await db.execute({
      sql: `INSERT INTO organizations (name, slug, status) VALUES (?, ?, 'Active')`,
      args: ["CrawlBytes", "crawlbytes"],
    });
    await db.execute({
      sql: `INSERT INTO organizations (name, slug, status) VALUES (?, ?, 'Active')`,
      args: ["SafeCity", "safecity"],
    });
  }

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

  const firstOrgRes = await db.execute(
    "SELECT id FROM organizations ORDER BY id ASC LIMIT 1"
  );
  const firstOrgId = Number(firstOrgRes.rows[0]?.id ?? 1);

  const adminHash = await bcrypt.hash("admin123", 10);
  const userHash = await bcrypt.hash("user123", 10);

  await db.execute({
    sql: `INSERT INTO users (name, email, password, role, status, department, organization_id) VALUES
      ('CrawlBytes Admin', 'admin@safecity.com', ?, 'Admin', 'Active', 'Management', ?),
      ('Saif Shah', 'saif@safecity.com', ?, 'Employee', 'Active', 'Creative & Design', ?),
      ('Mohsin Ali', 'mohsin@safecity.com', ?, 'Employee', 'Active', 'Video & Media', ?),
      ('Ilyas Khan', 'ilyas@safecity.com', ?, 'Employee', 'Active', 'Digital Marketing', ?)`,
    args: [
      adminHash,
      firstOrgId,
      userHash,
      firstOrgId,
      userHash,
      firstOrgId,
      userHash,
      firstOrgId,
    ],
  });
}
