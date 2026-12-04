import { getOdooClient } from "./client";

const ACTIVE_STAGES = ["New", "Planning", "Backlog", "In Progress", "PM Review", "UAT", "Deployment", "Post Deployment QA"];
const DONE_STAGES = ["Done", "Canceled", "Cancelled"];

function today(): string {
  return new Date().toISOString().split("T")[0];
}

function daysAgo(n: number): string {
  return new Date(Date.now() - n * 86400000).toISOString().split("T")[0];
}

function daysFromNow(n: number): string {
  return new Date(Date.now() + n * 86400000).toISOString().split("T")[0];
}

export interface StagePipeline {
  name: string;
  count: number;
}

export interface ProjectKPIs {
  totalProjects: number;
  inProgress: number;
  supportProjects: number;
  implementationProjects: number;
  atRiskProjects: number;
}

export interface TaskAlerts {
  overdue: number;
  priority1: number;
  deadlines7d: number;
}

export interface RiskProject {
  name: string;
  overdueCount: number;
}

export interface CompletedTask {
  id: number;
  name: string;
  projectName: string;
}

export interface TeamMember {
  id: number;
  name: string;
  jobTitle: string;
}

export interface OverdueTask {
  id: number;
  name: string;
  projectName: string;
  deadline: string;
  priority: string;
}

export interface ExecutiveDashboardData {
  kpis: ProjectKPIs;
  pipeline: StagePipeline[];
  alerts: TaskAlerts;
  biggestRisk: RiskProject | null;
  completedYesterday: number;
  completedToday: number;
  overdueTasks: OverdueTask[];
  topAchievement: string;
  updatedAt: string;
}

async function countTasks(domain: unknown[][]): Promise<number> {
  const client = getOdooClient();
  if (!client) return 0;
  return (await client.execute("project.task", "search_count", [domain])) as number;
}

async function countProjects(domain: unknown[][]): Promise<number> {
  const client = getOdooClient();
  if (!client) return 0;
  return (await client.execute("project.project", "search_count", [domain])) as number;
}

export async function fetchTaskPipeline(): Promise<StagePipeline[]> {
  const pipeline: StagePipeline[] = [];
  for (const stage of ACTIVE_STAGES) {
    const count = await countTasks([["stage_id.name", "=", stage]]);
    pipeline.push({ name: stage, count });
  }
  const canceledCount = await countTasks([["stage_id.name", "in", DONE_STAGES.filter(s => s !== "Done")]]);
  pipeline.push({ name: "Cancelled", count: canceledCount });
  return pipeline;
}

export async function fetchProjectKPIs(): Promise<ProjectKPIs> {
  const [totalProjects, supportProjects, implementationProjects] = await Promise.all([
    countProjects([]),
    countProjects([["name", "ilike", "Support"]]),
    countProjects([["name", "ilike", "Implementation"]]),
  ]);

  const activeStageCounts = await Promise.all(
    ["In Progress", "PM Review", "UAT", "Deployment", "Post Deployment QA"].map(
      stage => countTasks([["stage_id.name", "=", stage]])
    )
  );
  const inProgressTaskCount = activeStageCounts.reduce((sum, c) => sum + c, 0);

  const projectsWithOverdue = await fetchOverdueTasks();
  const riskProjects = new Set(projectsWithOverdue.map(t => t.projectName));

  return {
    totalProjects,
    inProgress: inProgressTaskCount,
    supportProjects,
    implementationProjects,
    atRiskProjects: riskProjects.size,
  };
}

export async function fetchTaskAlerts(): Promise<TaskAlerts> {
  const t = today();
  const in7d = daysFromNow(7);

  const [overdue, priority1, deadlines7d] = await Promise.all([
    countTasks([["date_deadline", "<", t], ["stage_id.fold", "=", false]]),
    countTasks([["priority", "=", "1"]]),
    countTasks([["date_deadline", ">=", t], ["date_deadline", "<=", in7d], ["stage_id.fold", "=", false]]),
  ]);

  return { overdue, priority1, deadlines7d };
}

export async function fetchOverdueTasks(): Promise<OverdueTask[]> {
  const client = getOdooClient();
  if (!client) return [];
  const t = today();
  const raw = await client.searchRead(
    "project.task",
    [["date_deadline", "<", t], ["stage_id.fold", "=", false]],
    ["id", "name", "project_id", "date_deadline", "priority"],
    30,
    0,
  );
  if (!Array.isArray(raw)) return [];

  return raw.map(r => ({
    id: r.id as number,
    name: r.name as string,
    projectName: Array.isArray(r.project_id) ? (r.project_id as [number, string])[1] : "No project",
    deadline: (r.date_deadline as string) || "",
    priority: (r.priority as string) || "0",
  }));
}

export async function fetchBiggestRisk(): Promise<RiskProject | null> {
  const overdue = await fetchOverdueTasks();
  if (overdue.length === 0) return null;

  const projCounts: Record<string, number> = {};
  for (const t of overdue) {
    projCounts[t.projectName] = (projCounts[t.projectName] || 0) + 1;
  }

  const sorted = Object.entries(projCounts).sort((a, b) => b[1] - a[1]);
  return { name: sorted[0][0], overdueCount: sorted[0][1] };
}

export async function fetchCompletionCounts(): Promise<{ yesterday: number; today: number }> {
  const t = today();
  const y = daysAgo(1);

  const [yesterday, todayCount] = await Promise.all([
    countTasks([
      ["date_last_stage_update", ">=", y + " 00:00:00"],
      ["date_last_stage_update", "<=", y + " 23:59:59"],
      ["stage_id.fold", "=", true],
    ]),
    countTasks([
      ["date_last_stage_update", ">=", t + " 00:00:00"],
      ["date_last_stage_update", "<=", t + " 23:59:59"],
      ["stage_id.fold", "=", true],
    ]),
  ]);

  return { yesterday, today: todayCount };
}

export async function fetchYesterdayCompletions(): Promise<CompletedTask[]> {
  const client = getOdooClient();
  if (!client) return [];
  const y = daysAgo(1);

  const raw = await client.searchRead(
    "project.task",
    [
      ["date_last_stage_update", ">=", y + " 00:00:00"],
      ["date_last_stage_update", "<=", y + " 23:59:59"],
      ["stage_id.fold", "=", true],
    ],
    ["id", "name", "project_id", "user_ids"],
    50,
    0,
  );
  if (!Array.isArray(raw)) return [];

  return raw.map(r => ({
    id: r.id as number,
    name: r.name as string,
    projectName: Array.isArray(r.project_id) ? (r.project_id as [number, string])[1] : "No project",
  }));
}

export async function fetchTeamMembers(): Promise<TeamMember[]> {
  const client = getOdooClient();
  if (!client) return [];

  const raw = await client.searchRead(
    "res.users",
    [["share", "=", false]],
    ["id", "name", "job_title"],
    30,
    0,
  );
  if (!Array.isArray(raw)) return [];

  return raw.map(r => ({
    id: r.id as number,
    name: r.name as string,
    jobTitle: (r.job_title as string) || "",
  }));
}

export async function fetchExecutiveDashboard(): Promise<ExecutiveDashboardData> {
  const [kpis, pipeline, alerts, biggestRisk, completions, overdueTasks] = await Promise.all([
    fetchProjectKPIs(),
    fetchTaskPipeline(),
    fetchTaskAlerts(),
    fetchBiggestRisk(),
    fetchCompletionCounts(),
    fetchOverdueTasks(),
  ]);

  return {
    kpis,
    pipeline,
    alerts,
    biggestRisk,
    completedYesterday: completions.yesterday,
    completedToday: completions.today,
    overdueTasks,
    topAchievement: completions.yesterday > 0
      ? `${completions.yesterday} tasks completed yesterday`
      : "No completions yesterday",
    updatedAt: new Date().toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }),
  };
}
