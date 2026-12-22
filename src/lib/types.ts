export type UserRole = "SuperAdmin" | "Admin" | "Performance Marketer" | "Social Media Manager" | "Employee" | "Client";
export const isTaskManagerRole = (role: UserRole) =>
  role === "Admin" || role === "SuperAdmin" || role === "Performance Marketer" || role === "Social Media Manager";
export type UserStatus = "Active" | "Inactive";
export type TaskPriority = "Critical" | "High" | "Medium" | "Low";
export type TaskStatus =
  | "Pending"
  | "In Progress"
  | "Completed"
  | "Paused"
  | "Approved"
  | "Rejected";

export interface OrganizationDTO {
  id: number;
  name: string;
  slug: string;
  logo_url: string | null;
  status: "Active" | "Inactive";
  created_at: string;
  user_count?: number;
  project_count?: number;
  task_count?: number;
}

export interface UserDTO {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  department: string | null;
  organization_id: number | null;
  organization_name?: string | null;
  created_at?: string;
  task_count?: number;
  project_ids?: number[];
}

export type ProjectStatus = "Active" | "On Hold" | "Offboarded";

export interface ProjectDTO {
  id: number;
  name: string;
  description: string | null;
  scope_summary: string | null;
  scope_details: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  youtube_url: string | null;
  tiktok_url: string | null;
  start_date: string | null;
  end_date: string | null;
  status?: ProjectStatus;
  organization_id: number | null;
  created_by: number | null;
  created_at: string;
}

export interface TaskFileDTO {
  id: number;
  task_id: number;
  file_name: string;
  file_path: string;
  file_size: number;
  mime_type: string;
  uploaded_by: number | null;
  uploader_name?: string | null;
  created_at: string;
}

export interface TaskSharedLinkDTO {
  id: number;
  task_id: number;
  user_id: number;
  user_name?: string | null;
  title: string;
  url: string;
  created_at: string;
}

export interface TaskCommentDTO {
  id: number;
  task_id: number;
  user_id: number;
  user_name: string;
  user_role: UserRole;
  comment: string;
  created_at: string;
}

export interface TaskDTO {
  id: number;
  organization_id: number | null;
  organization_name?: string | null;
  project_id: number | null;
  project_name: string | null;
  assigned_to: number | null;
  assignee_role?: UserRole | null;
  assigned_by?: number | null;
  assigned_by_name?: string | null;
  assigned_by_role?: UserRole | null;
  assignee_name: string | null;
  assignee_email: string | null;
  title: string;
  description: string | null;
  priority: TaskPriority;
  status: TaskStatus;
  deadline: string | null;
  created_by: number | null;
  creator_name: string | null;
  creator_role?: UserRole | null;
  approved_by: number | null;
  approved_at: string | null;
  completed_at: string | null;
  created_at: string;
  source?: string | null;
  file_count: number;
  link_count: number;
  comment_count: number;
}

export interface ContentPlanDTO {
  id: number;
  organization_id: number | null;
  project_id: number | null;
  project_name: string | null;
  task_id: number | null;
  lead_id: number | null;
  lead_name: string | null;
  assigned_to: number | null;
  assignee_name: string | null;
  platform: string;
  content_type: string;
  publish_date: string;
  end_date: string | null;
  week_label: string | null;
  priority: TaskPriority;
  title: string;
  caption_notes: string | null;
  status: TaskStatus;
  created_at: string;
}

export interface NotificationDTO {
  id: number;
  user_id: number;
  message: string;
  type: string;
  task_id: number | null;
  read_status: "Unread" | "Read";
  is_read: number;
  created_at: string;
}
