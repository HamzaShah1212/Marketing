/** Normalize database chat timestamps to an unambiguous UTC ISO string. */
export function toUtcIsoString(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  const raw = String(value ?? "").trim();
  if (!raw) return raw;

  // DATETIME and SQLite datetime('now') values contain no zone marker; both
  // chat tables store these values as UTC, so make that explicit before parsing.
  const normalized = /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}(?:\.\d+)?$/.test(raw)
    ? `${raw.replace(" ", "T")}Z`
    : raw;
  const parsed = new Date(normalized);
  return Number.isNaN(parsed.getTime()) ? raw : parsed.toISOString();
}

export function toUtcSqlDateTime(date: Date): string {
  return date.toISOString().slice(0, 19).replace("T", " ");
}
