"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Bell,
  BarChart3,
  Banknote,
  Bot,
  Building2,
  Activity,
  Calendar,
  CalendarCheck,
  CheckCheck,
  CheckCircle2,
  CheckSquare,
  Clock,
  ClipboardList,
  Edit3,
  Eye,
  FileImage,
  FolderKanban,
  FolderOpen,
  LayoutDashboard,
  ListTodo,
  LogOut,
  Menu,
  MessageCircle,
  MessageSquareText,
  Paperclip,
  PenTool,
  Plus,
  RotateCcw,
  Search,
  Send,
  Trash2,
  Target,
  UserPlus,
  Users,
  Volume2,
  VolumeX,
  X,
  XCircle,
} from "lucide-react";
import type { SessionUser } from "@/lib/auth";
import type {
  NotificationDTO,
  OrganizationDTO,
  ProjectDTO,
  ProjectStatus,
  TaskDTO,
  TaskStatus,
  UserDTO,
} from "@/lib/types";
import { isTaskManagerRole } from "@/lib/types";
import { PriorityBadge, StatusBadge } from "./badges";
import TaskFormModal from "./TaskFormModal";
import TaskDetailModal from "./TaskDetailModal";
import AddUserModal from "./AddUserModal";
import TeamChatView from "./TeamChatView";
import DeadlinesView from "./DeadlinesView";
import AttendanceView from "./AttendanceView";
import ProjectFilesView from "./ProjectFilesView";
import ContentPlanView from "./ContentPlanView";
import ProductivityView from "./ProductivityView";
import ClientReportsView from "./ClientReportsView";
import ClientTaskRequestsView from "./ClientTaskRequestsView";
import ClientDashboard from "./ClientDashboard";
import ClientChatView from "./ClientChatView";
import ProjectScopeView from "./ProjectScopeView";
import ClientManagementView from "./ClientManagementView";
import ClientStatusTasksModal from "./ClientStatusTasksModal";
import MyTodoView from "./MyTodoView";
import BudgetTrackerView from "./BudgetTrackerView";
import TodayUpdateView from "./TodayUpdateView";
import EmployeeFilesView from "./EmployeeFilesView";

interface DashboardClientProps {
  initialUser: SessionUser;
}

type ActiveTab =
  | "dashboard"
  | "tasks"
  | "task_requests"
  | "content_plan"
  | "chat"
  | "client_chat"
  | "notifications"
  | "deadlines"
  | "attendance"
  | "productivity"
  | "work_assistant"
  | "currently_working"
  | "client_reports"
  | "project_files"
  | "files"
  | "projects"
  | "project_scope"
  | "client_management"
  | "users"
  | "organizations"
  | "my_todo"
  | "budget_tracker"
  | "today_update"
  | "employee_files";

interface AssistantMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
}

export default function DashboardClient({ initialUser }: DashboardClientProps) {
  const isSuperAdmin = initialUser.role === "SuperAdmin";
  const isAdmin = initialUser.role === "Admin" || isSuperAdmin;
  const canManageTasks = isTaskManagerRole(initialUser.role);
  const orgLabel =
    initialUser.organization_name ||
    (isSuperAdmin ? "Platform Super Admin" : "CrawlBytes");

  const [activeTab, setActiveTab] = useState<ActiveTab>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [tasks, setTasks] = useState<TaskDTO[]>([]);
  const [projects, setProjects] = useState<ProjectDTO[]>([]);
  const [users, setUsers] = useState<UserDTO[]>([]);
  const [organizations, setOrganizations] = useState<OrganizationDTO[]>([]);
  const [notifications, setNotifications] = useState<NotificationDTO[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [chatUnread, setChatUnread] = useState(0);
  const [clientChatUnread, setClientChatUnread] = useState(0);
  const [loading, setLoading] = useState(true);
  const [clientTaskStatusModal, setClientTaskStatusModal] = useState<TaskStatus | "All" | null>(null);
  const [assistantInput, setAssistantInput] = useState("");
  const [assistantSending, setAssistantSending] = useState(false);
  const [assistantMessages, setAssistantMessages] = useState<AssistantMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Ask about employee workloads, attendance, productivity, today's tasks, deadlines, current work, or client reports.",
    },
  ]);

  // Filters on Tasks tab
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [projectFilter, setProjectFilter] = useState("All");
  const [assigneeFilter, setAssigneeFilter] = useState("All");
  const [orgFilter, setOrgFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");
  const [deptFilter, setDeptFilter] = useState("All");
  const [quickFilter, setQuickFilter] = useState<
    "all" | "overdue" | "awaiting" | "today" | "pending" | "delivered" | "approved"
  >("all");
  const [taskPagination, setTaskPagination] = useState({
    filterKey: "",
    page: 1,
  });
  const [taskPageSize, setTaskPageSize] = useState(10);

  // Modals
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [taskModalBulkMode, setTaskModalBulkMode] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskDTO | null>(null);
  const [detailTaskId, setDetailTaskId] = useState<number | null>(null);
  const [addUserOpen, setAddUserOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserDTO | null>(null);
  const [kpiModal, setKpiModal] = useState<{
    title: string;
    filterType: "Pending" | "In Progress" | "Completed" | "Approved" | "All" | "Overdue";
    items: TaskDTO[];
  } | null>(null);

  // New project form
  const [newProjectName, setNewProjectName] = useState("");
  const [newProjectDesc, setNewProjectDesc] = useState("");
  const [newProjectStatus, setNewProjectStatus] = useState<ProjectStatus>("Active");
  const [projectSocialLinks, setProjectSocialLinks] = useState({
    instagram_url: "",
    facebook_url: "",
    youtube_url: "",
    tiktok_url: "",
  });
  const [projectSearch, setProjectSearch] = useState("");
  const [projectUserFilter, setProjectUserFilter] = useState("All");
  const [projectIdFilter, setProjectIdFilter] = useState("All");
  const [projectStatusTab, setProjectStatusTab] = useState<ProjectStatus>("Active");
  const [editingProject, setEditingProject] = useState<ProjectDTO | null>(null);

  // New organization form (SuperAdmin)
  const [orgName, setOrgName] = useState("");
  const [orgLogoUrl, setOrgLogoUrl] = useState("");
  const [orgAdminName, setOrgAdminName] = useState("");
  const [orgAdminEmail, setOrgAdminEmail] = useState("");
  const [orgAdminPassword, setOrgAdminPassword] = useState("");

  // Edit Organization modal (SuperAdmin or Org Admin)
  const [editingOrg, setEditingOrg] = useState<{
    id: number;
    name: string;
    logo_url: string;
  } | null>(null);
  const [currentOrgName, setCurrentOrgName] = useState(orgLabel);
  const [currentOrgLogo, setCurrentOrgLogo] = useState<string | null>(
    initialUser.organization_logo
  );

  // Toast & Sound Alerts
  const [toast, setToast] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const prevNotifIdsRef = useRef<Set<number> | null>(null);
  const prevChatUnreadRef = useRef<number | null>(null);
  const prevClientChatUnreadRef = useRef<number | null>(null);

  const playNotificationSound = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const audio = new Audio("/notification.wav");
      audio.volume = 0.85;
      void audio.play().catch(() => {});
    } catch {
      // ignore audio errors
    }
  }, [soundEnabled]);

  const showBrowserPopup = useCallback((title: string, body: string) => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    if (window.Notification.permission === "granted") {
      try {
        new window.Notification(title, {
          body,
          tag: `taskflow-${Date.now()}`,
        });
      } catch {
        // ignore notification errors
      }
    }
  }, []);

  async function requestBrowserNotifications() {
    if (typeof window === "undefined" || !("Notification" in window)) {
      showToast("Browser notifications are not supported.");
      return;
    }
    const perm = await window.Notification.requestPermission();
    if (perm === "granted") {
      showToast("Browser pop-up notifications enabled!");
      showBrowserPopup(
        "Notifications Enabled",
        "You will now receive pop-ups for new tasks and messages."
      );
    } else {
      showToast("Please allow notifications in your browser settings.");
    }
  }

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  const fetchNotifications = useCallback(async () => {
    try {
      const canClientChat = isAdmin || initialUser.role === "Client";
      const [notifRes, chatRes, clientChatRes] = await Promise.all([
        fetch("/api/notifications"),
        initialUser.role !== "Client" ? fetch("/api/chat") : Promise.resolve(null),
        canClientChat ? fetch("/api/client-chat?summary=1") : Promise.resolve(null),
      ]);
      let shouldPlay = false;
      let latestNotifMsg: string | null = null;
      let hasNewChat = false;
      let hasNewClientChat = false;

      if (notifRes.ok) {
        const data = await notifRes.json();
        const list: NotificationDTO[] = data.notifications || [];
        setNotifications(list);
        setUnreadCount(data.unreadCount || 0);

        const unreadIds = new Set(
          list.filter((n) => n.is_read === 0).map((n) => n.id)
        );
        if (prevNotifIdsRef.current !== null) {
          for (const n of list) {
            if (n.is_read === 0 && !prevNotifIdsRef.current.has(n.id)) {
              shouldPlay = true;
              latestNotifMsg = n.message;
              break;
            }
          }
        }
        prevNotifIdsRef.current = unreadIds;
      }

      if (chatRes && chatRes.ok) {
        const chatData = await chatRes.json();
        const total = (chatData.people || []).reduce(
          (sum: number, p: { unread_count?: number }) =>
            sum + (p.unread_count || 0),
          0
        );
        if (
          prevChatUnreadRef.current !== null &&
          total > prevChatUnreadRef.current
        ) {
          shouldPlay = true;
          hasNewChat = true;
        }
        prevChatUnreadRef.current = total;
        setChatUnread(total);
      }

      if (clientChatRes && clientChatRes.ok) {
        const ccData = await clientChatRes.json();
        const ccTotal = Number(ccData.unreadCount || 0);
        if (
          prevClientChatUnreadRef.current !== null &&
          ccTotal > prevClientChatUnreadRef.current
        ) {
          shouldPlay = true;
          hasNewClientChat = true;
        }
        prevClientChatUnreadRef.current = ccTotal;
        setClientChatUnread(ccTotal);
      }

      if (shouldPlay) {
        playNotificationSound();
        if (latestNotifMsg) {
          showToast(latestNotifMsg);
          showBrowserPopup("New Task Notification", latestNotifMsg);
        } else if (hasNewClientChat) {
          showToast("New message in Client Chat!");
          showBrowserPopup(
            "New Client Chat Message",
            "You have a new unread message in Client Chat."
          );
        } else if (hasNewChat) {
          showToast("New message received in Team Chat!");
          showBrowserPopup(
            "New Team Chat Message",
            "You have a new unread message in Team Chat."
          );
        }
      }
    } catch {
      // ignore polling errors
    }
  }, [initialUser.role, isAdmin, playNotificationSound, showBrowserPopup]);

  const fetchAll = useCallback(async () => {
    try {
      const canClientChat = isAdmin || initialUser.role === "Client";
      const requests: Promise<Response>[] = [
        fetch("/api/tasks"),
        fetch("/api/projects"),
        fetch("/api/notifications"),
        initialUser.role !== "Client"
          ? fetch("/api/chat")
          : Promise.resolve(new Response(JSON.stringify({ people: [] }))),
      ];
      if (canManageTasks) {
        requests.push(fetch("/api/users"));
      }
      if (isSuperAdmin) {
        requests.push(fetch("/api/organizations"));
      }
      if (canClientChat) {
        requests.push(fetch("/api/client-chat?summary=1"));
      }

      const responses = await Promise.all(requests);
      const tasksData = await responses[0].json();
      const projectsData = await responses[1].json();
      const notifData = await responses[2].json();
      const chatData = await responses[3].json();

      setTasks(tasksData.tasks || []);
      setProjects(projectsData.projects || []);
      const notifsList: NotificationDTO[] = notifData.notifications || [];
      setNotifications(notifsList);
      setUnreadCount(notifData.unreadCount || 0);
      if (prevNotifIdsRef.current === null) {
        prevNotifIdsRef.current = new Set(
          notifsList.filter((n) => n.is_read === 0).map((n) => n.id)
        );
      }
      const totalChatUnread = (chatData.people || []).reduce(
        (sum: number, p: { unread_count?: number }) =>
          sum + (p.unread_count || 0),
        0
      );
      if (prevChatUnreadRef.current === null) {
        prevChatUnreadRef.current = totalChatUnread;
      }
      setChatUnread(totalChatUnread);

      let nextIdx = 4;
      if (canManageTasks && responses[nextIdx]) {
        const usersData = await responses[nextIdx].json();
        setUsers(usersData.users || []);
        nextIdx++;
      }
      if (isSuperAdmin && responses[nextIdx]) {
        const orgData = await responses[nextIdx].json();
        setOrganizations(orgData.organizations || []);
        nextIdx++;
      }
      if (canClientChat && responses[nextIdx]) {
        const ccData = await responses[nextIdx].json();
        const ccUnread = Number(ccData.unreadCount || 0);
        if (prevClientChatUnreadRef.current === null) {
          prevClientChatUnreadRef.current = ccUnread;
        }
        setClientChatUnread(ccUnread);
      }
    } finally {
      setLoading(false);
    }
  }, [initialUser.role, isAdmin, isSuperAdmin, canManageTasks]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  useEffect(() => {
    if (!isAdmin || activeTab !== "currently_working") return;
    const timer = setInterval(() => void fetchAll(), 30000);
    return () => clearInterval(timer);
  }, [activeTab, fetchAll, isAdmin]);

  useEffect(() => {
    const timer = setInterval(fetchNotifications, 5000);
    return () => clearInterval(timer);
  }, [fetchNotifications]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.href = "/login";
  }

  async function handleMarkNotificationRead(id?: number) {
    await fetch("/api/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(id ? { id } : { markAll: true }),
    });
    fetchNotifications();
  }

  async function handleQuickApproval(
    taskId: number,
    action: "approve" | "reject"
  ) {
    const res = await fetch(`/api/tasks/${taskId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });
    if (res.ok) {
      showToast(
        action === "approve"
          ? "Task approved and assignee notified."
          : "Task rejected and assignee notified."
      );
      fetchAll();
    }
  }

  async function handleEmployeeStatusChange(
    taskId: number,
    newStatus: TaskStatus
  ) {
    const res = await fetch(`/api/tasks/${taskId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    if (res.ok) {
      showToast(`Task status updated to ${newStatus}.`);
      fetchAll();
    }
  }

  async function handleDeleteTask(taskId: number) {
    if (!confirm("Are you sure you want to delete this task?")) return;
    const res = await fetch(`/api/tasks/${taskId}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Task deleted.");
      fetchAll();
    }
  }

  async function handleToggleUserStatus(user: UserDTO) {
    const nextStatus = user.status === "Active" ? "Inactive" : "Active";
    const res = await fetch("/api/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: user.id, status: nextStatus }),
    });
    if (res.ok) {
      showToast(`${user.name} marked as ${nextStatus}.`);
      fetchAll();
    } else {
      const data = await res.json();
      showToast(data.error || "Unable to update user.");
    }
  }

  async function handleDeleteUser(user: UserDTO) {
    if (
      !confirm(
        `Are you sure you want to permanently delete "${user.name}"?`
      )
    ) {
      return;
    }
    const res = await fetch(`/api/users?id=${user.id}`, { method: "DELETE" });
    if (res.ok) {
      showToast(`User "${user.name}" deleted.`);
      fetchAll();
    } else {
      const data = await res.json();
      showToast(data.error || "Unable to delete user.");
    }
  }

  async function handleCreateProject(e: React.FormEvent) {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    const res = await fetch("/api/projects", {
      method: editingProject ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...(editingProject ? { id: editingProject.id } : {}),
        name: newProjectName,
        description: newProjectDesc,
        status: newProjectStatus,
        scope_summary: editingProject?.scope_summary || "",
        scope_details: editingProject?.scope_details || "",
        ...projectSocialLinks,
      }),
    });
    if (res.ok) {
      setNewProjectName("");
      setNewProjectDesc("");
      setNewProjectStatus("Active");
      setProjectSocialLinks({
        instagram_url: "",
        facebook_url: "",
        youtube_url: "",
        tiktok_url: "",
      });
      showToast(editingProject ? "Project updated." : "Project created.");
      setEditingProject(null);
      fetchAll();
    } else {
      const data = await res.json();
      showToast(data.error || "Unable to save project.");
    }
  }

  function handleEditProject(project: ProjectDTO) {
    setEditingProject(project);
    setNewProjectName(project.name);
    setNewProjectDesc(project.description || "");
    setNewProjectStatus(project.status || "Active");
    setProjectSocialLinks({
      instagram_url: project.instagram_url || "",
      facebook_url: project.facebook_url || "",
      youtube_url: project.youtube_url || "",
      tiktok_url: project.tiktok_url || "",
    });
  }

  async function handleProjectStatusChange(project: ProjectDTO, status: ProjectStatus) {
    const res = await fetch("/api/projects", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: project.id,
        name: project.name,
        description: project.description || "",
        scope_summary: project.scope_summary || "",
        scope_details: project.scope_details || "",
        instagram_url: project.instagram_url || "",
        facebook_url: project.facebook_url || "",
        youtube_url: project.youtube_url || "",
        tiktok_url: project.tiktok_url || "",
        status,
      }),
    });
    if (res.ok) {
      showToast(`${project.name} moved to ${status}.`);
      await fetchAll();
    } else {
      const data = await res.json();
      showToast(data.error || "Unable to update project status.");
    }
  }

  function cancelProjectEdit() {
    setEditingProject(null);
    setNewProjectName("");
    setNewProjectDesc("");
    setNewProjectStatus("Active");
    setProjectSocialLinks({
      instagram_url: "",
      facebook_url: "",
      youtube_url: "",
      tiktok_url: "",
    });
  }

  async function handleDeleteProject(projectId: number) {
    if (!confirm("Delete this project? Tasks will remain unassigned to a project."))
      return;
    const res = await fetch(`/api/projects?id=${projectId}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showToast("Project deleted.");
      fetchAll();
    }
  }

  function handleLogoFileSelect(
    e: React.ChangeEvent<HTMLInputElement>,
    onResult: (dataUrl: string) => void
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      showToast("Logo image must be under 1 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onResult(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleCreateOrganization(e: React.FormEvent) {
    e.preventDefault();
    if (!orgName.trim()) return;
    const res = await fetch("/api/organizations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: orgName,
        logo_url: orgLogoUrl || null,
        adminName: orgAdminName,
        adminEmail: orgAdminEmail,
        adminPassword: orgAdminPassword,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setOrgName("");
      setOrgLogoUrl("");
      setOrgAdminName("");
      setOrgAdminEmail("");
      setOrgAdminPassword("");
      showToast(`Organization "${orgName}" created!`);
      fetchAll();
    } else {
      showToast(data.error || "Failed to create organization.");
    }
  }

  async function handleSaveOrgEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editingOrg || !editingOrg.name.trim()) return;
    const res = await fetch("/api/organizations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingOrg.id,
        name: editingOrg.name.trim(),
        logo_url: editingOrg.logo_url.trim() || null,
      }),
    });
    if (res.ok) {
      if (editingOrg.id === initialUser.organization_id) {
        setCurrentOrgName(editingOrg.name.trim());
        setCurrentOrgLogo(editingOrg.logo_url.trim() || null);
      }
      setEditingOrg(null);
      showToast("Organization updated!");
      fetchAll();
    } else {
      const data = await res.json();
      showToast(data.error || "Failed to update organization.");
    }
  }

  async function handleToggleOrgStatus(org: OrganizationDTO) {
    const nextStatus = org.status === "Active" ? "Inactive" : "Active";
    const res = await fetch("/api/organizations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: org.id, status: nextStatus }),
    });
    if (res.ok) {
      showToast(`${org.name} is now ${nextStatus}.`);
      fetchAll();
    }
  }

  const todayStr = new Date().toISOString().slice(0, 10);

  const stats = useMemo(() => {
    const pending = tasks.filter((t) => t.status === "Pending").length;
    const inProgress = tasks.filter((t) => t.status === "In Progress").length;
    const completed = tasks.filter((t) => t.status === "Completed").length;
    const approved = tasks.filter((t) => t.status === "Approved").length;
    const paused = tasks.filter((t) => t.status === "Paused").length;
    const overdue = tasks.filter(
      (t) =>
        t.deadline &&
        t.deadline < todayStr &&
        t.status !== "Approved" &&
        t.status !== "Completed"
    ).length;

    return {
      total: tasks.length,
      pending,
      inProgress,
      completed,
      approved,
      paused,
      overdue,
      projectsCount: projects.length,
      usersCount: users.length,
    };
  }, [projects.length, tasks, todayStr, users.length]);

  const activeProjectIds = useMemo(
    () => new Set(projects.filter((project) => !project.status || project.status === "Active").map((project) => project.id)),
    [projects]
  );

  useEffect(() => {
    if (projectFilter !== "All" && !activeProjectIds.has(Number(projectFilter))) {
      setProjectFilter("All");
    }
  }, [activeProjectIds, projectFilter]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (t.project_id === null || !activeProjectIds.has(t.project_id)) return false;
      if (orgFilter !== "All" && String(t.organization_id) !== orgFilter)
        return false;
      if (statusFilter !== "All" && t.status !== statusFilter) return false;
      if (priorityFilter !== "All" && t.priority !== priorityFilter)
        return false;
      if (projectFilter !== "All" && String(t.project_id) !== projectFilter)
        return false;
      if (assigneeFilter !== "All" && String(t.assigned_to) !== assigneeFilter)
        return false;
      if (sourceFilter === "content_plan" && t.source !== "content_plan")
        return false;
      if (sourceFilter === "task" && t.source === "content_plan")
        return false;
      if (quickFilter === "awaiting" && t.status !== "Completed") return false;
      if (quickFilter === "today" && t.deadline !== todayStr) return false;
      if (quickFilter === "pending" && t.status !== "Pending") return false;
      if (quickFilter === "delivered" && t.status !== "Completed") return false;
      if (quickFilter === "approved" && t.status !== "Approved") return false;
      if (
        quickFilter === "overdue" &&
        !(
          t.deadline &&
          t.deadline < todayStr &&
          t.status !== "Approved" &&
          t.status !== "Completed"
        )
      ) {
        return false;
      }
      if (search.trim()) {
        const q = search.trim().toLowerCase().replace(/\s+/g, " ");
        const norm = (s: string | null | undefined) =>
          (s || "").toLowerCase().replace(/\s+/g, " ");
        const match =
          norm(t.title).includes(q) ||
          norm(t.description).includes(q) ||
          norm(t.project_name).includes(q) ||
          norm(t.assignee_name).includes(q) ||
          norm(t.creator_name).includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [
    assigneeFilter,
    activeProjectIds,
    orgFilter,
    priorityFilter,
    projectFilter,
    quickFilter,
    search,
    sourceFilter,
    statusFilter,
    tasks,
    todayStr,
  ]);

  const taskFilterKey = JSON.stringify([
    assigneeFilter,
    orgFilter,
    priorityFilter,
    projectFilter,
    quickFilter,
    search,
    sourceFilter,
    statusFilter,
    taskPageSize,
  ]);
  const taskPageCount = Math.max(1, Math.ceil(filteredTasks.length / taskPageSize));
  const taskPage = Math.min(
    taskPagination.filterKey === taskFilterKey ? taskPagination.page : 1,
    taskPageCount
  );
  const visibleTasks = filteredTasks.slice(
    (taskPage - 1) * taskPageSize,
    taskPage * taskPageSize
  );
  const firstVisibleTask = filteredTasks.length
    ? (taskPage - 1) * taskPageSize + 1
    : 0;
  const lastVisibleTask = Math.min(taskPage * taskPageSize, filteredTasks.length);

  const tasksWithFiles = useMemo(
    () => tasks.filter((t) => t.file_count > 0 || t.link_count > 0),
    [tasks]
  );

  const filteredProjects = useMemo(() => {
    const query = projectSearch.trim().toLowerCase();
    const selectedUserId =
      projectUserFilter === "All" ? null : Number(projectUserFilter);
    const selectedProjectId =
      projectIdFilter === "All" ? null : Number(projectIdFilter);

    return projects.filter((project) => {
      if (selectedProjectId !== null && project.id !== selectedProjectId) {
        return false;
      }

      const matchesSearch =
        !query ||
        [
          project.name,
          project.description,
          project.instagram_url,
          project.facebook_url,
          project.youtube_url,
          project.tiktok_url,
        ].some((value) => value?.toLowerCase().includes(query));
      if (!matchesSearch) return false;

      if (selectedUserId === null) return true;
      return tasks.some(
        (task) =>
          task.project_id === project.id &&
          (task.assigned_to === selectedUserId ||
            (task.assigned_by ?? task.created_by) === selectedUserId)
      );
    });
  }, [projectIdFilter, projectSearch, projectUserFilter, projects, tasks]);

  const visibleProjects = useMemo(
    () => filteredProjects.filter((project) => (project.status || "Active") === projectStatusTab),
    [filteredProjects, projectStatusTab]
  );

  const activeTeamMembers = useMemo(
    () =>
      users
        .filter((user) => user.status === "Active")
        .map((user) => {
          const userTasks = tasks.filter(
            (task) =>
              task.assigned_to === user.id && task.status === "In Progress"
          );
          const projectGroups = new Map<
            number | "unassigned",
            { name: string; tasks: TaskDTO[] }
          >();

          userTasks.forEach((task) => {
            const projectKey = task.project_id ?? "unassigned";
            const group = projectGroups.get(projectKey) || {
              name: task.project_name || "No project assigned",
              tasks: [],
            };
            group.tasks.push(task);
            projectGroups.set(projectKey, group);
          });

          return { user, projects: Array.from(projectGroups.values()) };
        })
        .sort((a, b) => a.user.name.localeCompare(b.user.name)),
    [tasks, users]
  );

  const workingMemberCount = activeTeamMembers.filter(
    (member) => member.projects.length > 0
  ).length;

  const activeProjectWork = useMemo(() => {
    const groups = new Map<
      number | "unassigned",
      { name: string; tasks: TaskDTO[] }
    >();

    tasks
      .filter((task) => task.status === "In Progress")
      .forEach((task) => {
        const projectKey = task.project_id ?? "unassigned";
        const group = groups.get(projectKey) || {
          name: task.project_name || "No project assigned",
          tasks: [],
        };
        group.tasks.push(task);
        groups.set(projectKey, group);
      });

    return Array.from(groups.entries())
      .map(([id, project]) => ({ id, ...project }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [tasks]);

  const projectAssignmentSummary = useMemo(() => {
    type PersonAssignment = {
      name: string;
      taskCount: number;
      openTaskCount: number;
      statusCounts: Map<TaskStatus, number>;
      tasks: TaskDTO[];
    };
    type ProjectAssignment = {
      admins: Map<number, PersonAssignment>;
      users: Map<number, PersonAssignment>;
      unassignedOpenTaskCount: number;
      totalTaskCount: number;
      statusCounts: Map<TaskStatus, number>;
    };

    const summaries = new Map<number, ProjectAssignment>();
    const addAssignment = (
      people: Map<number, PersonAssignment>,
      userId: number,
      name: string,
      isOpen: boolean,
      task: TaskDTO
    ) => {
      const current = people.get(userId);
      if (current) {
        current.taskCount += 1;
        if (isOpen) current.openTaskCount += 1;
        current.statusCounts.set(
          task.status,
          (current.statusCounts.get(task.status) || 0) + 1
        );
        current.tasks.push(task);
      } else {
        people.set(userId, {
          name,
          taskCount: 1,
          openTaskCount: isOpen ? 1 : 0,
          statusCounts: new Map([[task.status, 1]]),
          tasks: [task],
        });
      }
    };

    tasks.forEach((task) => {
      if (task.project_id === null) return;
      let summary = summaries.get(task.project_id);
      if (!summary) {
        summary = {
          admins: new Map(),
          users: new Map(),
          unassignedOpenTaskCount: 0,
          totalTaskCount: 0,
          statusCounts: new Map(),
        };
        summaries.set(task.project_id, summary);
      }

      summary.totalTaskCount += 1;
      summary.statusCounts.set(
        task.status,
        (summary.statusCounts.get(task.status) || 0) + 1
      );

      const isOpen = task.status !== "Completed" && task.status !== "Approved";
      const assignerId = task.assigned_by ?? task.created_by;
      const hasAssignedBy = task.assigned_by !== null && task.assigned_by !== undefined;
      const assignerRole = hasAssignedBy
        ? task.assigned_by_role
        : task.creator_role;
      const assignerName = hasAssignedBy
        ? task.assigned_by_name
        : task.creator_name;
      const assignee = users.find((user) => user.id === task.assigned_to);
      const assigneeRole = task.assignee_role ?? assignee?.role;
      const assigneeName = task.assignee_name ?? assignee?.name;
      const adminAssignments = new Map<number, string>();

      if (
        assignerId &&
        (assignerRole === "Admin" || assignerRole === "SuperAdmin")
      ) {
        adminAssignments.set(
          assignerId,
          assignerName || users.find((user) => user.id === assignerId)?.name || "Admin"
        );
      }
      if (
        task.assigned_to &&
        (assigneeRole === "Admin" || assigneeRole === "SuperAdmin")
      ) {
        adminAssignments.set(
          task.assigned_to,
          assigneeName || "Admin"
        );
      } else if (task.assigned_to && assigneeRole === "Employee") {
        addAssignment(
          summary.users,
          task.assigned_to,
          assigneeName || "Team member",
          isOpen,
          task
        );
      } else if (!task.assigned_to && isOpen) {
        summary.unassignedOpenTaskCount += 1;
      }

      adminAssignments.forEach((adminName, adminId) => {
        addAssignment(summary.admins, adminId, adminName, isOpen, task);
      });
    });

    return summaries;
  }, [tasks, users]);

  async function handleAssistantSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = assistantInput.trim();
    if (!question || assistantSending) return;

    const requestId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setAssistantSending(true);
    setAssistantInput("");

    setAssistantMessages((current) => [
      ...current,
      { id: `user-${requestId}`, role: "user", text: question },
      {
        id: `assistant-${requestId}`,
        role: "assistant",
        text: "Thinking...",
      },
    ]);

    try {
      const response = await fetch("/api/work-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await response.json();
      const answer = response.ok
        ? String(data.answer || "Gemini returned an empty response.")
        : [data.error, data.detail]
            .filter(Boolean)
            .map(String)
            .join("\n");

      setAssistantMessages((current) =>
        current.map((message) =>
          message.id === `assistant-${requestId}`
            ? { ...message, text: answer }
            : message
        )
      );
    } catch {
      setAssistantMessages((current) =>
        current.map((message) =>
          message.id === `assistant-${requestId}`
            ? {
                ...message,
                text: "Could not reach the assistant. Check your connection and try again.",
              }
            : message
        )
      );
    } finally {
      setAssistantSending(false);
    }
  }

  const initials = initialUser.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const navItems: {
    id: ActiveTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
    adminOnly?: boolean;
    superAdminOnly?: boolean;
    socialManagerAllowed?: boolean;
    budgetTrackerAllowed?: boolean;
  }[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: "my_todo",
      label: "My Todo",
      icon: <ListTodo className="w-4 h-4" />,
    },
    {
      id: "tasks",
      label: canManageTasks ? "Tasks" : initialUser.role === "Client" ? "Project Tasks" : "My Tasks",
      icon: <CheckSquare className="w-4 h-4" />,
    },
    {
      id: "task_requests",
      label: isAdmin ? "Client Task Requests" : "Request a Task",
      icon: <ClipboardList className="w-4 h-4" />,
      adminOnly: true,
    },
    {
      id: "today_update",
      label: "Today Update",
      icon: <CheckCircle2 className="w-4 h-4" />,
    },
    {
      id: "content_plan",
      label: "Content Plan",
      icon: <PenTool className="w-4 h-4" />,
    },
    {
      id: "chat",
      label: "Team Chat",
      icon: <MessageCircle className="w-4 h-4" />,
      badge: chatUnread,
    },
    {
      id: "client_chat",
      label: initialUser.role === "Client" ? "Admin Support Chat" : "Client Chat",
      icon: <MessageSquareText className="w-4 h-4" />,
      badge: clientChatUnread,
      adminOnly: initialUser.role !== "Client",
    },
    {
      id: "notifications",
      label: "Notifications",
      icon: <Bell className="w-4 h-4" />,
      badge: unreadCount,
    },
    {
      id: "deadlines",
      label: "Deadlines",
      icon: <Calendar className="w-4 h-4" />,
    },
    {
      id: "attendance",
      label: "Mark Attendance",
      icon: <CalendarCheck className="w-4 h-4" />,
    },
    {
      id: "productivity",
      label: "Productivity",
      icon: <BarChart3 className="w-4 h-4" />,
      adminOnly: true,
    },
    {
      id: "work_assistant",
      label: "Work Assistant",
      icon: <Bot className="w-4 h-4" />,
      adminOnly: true,
    },
    {
      id: "currently_working",
      label: "Currently Working",
      icon: <Activity className="w-4 h-4" />,
      adminOnly: true,
    },
    {
      id: "client_reports",
      label: "Client Reports",
      icon: <FileImage className="w-4 h-4" />,
      adminOnly: true,
    },
    {
      id: "project_files",
      label: "Project Files",
      icon: <FolderOpen className="w-4 h-4" />,
    },
    {
      id: "files",
      label: "Comments & Files",
      icon: <Paperclip className="w-4 h-4" />,
    },
    {
      id: "projects",
      label: "Projects",
      icon: <FolderKanban className="w-4 h-4" />,
      adminOnly: true,
    },
    {
      id: "project_scope",
      label: "Project Scope",
      icon: <Target className="w-4 h-4" />,
      adminOnly: true,
      socialManagerAllowed: true,
    },
    {
      id: "client_management",
      label: "Client Management",
      icon: <UserPlus className="w-4 h-4" />,
      adminOnly: true,
    },
    {
      id: "employee_files",
      label: "All Employee File",
      icon: <FolderOpen className="w-4 h-4" />,
      adminOnly: true,
    },
    {
      id: "users",
      label: "User Management",
      icon: <Users className="w-4 h-4" />,
      adminOnly: true,
    },
    {
      id: "organizations",
      label: "Organizations",
      icon: <Building2 className="w-4 h-4" />,
      superAdminOnly: true,
    },
    {
      id: "budget_tracker",
      label: "Budget Tracker",
      icon: <Banknote className="w-4 h-4" />,
      budgetTrackerAllowed: true,
    },
  ];

  const visibleNav = navItems.filter((item) => {
    if (item.budgetTrackerAllowed) return isAdmin || initialUser.role === "Performance Marketer" || initialUser.role === "Client";
    if (initialUser.role === "Client") return item.id === "dashboard" || item.id === "task_requests" || item.id === "client_chat" || item.id === "project_files" || item.id === "tasks" || item.id === "my_todo";
    if (item.superAdminOnly) return isSuperAdmin;
    if (item.socialManagerAllowed && initialUser.role === "Social Media Manager") return true;
    if (item.adminOnly) return isAdmin;
    return true;
  });

  return (
    <div className="min-h-screen flex bg-[#f4f6f9] text-slate-900">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-sm font-medium px-4 py-3 rounded-xl shadow-lg flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          {toast}
        </div>
      )}

      {/* Left Sidebar (Desktop) */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200 bg-white md:flex">
        <div className="p-5 border-b border-slate-100 flex flex-col items-center text-center">
          {currentOrgLogo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={currentOrgLogo}
              alt={currentOrgName}
              className="w-12 h-12 rounded-xl object-cover border border-slate-200 shadow-xs mb-2"
            />
          ) : (
            <div className="w-12 h-12 rounded-xl bg-[#0b3b68] text-white flex items-center justify-center shadow-xs mb-2">
              <CheckCircle2 className="w-7 h-7" />
            </div>
          )}
          <span className="font-bold text-slate-900 text-sm">
            {currentOrgName}
          </span>
          <span className="text-[11px] text-slate-400">Task Management</span>
          {!isSuperAdmin && isAdmin && initialUser.organization_id && (
            <button
              onClick={() =>
                setEditingOrg({
                  id: initialUser.organization_id!,
                  name: currentOrgName,
                  logo_url: currentOrgLogo || "",
                })
              }
              className="mt-1.5 text-[11px] font-semibold text-[#0263b7] hover:underline cursor-pointer"
            >
              Edit Logo & Name
            </button>
          )}
        </div>

        <div className="px-3 py-4 flex-1 overflow-y-auto">
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Platform
          </p>
          <nav className="space-y-1">
            {visibleNav.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                    active
                      ? "bg-[#e8f2fc] text-[#0263b7] font-semibold"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    {item.label}
                  </span>
                  {item.badge && item.badge > 0 ? (
                    <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-bold">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          <div className="mt-5 mx-1 p-3 rounded-lg bg-slate-50 border border-slate-200/80 text-[11px] text-slate-500 space-y-2">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Sound alerts
              </p>
              <button
                type="button"
                onClick={() => setSoundEnabled((v) => !v)}
                className="text-slate-600 hover:text-slate-900 cursor-pointer"
                title={soundEnabled ? "Mute sound" : "Unmute sound"}
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-[#0263b7]" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-400" />
                )}
              </button>
            </div>
            <p>
              Plays alert tone when a new task or chat message arrives.
            </p>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={playNotificationSound}
                className="flex-1 py-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-semibold cursor-pointer"
              >
                Test Sound
              </button>
              <button
                type="button"
                onClick={requestBrowserNotifications}
                className="flex-1 py-1 rounded border border-blue-200 bg-blue-50 hover:bg-blue-100 text-[#0263b7] font-semibold cursor-pointer"
              >
                Enable Popups
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#0263b7] text-white text-xs font-bold flex items-center justify-center shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-900 truncate">
                {initialUser.name}
              </p>
              <p className="text-[11px] text-slate-500">{initialUser.role}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            title="Sign Out"
            className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Mobile Header + Drawer */}
      <div className="flex min-w-0 flex-1 flex-col md:ml-64">
        <header className="md:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-1.5 rounded-lg border border-slate-200 text-slate-700"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-bold text-slate-900 text-sm">
              CrawlBytes TaskFlow
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="text-xs font-semibold text-slate-600 flex items-center gap-1"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </header>

        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-slate-900/50"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative w-64 bg-white h-full p-4 flex flex-col z-10">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-3">
                <span className="font-bold text-slate-900">
                  CrawlBytes TaskFlow
                </span>
                <button onClick={() => setMobileMenuOpen(false)}>
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
              <nav className="space-y-1 flex-1">
                {visibleNav.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium ${
                      activeTab === item.id
                        ? "bg-[#e8f2fc] text-[#0263b7] font-semibold"
                        : "text-slate-600"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.icon}
                      {item.label}
                    </span>
                    {item.badge && item.badge > 0 ? (
                      <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-bold">
                        {item.badge}
                      </span>
                    ) : null}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        )}

        {/* Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1400px] w-full mx-auto space-y-5">
          {/* ==================== DASHBOARD TAB ==================== */}
          {activeTab === "dashboard" && initialUser.role === "Client" && (
            <ClientDashboard
              clientName={initialUser.name}
              organizationName={currentOrgName}
              logoUrl={currentOrgLogo}
              projects={projects}
              tasks={tasks}
              onNavigate={setActiveTab}
              onOpenTask={setDetailTaskId}
              onOpenStatusTasks={setClientTaskStatusModal}
            />
          )}

          {activeTab === "dashboard" && initialUser.role !== "Client" && (
            <>
              {/* Blue Banner */}
              <div className="rounded-xl bg-gradient-to-r from-[#0277bd] to-[#0099e5] text-white px-6 py-5 shadow-xs flex flex-col items-center justify-center text-center">
                {currentOrgLogo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={currentOrgLogo}
                    alt={currentOrgName}
                    className="w-12 h-12 rounded-xl object-cover bg-white p-0.5 shadow-xs mb-2"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center mb-2">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                )}
                <h1 className="text-xl font-bold tracking-tight">
                  {currentOrgName} Task Management
                </h1>
                <p className="text-xs text-blue-100 mt-0.5">
                  Task Management, Approvals, File Sharing & Team Collaboration
                </p>
              </div>

              {/* Welcome Bar */}
              <div className="bg-white rounded-xl border border-slate-200 px-5 py-3.5 flex items-center justify-between">
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  Welcome, {initialUser.name}!
                </h2>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#00a8e8] text-white text-xs font-bold flex items-center justify-center">
                    {initials}
                  </div>
                  <div className="text-xs">
                    <p className="font-bold text-slate-800 leading-none">
                      {initialUser.name}
                    </p>
                    <p className="text-slate-500 mt-0.5">
                      {initialUser.role} | {currentOrgName}
                    </p>
                  </div>
                </div>
              </div>

              {/* KPI Cards Grid (matching screenshot 1) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                <button
                  onClick={() =>
                    setKpiModal({
                      title: "Pending Tasks",
                      filterType: "Pending",
                      items: tasks.filter((t) => t.status === "Pending"),
                    })
                  }
                  className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-amber-400 p-4 text-left hover:shadow-sm transition cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>Pending Tasks</span>
                    <Clock className="w-4 h-4 text-slate-300" />
                  </div>
                  <p className="text-2xl font-bold text-slate-900 mt-2">
                    {stats.pending}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Waiting to start
                  </p>
                </button>

                <button
                  onClick={() =>
                    setKpiModal({
                      title: "In Progress Tasks",
                      filterType: "In Progress",
                      items: tasks.filter((t) => t.status === "In Progress"),
                    })
                  }
                  className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-blue-500 p-4 text-left hover:shadow-sm transition cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>In Progress</span>
                    <CheckSquare className="w-4 h-4 text-slate-300" />
                  </div>
                  <p className="text-2xl font-bold text-slate-900 mt-2">
                    {stats.inProgress}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Currently active
                  </p>
                </button>

                <button
                  onClick={() =>
                    setKpiModal({
                      title: "Awaiting Approval (Completed)",
                      filterType: "Completed",
                      items: tasks.filter((t) => t.status === "Completed"),
                    })
                  }
                  className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-purple-500 p-4 text-left hover:shadow-sm transition cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>Awaiting Approval</span>
                    <CheckCircle2 className="w-4 h-4 text-slate-300" />
                  </div>
                  <p className="text-2xl font-bold text-slate-900 mt-2">
                    {stats.completed}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Ready for Admin review
                  </p>
                </button>

                <button
                  onClick={() =>
                    setKpiModal({
                      title: "Approved Tasks",
                      filterType: "Approved",
                      items: tasks.filter((t) => t.status === "Approved"),
                    })
                  }
                  className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-emerald-500 p-4 text-left hover:shadow-sm transition cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>Approved Tasks</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  </div>
                  <p className="text-2xl font-bold text-slate-900 mt-2">
                    {stats.approved}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Fully approved
                  </p>
                </button>

                <button
                  onClick={() =>
                    setKpiModal({
                      title: "Total Tasks",
                      filterType: "All",
                      items: tasks,
                    })
                  }
                  className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-sky-500 p-4 text-left hover:shadow-sm transition cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>Total Tasks</span>
                    <CheckSquare className="w-4 h-4 text-slate-300" />
                  </div>
                  <p className="text-2xl font-bold text-slate-900 mt-2">
                    {stats.total}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    All visible tasks
                  </p>
                </button>

                <button
                  onClick={() =>
                    setKpiModal({
                      title: "Overdue Tasks",
                      filterType: "Overdue",
                      items: tasks.filter(
                        (t) =>
                          t.deadline &&
                          t.deadline < todayStr &&
                          t.status !== "Approved" &&
                          t.status !== "Completed"
                      ),
                    })
                  }
                  className="bg-white rounded-xl border border-slate-200 border-l-4 border-l-rose-500 p-4 text-left hover:shadow-sm transition cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>Overdue Tasks</span>
                    <Clock className="w-4 h-4 text-rose-300" />
                  </div>
                  <p className="text-2xl font-bold text-slate-900 mt-2">
                    {stats.overdue}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Past deadline
                  </p>
                </button>
              </div>

              {/* Analytics & Recent Tasks */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                  <h3 className="font-bold text-slate-900 text-sm">
                    Tasks by Status
                  </h3>
                  {[
                    {
                      label: "Pending",
                      val: stats.pending,
                      color: "bg-amber-400",
                    },
                    {
                      label: "In Progress",
                      val: stats.inProgress,
                      color: "bg-blue-500",
                    },
                    {
                      label: "Completed (Awaiting Approval)",
                      val: stats.completed,
                      color: "bg-purple-500",
                    },
                    {
                      label: "Approved",
                      val: stats.approved,
                      color: "bg-emerald-500",
                    },
                  ].map((row) => (
                    <div key={row.label} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-600">{row.label}</span>
                        <span className="font-bold text-slate-800">
                          {row.val}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${row.color} rounded-full`}
                          style={{
                            width: `${
                              stats.total > 0
                                ? Math.round((row.val / stats.total) * 100)
                                : 0
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-slate-900 text-sm">
                      Recent Tasks & Quick Actions
                    </h3>
                    <button
                      onClick={() => setActiveTab("tasks")}
                      className="text-xs font-semibold text-[#0263b7] hover:underline cursor-pointer"
                    >
                      View All Tasks →
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {tasks.slice(0, 5).map((t) => (
                      <div
                        key={t.id}
                        className="py-2.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <button
                            onClick={() => setDetailTaskId(t.id)}
                            className="text-sm font-semibold text-slate-800 hover:text-[#0263b7] truncate block cursor-pointer"
                          >
                            {t.title}
                          </button>
                          <p className="text-xs text-slate-400">
                            {t.project_name || "General"} •{" "}
                            {t.assignee_name || "Unassigned"}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <StatusBadge status={t.status} />
                          <PriorityBadge priority={t.priority} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ==================== TASKS TAB (screenshot 2) ==================== */}
          {activeTab === "tasks" && (
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-slate-900">
                  {canManageTasks ? "All Tasks" : initialUser.role === "Client" ? "Project Tasks" : "My Assigned Tasks"}
                </h2>
                {canManageTasks && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => {
                        setEditingTask(null);
                        setTaskModalBulkMode(false);
                        setTaskModalOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0263b7] hover:bg-[#025197] text-white text-sm font-semibold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      Create New Task
                    </button>
                    <button
                      onClick={() => {
                        setEditingTask(null);
                        setTaskModalBulkMode(true);
                        setTaskModalOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#0263b7] bg-white text-[#0263b7] hover:bg-blue-50 text-sm font-semibold cursor-pointer"
                    >
                      <Users className="w-4 h-4" />
                      Bulk Task
                    </button>
                  </div>
                )}
              </div>

              {/* Filter Bar */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
                <div className="flex flex-wrap gap-2.5">
                  {isSuperAdmin && (
                    <select
                      value={orgFilter}
                      onChange={(e) => setOrgFilter(e.target.value)}
                      className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white font-semibold"
                    >
                      <option value="All">All Organizations</option>
                      {organizations.map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.name}
                        </option>
                      ))}
                    </select>
                  )}

                  <select
                    value={projectFilter}
                    onChange={(e) => setProjectFilter(e.target.value)}
                    className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                  >
                    <option value="All">All Projects</option>
                    {projects.filter((p) => activeProjectIds.has(p.id)).map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>

                  {canManageTasks && (
                    <select
                      value={assigneeFilter}
                      onChange={(e) => setAssigneeFilter(e.target.value)}
                      className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                    >
                      <option value="All">All Users</option>
                      {users
                        .filter((u) => u.role !== "Client" && u.role !== "SuperAdmin")
                        .map((u) => (
                          <option key={u.id} value={u.id}>
                            {u.name}
                          </option>
                        ))}
                    </select>
                  )}

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Paused">Paused</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>

                  <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                    className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                  >
                    <option value="All">All Priorities</option>
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>

                  <select
                    value={sourceFilter}
                    onChange={(e) => setSourceFilter(e.target.value)}
                    className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                  >
                    <option value="All">All Sources</option>
                    <option value="content_plan">Content Plan</option>
                    <option value="task">Regular Tasks</option>
                  </select>

                  <div className="relative flex-1 min-w-[180px]">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search tasks..."
                      className="w-full pl-8 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                    />
                  </div>

                  <button
                    onClick={() => {
                      setSearch("");
                      setOrgFilter("All");
                      setSourceFilter("All");
                      setStatusFilter("All");
                      setPriorityFilter("All");
                      setProjectFilter("All");
                      setAssigneeFilter("All");
                      setQuickFilter("all");
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                </div>

                {/* Quick Filter Pills */}
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "all", label: "All" },
                    { id: "awaiting", label: "Awaiting Approval" },
                    { id: "overdue", label: "Overdue" },
                    { id: "today", label: "Today" },
                    { id: "pending", label: "Pending" },
                    { id: "delivered", label: "Delivered" },
                    { id: "approved", label: "Approved" },
                  ].map((pill) => (
                    <button
                      key={pill.id}
                      onClick={() => setQuickFilter(pill.id as typeof quickFilter)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                        quickFilter === pill.id
                          ? "bg-[#0263b7] text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Blue-header Tasks Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
                {loading ? (
                  <div className="p-10 text-center text-sm text-slate-500">
                    Loading tasks...
                  </div>
                ) : filteredTasks.length === 0 ? (
                  <div className="p-10 text-center text-sm text-slate-500">
                    No tasks found.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#0263b7] text-white text-[11px] font-bold uppercase tracking-wider">
                          <th className="px-4 py-3">Title</th>
                          {isSuperAdmin && (
                            <th className="px-4 py-3">Organization</th>
                          )}
                          <th className="px-4 py-3">Project</th>
                          <th className="px-4 py-3">Assigned To</th>
                          <th className="px-4 py-3">Assigned By</th>
                          <th className="px-4 py-3">Priority</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3">Deadline</th>
                          <th className="px-4 py-3">Files</th>
                          <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs">
                        {visibleTasks.map((t) => {
                          const isOverdue =
                            t.deadline &&
                            t.deadline < todayStr &&
                            t.status !== "Approved" &&
                            t.status !== "Completed";
                          return (
                            <tr
                              key={t.id}
                              className={
                                isOverdue
                                  ? "bg-rose-50/40 hover:bg-rose-50/70"
                                  : "hover:bg-slate-50"
                              }
                            >
                              <td className="px-4 py-3 max-w-[260px]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <button
                                    onClick={() => setDetailTaskId(t.id)}
                                    className="font-semibold text-slate-900 hover:text-[#0263b7] text-left cursor-pointer"
                                  >
                                    {t.title}
                                  </button>
                                  {t.source === "content_plan" && (
                                    <span className="px-2 py-0.5 rounded bg-blue-50 text-[#0263b7] border border-blue-200 text-[10px] font-semibold">
                                      Content Plan
                                    </span>
                                  )}
                                </div>
                              </td>
                              {isSuperAdmin && (
                                <td className="px-4 py-3 text-slate-700 font-medium">
                                  {t.organization_name || "Platform"}
                                </td>
                              )}
                              <td className="px-4 py-3 text-slate-600">
                                {t.project_name || "General"}
                              </td>
                              <td className="px-4 py-3 font-medium text-slate-800">
                                {t.assignee_name || "Unassigned"}
                              </td>
                              <td className="px-4 py-3 text-slate-600">
                                {t.assigned_by_name || t.creator_name || "Admin"}
                              </td>
                              <td className="px-4 py-3">
                                <PriorityBadge priority={t.priority} />
                              </td>
                              <td className="px-4 py-3">
                                {isAdmin || initialUser.role === "Client" ? (
                                  <StatusBadge status={t.status} />
                                ) : (
                                  <select
                                    value={t.status}
                                    disabled={
                                      t.status === "Approved" ||
                                      t.status === "Rejected"
                                    }
                                    onChange={(e) =>
                                      handleEmployeeStatusChange(
                                        t.id,
                                        e.target.value as TaskStatus
                                      )
                                    }
                                    className="px-2 py-1 border border-slate-300 rounded-md text-xs font-semibold bg-white disabled:opacity-70"
                                  >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">
                                      In Progress
                                    </option>
                                    <option value="Completed">Completed</option>
                                    <option value="Paused">Paused</option>
                                    {t.status === "Approved" && (
                                      <option value="Approved">Approved</option>
                                    )}
                                    {t.status === "Rejected" && (
                                      <option value="Rejected">Rejected</option>
                                    )}
                                  </select>
                                )}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap">
                                <span
                                  className={
                                    isOverdue
                                      ? "text-rose-600 font-semibold"
                                      : "text-slate-600"
                                  }
                                >
                                  {t.deadline || "—"}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <button
                                  onClick={() => setDetailTaskId(t.id)}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium cursor-pointer"
                                >
                                  <Paperclip className="w-3 h-3" />
                                  {t.file_count + t.link_count}
                                </button>
                              </td>
                              <td className="px-4 py-3 text-right whitespace-nowrap">
                                <div className="inline-flex items-center gap-1">
                                  <button
                                    onClick={() => setDetailTaskId(t.id)}
                                    title="Details & Share Files"
                                    className="p-1.5 rounded bg-blue-50 text-[#0263b7] hover:bg-blue-100 cursor-pointer"
                                  >
                                    <Eye className="w-3.5 h-3.5" />
                                  </button>
                                  {(isAdmin ||
                                    initialUser.role ===
                                      "Social Media Manager") && (
                                    <>
                                      {t.status !== "Approved" && (
                                        <button
                                          onClick={() =>
                                            handleQuickApproval(t.id, "approve")
                                          }
                                          className="px-2 py-1 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 font-semibold cursor-pointer"
                                        >
                                          Approve
                                        </button>
                                      )}
                                      {t.status !== "Rejected" && (
                                        <button
                                          onClick={() =>
                                            handleQuickApproval(t.id, "reject")
                                          }
                                          title="Reject"
                                          className="p-1.5 rounded bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                                        >
                                          <XCircle className="w-3.5 h-3.5" />
                                        </button>
                                      )}
                                      <button
                                        onClick={() => {
                                          setEditingTask(t);
                                          setTaskModalBulkMode(false);
                                          setTaskModalOpen(true);
                                        }}
                                        title="Edit"
                                        className="p-1.5 rounded bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
                                      >
                                        <Edit3 className="w-3.5 h-3.5" />
                                      </button>
                                    </>
                                  )}
                                  {(isAdmin || initialUser.role === "Social Media Manager") && (
                                    <button
                                      onClick={() => handleDeleteTask(t.id)}
                                      title="Delete"
                                      className="p-1.5 rounded bg-slate-100 text-rose-600 hover:bg-rose-100 cursor-pointer"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
                {!loading && filteredTasks.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <span>
                        Showing {firstVisibleTask}-{lastVisibleTask} of{" "}
                        {filteredTasks.length} tasks
                      </span>
                      <label className="flex items-center gap-1.5">
                        <span>Per page</span>
                        <select
                          value={taskPageSize}
                          onChange={(e) => setTaskPageSize(Number(e.target.value))}
                          className="rounded border border-slate-300 bg-white px-2 py-1"
                          aria-label="Tasks per page"
                        >
                          {[10, 25, 50].map((size) => (
                            <option key={size} value={size}>
                              {size}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setTaskPagination({
                            filterKey: taskFilterKey,
                            page: Math.max(1, taskPage - 1),
                          })
                        }
                        disabled={taskPage === 1}
                        className="rounded border border-slate-300 px-3 py-1.5 font-medium hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Previous
                      </button>
                      <span>
                        Page {taskPage} of {taskPageCount}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setTaskPagination({
                            filterKey: taskFilterKey,
                            page: Math.min(taskPageCount, taskPage + 1),
                          })
                        }
                        disabled={taskPage >= taskPageCount}
                        className="rounded border border-slate-300 px-3 py-1.5 font-medium hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== CONTENT PLAN TAB ==================== */}
          {activeTab === "content_plan" && (
            <ContentPlanView
              userRole={initialUser.role}
              projects={projects}
              users={users}
              onOpenTask={(id) => setDetailTaskId(id)}
              onCreated={(msg) => {
                showToast(msg);
                fetchAll();
              }}
            />
          )}

          {/* ==================== TEAM CHAT TAB (screenshot 3) ==================== */}
          {activeTab === "chat" && (
            <TeamChatView
              currentUser={initialUser}
              onUnreadChange={setChatUnread}
            />
          )}

          {/* ==================== CLIENT CHAT (ADMINS ONLY) ==================== */}
          {activeTab === "client_chat" && (isAdmin || initialUser.role === "Client") && (
            <ClientChatView
              currentUser={initialUser}
              onUnreadChange={setClientChatUnread}
            />
          )}

          {/* ==================== NOTIFICATIONS TAB ==================== */}
          {activeTab === "notifications" && (
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">
                  Notifications ({unreadCount} unread)
                </h2>
                {unreadCount > 0 && (
                  <button
                    onClick={() => handleMarkNotificationRead()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0263b7] text-white text-xs font-semibold cursor-pointer"
                  >
                    <CheckCheck className="w-4 h-4" />
                    Mark All as Read
                  </button>
                )}
              </div>
              <div className="divide-y divide-slate-100">
                {notifications.length === 0 ? (
                  <p className="p-8 text-center text-sm text-slate-500">
                    No notifications yet.
                  </p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        if (n.is_read === 0) handleMarkNotificationRead(n.id);
                        if (n.task_id) setDetailTaskId(n.task_id);
                      }}
                      className={`px-5 py-3.5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 ${
                        n.is_read === 0 ? "bg-blue-50/50" : ""
                      }`}
                    >
                      <div>
                        <p className="text-sm text-slate-800">{n.message}</p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {new Date(n.created_at).toLocaleString()}
                        </p>
                      </div>
                      {n.is_read === 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-[#0263b7] text-white text-[10px] font-bold">
                          New
                        </span>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ==================== DEADLINES TAB ==================== */}
          {activeTab === "deadlines" && (
            <DeadlinesView
              tasks={tasks}
              onOpenTask={(id) => setDetailTaskId(id)}
            />
          )}

          {/* ==================== MARK ATTENDANCE TAB ==================== */}
          {activeTab === "attendance" && (
            <AttendanceView
              currentUser={initialUser}
              users={users}
              onNotify={(msg) => showToast(msg)}
            />
          )}

          {/* ==================== PRODUCTIVITY TAB ==================== */}
          {activeTab === "productivity" && isAdmin && (
            <ProductivityView users={users} tasks={tasks} projects={projects} />
          )}
          {activeTab === "work_assistant" && isAdmin && (
            <section className="mx-auto w-full max-w-4xl space-y-4">
              <header className="rounded-xl border border-slate-200 bg-white px-5 py-4">
                <h1 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                  <Bot className="h-5 w-5 text-[#0263b7]" /> Work Assistant
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Ask about organization work, attendance, and reports.
                </p>
              </header>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div
                  aria-live="polite"
                  className="flex max-h-[55vh] min-h-64 flex-col gap-3 overflow-y-auto p-4 sm:p-5"
                >
                  {assistantMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`max-w-[90%] whitespace-pre-line rounded-lg px-4 py-3 text-sm ${
                        message.role === "user"
                          ? "ml-auto bg-[#e8f2fc] text-slate-800"
                          : "mr-auto border border-slate-200 bg-slate-50 text-slate-700"
                      }`}
                    >
                      {message.text}
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-200 px-4 py-3 sm:px-5">
                  <div className="mb-3 flex flex-wrap gap-2">
                    {[
                      "Show overall task status",
                      "Show all employee workloads",
                      "Who is absent today?",
                      "Show all tasks due today for every user",
                      "Show overdue tasks and upcoming deadlines",
                      "Who is currently working?",
                      "Show latest client reports",
                      ...(users.some((user) => user.role === "Employee")
                        ? [`How many tasks remain for ${users.find((user) => user.role === "Employee")?.name}?`]
                        : []),
                      ...(users.some((user) => user.role === "Employee")
                        ? [`How is ${users.find((user) => user.role === "Employee")?.name}'s productivity?`]
                        : []),
                    ].map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => setAssistantInput(prompt)}
                        className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                  <form
                    onSubmit={handleAssistantSubmit}
                    className="flex items-center gap-2"
                  >
                    <input
                      type="text"
                      value={assistantInput}
                      onChange={(event) => setAssistantInput(event.target.value)}
                      placeholder="Ask about an employee or task status..."
                      aria-label="Ask the work assistant"
                      className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-[#0263b7] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={!assistantInput.trim() || assistantSending}
                      aria-label="Send question"
                      title="Send question"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0263b7] text-white hover:bg-[#025197] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {assistantSending ? (
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </section>
          )}
          {activeTab === "currently_working" && isAdmin && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4">
                <div>
                  <h1 className="text-lg font-bold text-slate-900">
                    Currently Working
                  </h1>
                  <p className="mt-1 text-sm text-slate-500">
                    Active assignments across your team
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void fetchAll()}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="h-4 w-4" /> Refresh
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
                  <p className="text-xs font-medium text-slate-500">
                    Active team members
                  </p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">
                    {activeTeamMembers.length}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
                  <p className="text-xs font-medium text-slate-500">
                    Currently working
                  </p>
                  <p className="mt-1 text-2xl font-bold text-emerald-700">
                    {workingMemberCount}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
                  <p className="text-xs font-medium text-slate-500">
                    Projects in progress
                  </p>
                  <p className="mt-1 text-2xl font-bold text-[#0263b7]">
                    {activeProjectWork.length}
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="border-b border-slate-200 px-5 py-4">
                  <h2 className="text-base font-bold text-slate-900">
                    Project activity
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Project admin and in-progress task assignments
                  </p>
                </div>
                {activeProjectWork.length === 0 ? (
                  <p className="px-5 py-8 text-center text-sm text-slate-500">
                    No projects currently have tasks marked In Progress.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {activeProjectWork.map((project) => {
                      const projectCreatorId =
                        project.id === "unassigned"
                          ? null
                          : projects.find((item) => item.id === project.id)
                              ?.created_by;
                      const projectAdmin = users.find(
                        (user) =>
                          user.id === projectCreatorId &&
                          (user.role === "Admin" ||
                            user.role === "SuperAdmin")
                      );

                      return (
                        <article key={project.id} className="px-5 py-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-semibold text-slate-900">
                              {project.name}
                            </h3>
                            <span className="text-xs text-slate-400">
                              {project.tasks.length} in-progress task
                              {project.tasks.length === 1 ? "" : "s"}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-500">
                            Project admin (creator):{" "}
                            <span className="font-medium text-slate-700">
                              {projectAdmin?.name || "Not recorded"}
                            </span>
                          </p>
                          <ul className="mt-3 space-y-2">
                            {project.tasks.map((task) => {
                              const assignee = users.find(
                                (user) => user.id === task.assigned_to
                              );

                              return (
                                <li
                                  key={task.id}
                                  className="flex flex-col gap-1 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                                >
                                  <button
                                    type="button"
                                    onClick={() => setDetailTaskId(task.id)}
                                    className="text-left text-[#0263b7] hover:underline"
                                  >
                                    {task.title}
                                  </button>
                                  <span className="shrink-0 text-xs text-slate-500">
                                    {task.assignee_name || "Unassigned"}
                                    {assignee ? ` · ${assignee.role}` : ""}
                                  </span>
                                </li>
                              );
                            })}
                          </ul>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                {activeTeamMembers.length === 0 ? (
                  <p className="px-5 py-10 text-center text-sm text-slate-500">
                    No active team members found.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {activeTeamMembers.map(({ user, projects: memberProjects }) => (
                      <article
                        key={user.id}
                        className="grid gap-3 px-5 py-4 md:grid-cols-[220px_1fr] md:gap-6"
                      >
                        <div>
                          <h2 className="text-sm font-semibold text-slate-900">
                            {user.name}
                          </h2>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {[user.department, user.role]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                          <span
                            className={`mt-2 inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                              memberProjects.length > 0
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {memberProjects.length > 0
                              ? "Working now"
                              : "No active work"}
                          </span>
                        </div>
                        <div className="space-y-3">
                          {memberProjects.length > 0 ? (
                            memberProjects.map((project) => (
                              <div key={project.name}>
                                <div className="mb-1 flex flex-wrap items-center gap-2">
                                  <h3 className="text-sm font-semibold text-slate-800">
                                    {project.name}
                                  </h3>
                                  <span className="text-xs text-slate-400">
                                    {project.tasks.length} in-progress task
                                    {project.tasks.length === 1 ? "" : "s"}
                                  </span>
                                </div>
                                <ul className="space-y-1">
                                  {project.tasks.map((task) => (
                                    <li key={task.id}>
                                      <button
                                        type="button"
                                        onClick={() => setDetailTaskId(task.id)}
                                        className="text-left text-sm text-[#0263b7] hover:underline"
                                      >
                                        {task.title}
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))
                          ) : (
                            <p className="text-sm text-slate-400">
                              No tasks currently marked In Progress.
                            </p>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}
          {activeTab === "client_reports" && isAdmin && (
            <ClientReportsView projects={projects} />
          )}

          {activeTab === "task_requests" && (isAdmin || initialUser.role === "Client") && (
            <ClientTaskRequestsView
              projects={projects}
              users={users}
              userRole={initialUser.role}
              onNotify={showToast}
            />
          )}

          {/* ==================== PROJECT FILES TAB ==================== */}
          {activeTab === "project_files" && (
            <ProjectFilesView
              projects={projects}
              userRole={initialUser.role}
              onNotify={(msg) => showToast(msg)}
            />
          )}

          {/* ==================== COMMENTS & FILES TAB ==================== */}
          {activeTab === "files" && (
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200">
                <h2 className="text-lg font-bold text-slate-900">
                  Shared Files & Task Resources
                </h2>
                <p className="text-xs text-slate-500">
                  Click any task to upload, download, or copy shareable file
                  links.
                </p>
              </div>
              <div className="divide-y divide-slate-100">
                {(tasksWithFiles.length > 0 ? tasksWithFiles : tasks).map(
                  (t) => (
                    <div
                      key={t.id}
                      className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50"
                    >
                      <div>
                        <button
                          onClick={() => setDetailTaskId(t.id)}
                          className="text-sm font-semibold text-slate-900 hover:text-[#0263b7] cursor-pointer"
                        >
                          {t.title}
                        </button>
                        <p className="text-xs text-slate-500">
                          {t.file_count} file(s) • {t.link_count} shared link(s)
                          • {t.comment_count} comment(s)
                        </p>
                      </div>
                      <button
                        onClick={() => setDetailTaskId(t.id)}
                        className="px-3 py-1.5 rounded-lg bg-[#0263b7] text-white text-xs font-semibold cursor-pointer"
                      >
                        Open Files & Share
                      </button>
                    </div>
                  )
                )}
              </div>
            </div>
          )}

          {/* ==================== PROJECTS TAB (screenshot 4) ==================== */}
          {activeTab === "projects" && isAdmin && (
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 px-5 py-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-bold text-slate-900">
                    All Projects
                  </h2>
                  {editingProject && (
                    <button
                      type="button"
                      onClick={cancelProjectEdit}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900"
                    >
                      Cancel editing
                    </button>
                  )}
                </div>
                <form
                  onSubmit={handleCreateProject}
                  className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
                >
                  <input
                    type="text"
                    required
                    value={newProjectName}
                    onChange={(e) => setNewProjectName(e.target.value)}
                    placeholder="Project name..."
                    className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                  />
                  <input
                    type="text"
                    value={newProjectDesc}
                    onChange={(e) => setNewProjectDesc(e.target.value)}
                    placeholder="Description..."
                    className="px-3 py-2 border border-slate-300 rounded-lg text-xs"
                  />
                  <select
                    value={newProjectStatus}
                    onChange={(e) => setNewProjectStatus(e.target.value as ProjectStatus)}
                    aria-label="Project status"
                    className="px-3 py-2 border border-slate-300 rounded-lg text-xs"
                  >
                    <option value="Active">Active Project</option>
                    <option value="On Hold">On Hold Project</option>
                    <option value="Offboarded">Offboarded Project</option>
                  </select>
                  {(
                    [
                      ["instagram_url", "Instagram URL"],
                      ["facebook_url", "Facebook URL"],
                      ["youtube_url", "YouTube URL"],
                      ["tiktok_url", "TikTok URL"],
                    ] as const
                  ).map(([field, label]) => (
                    <input
                      key={field}
                      type="text"
                      value={projectSocialLinks[field]}
                      onChange={(e) =>
                        setProjectSocialLinks((current) => ({
                          ...current,
                          [field]: e.target.value,
                        }))
                      }
                      placeholder={label}
                      aria-label={label}
                      className="px-3 py-2 border border-slate-300 rounded-lg text-xs"
                    />
                  ))}
                  <div className="flex items-center gap-2 sm:col-span-2 lg:col-span-4">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#0263b7] hover:bg-[#025197] text-white text-xs font-semibold cursor-pointer"
                    >
                      {editingProject ? (
                        "Save Project"
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          Create New Project
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="border-b border-slate-200 p-4">
                  <div className="mb-4 flex flex-wrap gap-2 border-b border-slate-200">
                    {(["Active", "On Hold", "Offboarded"] as const).map((status) => {
                      const count = filteredProjects.filter((project) => (project.status || "Active") === status).length;
                      const label = status === "Active" ? "Active Projects" : status === "On Hold" ? "On Hold Projects" : "Offboarded Projects";
                      const selected = projectStatusTab === status;
                      return (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setProjectStatusTab(status)}
                          aria-pressed={selected}
                          className={`-mb-px inline-flex items-center gap-2 border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors ${selected ? "border-[#0263b7] text-[#0263b7]" : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800"}`}
                        >
                          {label}
                          <span className={`rounded-full px-2 py-0.5 text-[11px] ${selected ? "bg-blue-50 text-[#0263b7]" : "bg-slate-100 text-slate-500"}`}>{count}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex flex-col gap-2 xl:flex-row xl:items-center">
                    <div className="relative w-full max-w-md">
                      <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        type="search"
                        value={projectSearch}
                        onChange={(e) => setProjectSearch(e.target.value)}
                        placeholder="Search projects..."
                        aria-label="Search projects"
                        className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-xs"
                      />
                    </div>
                    <div className="grid w-full gap-2 sm:grid-cols-2 xl:ml-auto xl:w-auto">
                      <select
                        value={projectUserFilter}
                        onChange={(e) => setProjectUserFilter(e.target.value)}
                        aria-label="Filter projects by user"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs xl:min-w-48"
                      >
                        <option value="All">All users</option>
                        {users.map((user) => (
                          <option key={user.id} value={user.id}>
                            {user.name} ({user.role})
                          </option>
                        ))}
                      </select>
                      <select
                        value={projectIdFilter}
                        onChange={(e) => setProjectIdFilter(e.target.value)}
                        aria-label="Filter by project"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs xl:min-w-48"
                      >
                        <option value="All">All projects</option>
                        {projects.map((project) => (
                          <option key={project.id} value={project.id}>
                            {project.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#0263b7] text-white font-bold uppercase tracking-wider">
                      <th className="px-4 py-3">Name</th>
                      <th className="px-4 py-3">Project Status</th>
                      <th className="px-4 py-3">Task Status</th>
                      <th className="px-4 py-3">Admins Who Assigned Tasks</th>
                      <th className="px-4 py-3">Users Working on This Project</th>
                      <th className="px-4 py-3">Description</th>
                      <th className="px-4 py-3">Social Media</th>
                      <th className="px-4 py-3">Start Date</th>
                      <th className="px-4 py-3">End Date</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {visibleProjects.map((p) => {
                      const socialLinks = (
                        [
                          ["Instagram", p.instagram_url],
                          ["Facebook", p.facebook_url],
                          ["YouTube", p.youtube_url],
                          ["TikTok", p.tiktok_url],
                        ] as const
                      ).flatMap(([label, url]) =>
                        url ? [{ label, url }] : []
                      );
                      const assignmentSummary =
                        projectAssignmentSummary.get(p.id);
                      const selectedUserId =
                        projectUserFilter === "All"
                          ? null
                          : Number(projectUserFilter);
                      const projectAdmins = Array.from(
                        assignmentSummary?.admins.entries() || []
                      ).filter(
                        ([userId]) =>
                          selectedUserId === null || userId === selectedUserId
                      );
                      const projectUsers = Array.from(
                        assignmentSummary?.users.entries() || []
                      ).filter(
                        ([userId]) =>
                          selectedUserId === null || userId === selectedUserId
                      );
                      const projectStatuses: TaskStatus[] = [
                        "Approved",
                        "In Progress",
                        "Pending",
                        "Paused",
                        "Completed",
                        "Rejected",
                      ];

                      return (
                      <tr key={p.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3 font-semibold text-slate-900">
                          {p.name}
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={p.status || "Active"}
                            onChange={(event) => void handleProjectStatusChange(p, event.target.value as ProjectStatus)}
                            aria-label={`Change status for ${p.name}`}
                            className="min-w-36 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 outline-none focus:border-sky-500"
                          >
                            <option value="Active">Active Project</option>
                            <option value="On Hold">On Hold Project</option>
                            <option value="Offboarded">Offboarded Project</option>
                          </select>
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          <div className="min-w-40">
                            <p className="mb-1 font-semibold text-slate-900">
                              {assignmentSummary?.totalTaskCount || 0} total
                            </p>
                            <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                              {projectStatuses.map((status) => (
                                <span key={status} className="whitespace-nowrap">
                                  {status}: {assignmentSummary?.statusCounts.get(status) || 0}
                                </span>
                              ))}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          {projectAdmins.length > 0 ? (
                            <div className="min-w-40 space-y-1">
                              {projectAdmins.map(
                                ([userId, admin]) => (
                                  <details key={userId} className="group">
                                    <summary className="cursor-pointer whitespace-nowrap font-medium text-slate-800 marker:text-[#0263b7]">
                                      {admin.name}
                                      <span className="ml-1 font-normal text-slate-400">
                                        · {admin.taskCount} task
                                        {admin.taskCount === 1 ? "" : "s"}
                                        {admin.openTaskCount > 0
                                          ? ` (${admin.openTaskCount} open)`
                                          : ""}
                                      </span>
                                    </summary>
                                    <div className="mt-2 space-y-2 border-l-2 border-slate-200 pl-3">
                                      <p className="text-[11px] text-slate-500">
                                        Approved: {admin.statusCounts.get("Approved") || 0}
                                        {" · "}Pending: {admin.statusCounts.get("Pending") || 0}
                                        {" · "}In Progress: {admin.statusCounts.get("In Progress") || 0}
                                        {" · "}Paused: {admin.statusCounts.get("Paused") || 0}
                                        {" · "}Completed: {admin.statusCounts.get("Completed") || 0}
                                        {" · "}Rejected: {admin.statusCounts.get("Rejected") || 0}
                                      </p>
                                      {admin.tasks.map((task) => (
                                        <div key={task.id}>
                                          <button
                                            type="button"
                                            onClick={() => setDetailTaskId(task.id)}
                                            className="text-left font-medium text-[#0263b7] hover:underline"
                                          >
                                            {task.title}
                                          </button>
                                          <p className="text-[11px] text-slate-500">
                                            {task.status} · {task.priority} · Due: {task.deadline || "No deadline"}
                                          </p>
                                        </div>
                                      ))}
                                    </div>
                                  </details>
                                )
                              )}
                            </div>
                          ) : (
                            <span className="text-slate-400">
                              No task assigned by an Admin
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          <div className="min-w-40 space-y-1">
                            {projectUsers.map(
                              ([userId, user]) => (
                                <details key={userId} className="group">
                                  <summary className="cursor-pointer whitespace-nowrap font-medium text-slate-800 marker:text-[#0263b7]">
                                    {user.name}
                                    <span className="ml-1 font-normal text-slate-400">
                                      · {user.taskCount} task
                                      {user.taskCount === 1 ? "" : "s"}
                                      {user.openTaskCount > 0
                                        ? ` (${user.openTaskCount} open)`
                                        : ""}
                                    </span>
                                  </summary>
                                  <div className="mt-2 space-y-2 border-l-2 border-slate-200 pl-3">
                                    <p className="text-[11px] text-slate-500">
                                      Approved: {user.statusCounts.get("Approved") || 0}
                                      {" · "}Pending: {user.statusCounts.get("Pending") || 0}
                                      {" · "}In Progress: {user.statusCounts.get("In Progress") || 0}
                                      {" · "}Paused: {user.statusCounts.get("Paused") || 0}
                                      {" · "}Completed: {user.statusCounts.get("Completed") || 0}
                                      {" · "}Rejected: {user.statusCounts.get("Rejected") || 0}
                                    </p>
                                    {user.tasks.map((task) => (
                                      <div key={task.id}>
                                        <button
                                          type="button"
                                          onClick={() => setDetailTaskId(task.id)}
                                          className="text-left font-medium text-[#0263b7] hover:underline"
                                        >
                                          {task.title}
                                        </button>
                                        <p className="text-[11px] text-slate-500">
                                          {task.status} · {task.priority} · Due: {task.deadline || "No deadline"}
                                        </p>
                                      </div>
                                    ))}
                                  </div>
                                </details>
                              )
                            )}
                            {assignmentSummary?.unassignedOpenTaskCount ? (
                              <div className="text-slate-500">
                                {assignmentSummary.unassignedOpenTaskCount} unassigned open task
                                {assignmentSummary.unassignedOpenTaskCount === 1
                                  ? ""
                                  : "s"}
                              </div>
                            ) : null}
                            {projectUsers.length === 0 &&
                              !assignmentSummary?.unassignedOpenTaskCount && (
                              <span className="text-slate-400">
                                No assigned users
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          {p.description || "—"}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-x-3 gap-y-1">
                            {socialLinks.length ? (
                              socialLinks.map(({ label, url }) => (
                                <a
                                  key={label}
                                  href={url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-medium text-[#0263b7] hover:underline"
                                >
                                  {label}
                                </a>
                              ))
                            ) : (
                              <span className="text-slate-400">—</span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          {p.start_date || "—"}
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          {p.end_date || "—"}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleEditProject(p)}
                            title={`Edit ${p.name}`}
                            className="mr-2 p-1.5 rounded bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProject(p.id)}
                            className="p-1.5 rounded bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                      );
                    })}
                    {visibleProjects.length === 0 && (
                      <tr>
                        <td
                          colSpan={10}
                          className="px-4 py-8 text-center text-slate-500"
                        >
                          No projects match your search.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "project_scope" && (isAdmin || initialUser.role === "Social Media Manager") && (
            <ProjectScopeView
              users={users}
              projects={projects}
              currentUserId={initialUser.id}
              canEdit={isAdmin}
              onSaved={(message) => {
                showToast(message);
                fetchAll();
              }}
            />
          )}

          {activeTab === "client_management" && isAdmin && (
            <ClientManagementView
              users={users}
              projects={projects}
              organizations={organizations}
              isSuperAdmin={isSuperAdmin}
              onCreated={(message) => {
                showToast(message);
                fetchAll();
              }}
            />
          )}

          {activeTab === "my_todo" && <MyTodoView currentUserId={initialUser.id} />}

          {activeTab === "today_update" && (isAdmin || initialUser.role === "Employee" || initialUser.role === "Social Media Manager") && (
            <TodayUpdateView
              tasks={tasks}
              users={users}
              projects={projects}
              currentUser={initialUser}
              onOpenTask={(taskId) => setDetailTaskId(taskId)}
            />
          )}

          {activeTab === "employee_files" && isAdmin && (
            <EmployeeFilesView
              users={users}
              canManage={isAdmin}
              showToast={showToast}
            />
          )}

          {activeTab === "budget_tracker" && (isAdmin || initialUser.role === "Performance Marketer" || initialUser.role === "Client") && (
            <BudgetTrackerView canManage={isAdmin || initialUser.role === "Performance Marketer"} />
          )}

          {/* ==================== USER MANAGEMENT TAB (screenshot 5) ==================== */}
          {activeTab === "users" && isAdmin && (
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-slate-900">
                  User Management ({users.length})
                </h2>
                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    value={deptFilter}
                    onChange={(e) => setDeptFilter(e.target.value)}
                    className="px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white font-semibold"
                  >
                    <option value="All">All Departments</option>
                    {Array.from(
                      new Set(users.map((u) => u.department || "Operations"))
                    )
                      .sort()
                      .map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                  </select>
                  <button
                    onClick={() => {
                      setEditingUser(null);
                      setAddUserOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0263b7] hover:bg-[#025197] text-white text-sm font-semibold cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    Add User
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#0263b7] text-white font-bold uppercase tracking-wider">
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Email</th>
                        {isSuperAdmin && (
                          <th className="px-4 py-3">Organization</th>
                        )}
                        <th className="px-4 py-3">Role</th>
                        <th className="px-4 py-3">Department</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Tasks</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {users
                        .filter(
                          (u) =>
                            deptFilter === "All" ||
                            (u.department || "Operations") === deptFilter
                        )
                        .map((u) => (
                        <tr key={u.id} className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-semibold text-slate-900">
                            {u.name}
                          </td>
                          <td className="px-4 py-3 text-slate-600">
                            {u.email}
                          </td>
                          {isSuperAdmin && (
                            <td className="px-4 py-3 text-slate-700 font-medium">
                              {u.organization_name || "Platform"}
                            </td>
                          )}
                          <td className="px-4 py-3">
                            <span
                              className={`px-2 py-0.5 rounded-full font-semibold ${
                                u.role === "Admin"
                                  ? "bg-blue-50 text-[#0263b7]"
                                  : "bg-slate-100 text-slate-700"
                              }`}
                            >
                              {u.role}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-slate-600">
                            {u.department || "—"}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`px-2 py-0.5 rounded-full font-semibold ${
                                u.status === "Active"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-rose-50 text-rose-700"
                              }`}
                            >
                              {u.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-medium text-slate-700">
                            {u.task_count ?? 0}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                onClick={() => {
                                  setEditingUser(u);
                                  setAddUserOpen(true);
                                }}
                                title="Edit User"
                                className="p-1.5 rounded bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              {u.id !== initialUser.id && (
                                <>
                                  <button
                                    onClick={() => handleToggleUserStatus(u)}
                                    className="px-2.5 py-1 rounded bg-[#0263b7] text-white font-semibold hover:bg-[#025197] cursor-pointer"
                                  >
                                    {u.status === "Active"
                                      ? "Deactivate"
                                      : "Activate"}
                                  </button>
                                  <button
                                    onClick={() => handleDeleteUser(u)}
                                    title="Delete User"
                                    className="p-1.5 rounded bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==================== ORGANIZATIONS TAB (SuperAdmin Only) ==================== */}
          {activeTab === "organizations" && isSuperAdmin && (
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Create Organization & Assign Admin
                  </h2>
                  <p className="text-xs text-slate-500">
                    Give any organization (e.g. CrawlBytes, client teams) their
                    own isolated task management workspace and admin login.
                  </p>
                </div>
                <form
                  onSubmit={handleCreateOrganization}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 items-center"
                >
                  <input
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="Organization Name *"
                    className="px-3 py-2 border border-slate-300 rounded-lg text-xs"
                  />
                  <label className="flex items-center justify-center gap-1.5 px-3 py-2 border border-dashed border-slate-300 hover:border-[#0263b7] rounded-lg text-xs text-slate-600 cursor-pointer bg-slate-50">
                    {orgLogoUrl ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={orgLogoUrl}
                          alt="Logo preview"
                          className="w-4 h-4 rounded object-cover"
                        />
                        <span className="truncate text-[#0263b7] font-semibold">
                          Logo Selected
                        </span>
                      </>
                    ) : (
                      <span>Upload Logo (optional)</span>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleLogoFileSelect(e, (url) => setOrgLogoUrl(url))
                      }
                    />
                  </label>
                  <input
                    type="text"
                    value={orgAdminName}
                    onChange={(e) => setOrgAdminName(e.target.value)}
                    placeholder="Admin Name (optional)"
                    className="px-3 py-2 border border-slate-300 rounded-lg text-xs"
                  />
                  <input
                    type="email"
                    value={orgAdminEmail}
                    onChange={(e) => setOrgAdminEmail(e.target.value)}
                    placeholder="Admin Email (optional)"
                    className="px-3 py-2 border border-slate-300 rounded-lg text-xs"
                  />
                  <input
                    type="password"
                    value={orgAdminPassword}
                    onChange={(e) => setOrgAdminPassword(e.target.value)}
                    placeholder="Admin Password (min 6)"
                    className="px-3 py-2 border border-slate-300 rounded-lg text-xs"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0263b7] hover:bg-[#025197] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Create Org
                  </button>
                </form>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#0263b7] text-white font-bold uppercase tracking-wider">
                        <th className="px-4 py-3">Organization</th>
                        <th className="px-4 py-3">Slug</th>
                        <th className="px-4 py-3">Users</th>
                        <th className="px-4 py-3">Projects</th>
                        <th className="px-4 py-3">Tasks</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {organizations.map((org) => (
                        <tr key={org.id} className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-bold text-slate-900">
                            <div className="flex items-center gap-2.5">
                              {org.logo_url ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={org.logo_url}
                                  alt={org.name}
                                  className="w-7 h-7 rounded-md object-cover border border-slate-200"
                                />
                              ) : (
                                <div className="w-7 h-7 rounded-md bg-slate-100 text-slate-500 flex items-center justify-center text-[10px] font-bold">
                                  {org.name.slice(0, 2).toUpperCase()}
                                </div>
                              )}
                              <span>{org.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-slate-500">
                            {org.slug}
                          </td>
                          <td className="px-4 py-3 font-medium">
                            {org.user_count ?? 0}
                          </td>
                          <td className="px-4 py-3 font-medium">
                            {org.project_count ?? 0}
                          </td>
                          <td className="px-4 py-3 font-medium">
                            {org.task_count ?? 0}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`px-2 py-0.5 rounded-full font-semibold ${
                                org.status === "Active"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-rose-50 text-rose-700"
                              }`}
                            >
                              {org.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                onClick={() => {
                                  setOrgFilter(String(org.id));
                                  setActiveTab("tasks");
                                }}
                                className="px-2.5 py-1 rounded bg-blue-50 text-[#0263b7] font-semibold hover:bg-blue-100 cursor-pointer"
                              >
                                View Tasks
                              </button>
                              <button
                                onClick={() =>
                                  setEditingOrg({
                                    id: org.id,
                                    name: org.name,
                                    logo_url: org.logo_url || "",
                                  })
                                }
                                className="px-2.5 py-1 rounded bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200 cursor-pointer"
                              >
                                Edit Logo/Name
                              </button>
                              <button
                                onClick={() => handleToggleOrgStatus(org)}
                                className="px-2.5 py-1 rounded bg-[#0263b7] text-white font-semibold hover:bg-[#025197] cursor-pointer"
                              >
                                {org.status === "Active"
                                  ? "Deactivate"
                                  : "Activate"}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      {clientTaskStatusModal && initialUser.role === "Client" && (
        <ClientStatusTasksModal
          status={clientTaskStatusModal}
          tasks={tasks}
          onClose={() => setClientTaskStatusModal(null)}
          onOpenTask={(taskId) => setDetailTaskId(taskId)}
          onOpenTasks={() => {
            setStatusFilter(clientTaskStatusModal === "All" ? "All" : clientTaskStatusModal);
            setQuickFilter("all");
            setProjectFilter("All");
            setClientTaskStatusModal(null);
            setActiveTab("tasks");
          }}
        />
      )}

      {taskModalOpen && canManageTasks && (
        <TaskFormModal
          task={editingTask}
          bulkMode={taskModalBulkMode}
          projects={projects}
          users={users}
          onClose={() => {
            setTaskModalOpen(false);
            setEditingTask(null);
            setTaskModalBulkMode(false);
          }}
          onSaved={(msg) => {
            setTaskModalOpen(false);
            setEditingTask(null);
            setTaskModalBulkMode(false);
            showToast(msg);
            fetchAll();
          }}
        />
      )}

      {detailTaskId !== null && (
        <TaskDetailModal
          taskId={detailTaskId}
          currentUserRole={initialUser.role}
          onClose={() => setDetailTaskId(null)}
          onUpdated={(msg) => {
            showToast(msg);
            fetchAll();
          }}
        />
      )}

      {addUserOpen && isAdmin && (
        <AddUserModal
          user={editingUser}
          isSuperAdmin={isSuperAdmin}
          organizations={organizations}
          projects={projects}
          onClose={() => {
            setAddUserOpen(false);
            setEditingUser(null);
          }}
          onCreated={(msg) => {
            setAddUserOpen(false);
            setEditingUser(null);
            showToast(msg);
            fetchAll();
          }}
        />
      )}

      {editingOrg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
              <h2 className="text-base font-bold text-slate-900">
                Edit Organization Name & Logo
              </h2>
              <button
                onClick={() => setEditingOrg(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveOrgEdit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Organization Name *
                </label>
                <input
                  type="text"
                  required
                  value={editingOrg.name}
                  onChange={(e) =>
                    setEditingOrg({ ...editingOrg, name: e.target.value })
                  }
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Logo Image (Upload or Paste URL)
                </label>
                <div className="flex items-center gap-3 mb-2">
                  {editingOrg.logo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={editingOrg.logo_url}
                      alt="Preview"
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center text-xs font-bold">
                      Logo
                    </div>
                  )}
                  <label className="px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer">
                    Choose Image
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleLogoFileSelect(e, (url) =>
                          setEditingOrg((prev) =>
                            prev ? { ...prev, logo_url: url } : null
                          )
                        )
                      }
                    />
                  </label>
                  {editingOrg.logo_url && (
                    <button
                      type="button"
                      onClick={() =>
                        setEditingOrg({ ...editingOrg, logo_url: "" })
                      }
                      className="text-xs text-rose-600 hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={editingOrg.logo_url}
                  onChange={(e) =>
                    setEditingOrg({ ...editingOrg, logo_url: e.target.value })
                  }
                  placeholder="https://example.com/logo.png"
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditingOrg(null)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#0263b7] hover:bg-[#025197] text-white text-xs font-semibold cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {kpiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-[#0263b7] text-white">
              <div>
                <h2 className="text-base font-bold">{kpiModal.title}</h2>
                <p className="text-xs text-blue-100">
                  {kpiModal.items.length} task(s) found
                </p>
              </div>
              <button
                onClick={() => setKpiModal(null)}
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {kpiModal.items.length === 0 ? (
                <p className="text-center text-sm text-slate-500 py-10">
                  No tasks in this category right now.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider">
                        <th className="py-2.5 px-3">Title</th>
                        <th className="py-2.5 px-3">Project</th>
                        <th className="py-2.5 px-3">Assignee</th>
                        <th className="py-2.5 px-3">Priority</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-3">Deadline</th>
                        <th className="py-2.5 px-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {kpiModal.items.map((t) => (
                        <tr key={t.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-3 font-semibold text-slate-900">
                            {t.title}
                          </td>
                          <td className="py-2.5 px-3 text-slate-600">
                            {t.project_name || "General"}
                          </td>
                          <td className="py-2.5 px-3 text-slate-700">
                            {t.assignee_name || "Unassigned"}
                          </td>
                          <td className="py-2.5 px-3">
                            <PriorityBadge priority={t.priority} />
                          </td>
                          <td className="py-2.5 px-3">
                            <StatusBadge status={t.status} />
                          </td>
                          <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap">
                            {t.deadline || "—"}
                          </td>
                          <td className="py-2.5 px-3 text-right">
                            <button
                              onClick={() => {
                                setKpiModal(null);
                                setDetailTaskId(t.id);
                              }}
                              className="px-2.5 py-1 rounded bg-[#0263b7] text-white font-semibold hover:bg-[#025197] cursor-pointer"
                            >
                              Open
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="px-6 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
              <button
                onClick={() => {
                  if (kpiModal.filterType === "Overdue") {
                    setQuickFilter("overdue");
                    setStatusFilter("All");
                  } else {
                    setQuickFilter("all");
                    setStatusFilter(kpiModal.filterType);
                  }
                  setKpiModal(null);
                  setActiveTab("tasks");
                }}
                className="text-xs font-semibold text-[#0263b7] hover:underline cursor-pointer"
              >
                Open in Tasks Table →
              </button>
              <button
                onClick={() => setKpiModal(null)}
                className="px-4 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
