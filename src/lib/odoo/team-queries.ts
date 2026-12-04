import { getOdooClient } from "./client";

export interface TeamMemberWithWorkload {
  id: number;
  name: string;
  jobTitle: string;
  taskCount: number;
  overdueTasks: number;
  inProgressTasks: number;
}

export interface OverdueTaskDetail {
  id: number;
  name: string;
  projectName: string;
  deadline: string;
  priority: string;
  stageName: string;
  assigneeNames: string;
  daysOverdue: number;
}

export interface StandupData {
  completedYesterday: TaskBrief[];
  inProgressToday: TaskBrief[];
  upcomingDeadlines: TaskBrief[];
  blockers: TaskBrief[];
}

export interface TaskBrief {
  id: number;
  name: string;
  projectName: string;
  stageName: string;
  priority: string;
  deadline: string | null;
}

function today(): string {
  return new Date().toISOString().split("T")[0];
}

function daysAgo(n: number): string {
  return new Date(Date.now() - n * 86400000).toISOString().split("T")[0];
}

function daysFromNow(n: number): string {
  return new Date(Date.now() + n * 86400000).toISOString().split("T")[0];
}

function daysBetween(dateStr: string): number {
  const d = new Date(dateStr);
  const now = new Date(today());
  return Math.floor((now.getTime() - d.getTime()) / 86400000);
}

function mapTask(r: Record<string, unknown>): TaskBrief {
  return {
    id: r.id as number,
    name: r.name as string,
    projectName: Array.isArray(r.project_id) ? (r.project_id as [number, string])[1] : "No project",
    stageName: Array.isArray(r.stage_id) ? (r.stage_id as [number, string])[1] : "Unknown",
    priority: (r.priority as string) || "0",
    deadline: (r.date_deadline as string) || null,
  };
}

export async function fetchTeamWithWorkload(): Promise<TeamMemberWithWorkload[]> {
  const client = getOdooClient();
  if (!client) return [];

  const users = await client.searchRead(
    "res.users",
    [["share", "=", false]],
    ["id", "name", "job_title"],
    30,
    0,
  );
  if (!Array.isArray(users)) return [];

  const t = today();
  const results: TeamMemberWithWorkload[] = [];

  for (const u of users) {
    const uid = u.id as number;
    const [taskCount, overdue, inProgress] = await Promise.all([
      client.execute("project.task", "search_count", [[["user_ids", "in", [uid]], ["stage_id.fold", "=", false]]]) as Promise<number>,
      client.execute("project.task", "search_count", [[["user_ids", "in", [uid]], ["date_deadline", "<", t], ["stage_id.fold", "=", false]]]) as Promise<number>,
      client.execute("project.task", "search_count", [[["user_ids", "in", [uid]], ["stage_id.name", "=", "In Progress"]]]) as Promise<number>,
    ]);

    results.push({
      id: uid,
      name: u.name as string,
      jobTitle: (u.job_title as string) || "",
      taskCount,
      overdueTasks: overdue,
      inProgressTasks: inProgress,
    });
  }

  return results;
}

export async function fetchOverdueTasksDetailed(): Promise<OverdueTaskDetail[]> {
  const client = getOdooClient();
  if (!client) return [];
  const t = today();

  const raw = await client.searchRead(
    "project.task",
    [["date_deadline", "<", t], ["stage_id.fold", "=", false]],
    ["id", "name", "project_id", "date_deadline", "priority", "stage_id", "user_ids"],
    100,
    0,
  );
  if (!Array.isArray(raw)) return [];

  return raw.map(r => ({
    id: r.id as number,
    name: r.name as string,
    projectName: Array.isArray(r.project_id) ? (r.project_id as [number, string])[1] : "No project",
    deadline: (r.date_deadline as string) || "",
    priority: (r.priority as string) || "0",
    stageName: Array.isArray(r.stage_id) ? (r.stage_id as [number, string])[1] : "Unknown",
    assigneeNames: "",
    daysOverdue: daysBetween((r.date_deadline as string) || t),
  }));
}

export async function fetchStandupData(): Promise<StandupData> {
  const client = getOdooClient();
  if (!client) return { completedYesterday: [], inProgressToday: [], upcomingDeadlines: [], blockers: [] };

  const y = daysAgo(1);
  const t = today();
  const in3d = daysFromNow(3);
  const fields = ["id", "name", "project_id", "stage_id", "priority", "date_deadline"];

  const [yesterdayRaw, inProgressRaw, deadlinesRaw, overdueRaw] = await Promise.all([
    client.searchRead("project.task",
      [["date_last_stage_update", ">=", y + " 00:00:00"], ["date_last_stage_update", "<=", y + " 23:59:59"], ["stage_id.fold", "=", true]],
      fields, 20, 0),
    client.searchRead("project.task",
      [["stage_id.name", "=", "In Progress"]],
      fields, 20, 0),
    client.searchRead("project.task",
      [["date_deadline", ">=", t], ["date_deadline", "<=", in3d], ["stage_id.fold", "=", false]],
      fields, 20, 0),
    client.searchRead("project.task",
      [["date_deadline", "<", t], ["stage_id.fold", "=", false]],
      fields, 10, 0),
  ]);

  return {
    completedYesterday: (Array.isArray(yesterdayRaw) ? yesterdayRaw : []).map(mapTask),
    inProgressToday: (Array.isArray(inProgressRaw) ? inProgressRaw : []).map(mapTask),
    upcomingDeadlines: (Array.isArray(deadlinesRaw) ? deadlinesRaw : []).map(mapTask),
    blockers: (Array.isArray(overdueRaw) ? overdueRaw : []).map(mapTask),
  };
}

export async function fetchSprintData() {
  const client = getOdooClient();
  if (!client) return { stages: [], totalActive: 0, velocity: 0 };

  const stageNames = ["New", "Planning", "Backlog", "In Progress", "PM Review", "UAT", "Deployment", "Post Deployment QA"];
  const stages: { name: string; count: number; tasks: TaskBrief[] }[] = [];

  for (const name of stageNames) {
    const [count, tasks] = await Promise.all([
      client.execute("project.task", "search_count", [[["stage_id.name", "=", name]]]) as Promise<number>,
      client.searchRead("project.task",
        [["stage_id.name", "=", name]],
        ["id", "name", "project_id", "stage_id", "priority", "date_deadline"],
        5, 0) as Promise<Record<string, unknown>[]>,
    ]);
    stages.push({
      name,
      count,
      tasks: (Array.isArray(tasks) ? tasks : []).map(mapTask),
    });
  }

  const t = today();
  const weekAgo = daysAgo(7);
  const velocity = await client.execute("project.task", "search_count", [
    [["date_last_stage_update", ">=", weekAgo + " 00:00:00"], ["stage_id.fold", "=", true]],
  ]) as number;

  const totalActive = stages.reduce((sum, s) => sum + s.count, 0);

  return { stages, totalActive, velocity };
}

export async function fetchWeeklyMetrics() {
  const client = getOdooClient();
  if (!client) return { completedThisWeek: 0, completedLastWeek: 0, newThisWeek: 0, overdueCount: 0 };

  const t = today();
  const weekAgo = daysAgo(7);
  const twoWeeksAgo = daysAgo(14);

  const [completedThisWeek, completedLastWeek, newThisWeek, overdueCount] = await Promise.all([
    client.execute("project.task", "search_count", [
      [["date_last_stage_update", ">=", weekAgo + " 00:00:00"], ["stage_id.fold", "=", true]],
    ]) as Promise<number>,
    client.execute("project.task", "search_count", [
      [["date_last_stage_update", ">=", twoWeeksAgo + " 00:00:00"], ["date_last_stage_update", "<", weekAgo + " 00:00:00"], ["stage_id.fold", "=", true]],
    ]) as Promise<number>,
    client.execute("project.task", "search_count", [
      [["create_date", ">=", weekAgo + " 00:00:00"]],
    ]) as Promise<number>,
    client.execute("project.task", "search_count", [
      [["date_deadline", "<", t], ["stage_id.fold", "=", false]],
    ]) as Promise<number>,
  ]);

  return { completedThisWeek, completedLastWeek, newThisWeek, overdueCount };
}
