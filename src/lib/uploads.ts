import path from "path";

export type UploadCategory = "chat" | "client-chat" | "projects" | "tasks" | "task-requests" | "client-reports" | "employee-files";

export function getUploadDirectory(category: UploadCategory): string {
  return path.join(process.cwd(), "uploads", category);
}

export function getUploadPath(
  category: UploadCategory,
  storedPath: string
): string {
  return path.join(getUploadDirectory(category), path.basename(storedPath));
}
