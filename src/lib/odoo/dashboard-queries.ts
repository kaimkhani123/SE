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

export interface TeamMemberActivity {
  id: number;
  name: string;
  jobTitle: string;
  role: "functional" | "development" | "management";
  activeTasks: number;
  inProgressTasks: number;
  overdueTasks: number;
  completedYesterday: number;
  currentWork: { id: number; name: string; projectName: string }[];
}

export interface SupportTicketSummary {
  totalOpen: number;
  highPriority: number;
  recentTickets: { id: number; name: string; projectName: string; priority: string; deadline: string | null }[];
}

const FUNCTIONAL_KEYWORDS = ["functional", "consultant", "account"];
const DEV_KEYWORDS = ["develop", "engineer", "programmer", "tech lead"];

function classifyRole(jobTitle: string): "functional" | "development" | "management" {
  const lower = (jobTitle || "").toLowerCase();
  if (DEV_KEYWORDS.some(k => lower.includes(k))) return "development";
  if (FUNCTIONAL_KEYWORDS.some(k => lower.includes(k))) return "functional";
  return "management";
}

export async function fetchTeamActivity(): Promise<TeamMemberActivity[]> {
  const client = getOdooClient();
  if (!client) return [];

  const users = await client.searchRead(
    "res.users",
    [["share", "=", false]],
    ["id", "name", "job_title"],
    30, 0,
  );
  if (!Array.isArray(users)) return [];

  const t = today();
  const y = daysAgo(1);
  const results: TeamMemberActivity[] = [];

  for (const u of users) {
    const uid = u.id as number;
    const [activeTasks, inProgressTasks, overdueTasks, completedYesterday, currentWorkRaw] = await Promise.all([
      client.execute("project.task", "search_count", [[["user_ids", "in", [uid]], ["stage_id.fold", "=", false]]]) as Promise<number>,
      client.execute("project.task", "search_count", [[["user_ids", "in", [uid]], ["stage_id.name", "=", "In Progress"]]]) as Promise<number>,
      client.execute("project.task", "search_count", [[["user_ids", "in", [uid]], ["date_deadline", "<", t], ["stage_id.fold", "=", false]]]) as Promise<number>,
      client.execute("project.task", "search_count", [[["user_ids", "in", [uid]], ["date_last_stage_update", ">=", y + " 00:00:00"], ["date_last_stage_update", "<=", y + " 23:59:59"], ["stage_id.fold", "=", true]]]) as Promise<number>,
      client.searchRead("project.task",
        [["user_ids", "in", [uid]], ["stage_id.name", "=", "In Progress"]],
        ["id", "name", "project_id"], 5, 0) as Promise<Record<string, unknown>[]>,
    ]);

    results.push({
      id: uid,
      name: u.name as string,
      jobTitle: (u.job_title as string) || "",
      role: classifyRole((u.job_title as string) || ""),
      activeTasks,
      inProgressTasks,
      overdueTasks,
      completedYesterday,
      currentWork: (Array.isArray(currentWorkRaw) ? currentWorkRaw : []).map(r => ({
        id: r.id as number,
        name: r.name as string,
        projectName: Array.isArray(r.project_id) ? (r.project_id as [number, string])[1] : "No project",
      })),
    });
  }

  return results;
}

export async function fetchSupportTickets(): Promise<SupportTicketSummary> {
  const client = getOdooClient();
  if (!client) return { totalOpen: 0, highPriority: 0, recentTickets: [] };

  const t = today();
  const [totalOpen, highPriority, recentRaw] = await Promise.all([
    countTasks([["project_id.name", "ilike", "Support"], ["stage_id.fold", "=", false]]),
    countTasks([["project_id.name", "ilike", "Support"], ["stage_id.fold", "=", false], ["priority", "=", "1"]]),
    client.searchRead("project.task",
      [["project_id.name", "ilike", "Support"], ["stage_id.fold", "=", false]],
      ["id", "name", "project_id", "priority", "date_deadline"],
      10, 0) as Promise<Record<string, unknown>[]>,
  ]);

  return {
    totalOpen,
    highPriority,
    recentTickets: (Array.isArray(recentRaw) ? recentRaw : []).map(r => ({
      id: r.id as number,
      name: r.name as string,
      projectName: Array.isArray(r.project_id) ? (r.project_id as [number, string])[1] : "No project",
      priority: (r.priority as string) || "0",
      deadline: (r.date_deadline as string) || null,
    })),
  };
}

export interface ProjectStatus {
  id: number;
  name: string;
  taskCount: number;
  dateStart: string | null;
  dateEnd: string | null;
  lastUpdateStatus: string;
  milestoneCount: number;
  milestoneReached: number;
  milestoneProgress: number;
  nextMilestone: string | null;
  isMilestoneExceeded: boolean;
}

export interface MilestoneSummary {
  id: number;
  name: string;
  projectName: string;
  deadline: string | null;
  isReached: boolean;
  isDeadlineExceeded: boolean;
}

export interface AIInsight {
  type: "warning" | "info" | "success" | "critical";
  title: string;
  description: string;
}

export async function fetchProjectStatuses(): Promise<ProjectStatus[]> {
  const client = getOdooClient();
  if (!client) return [];
  const raw = await client.searchRead(
    "project.project",
    [],
    ["id", "name", "task_count", "date_start", "date", "last_update_status",
     "milestone_count", "milestone_count_reached", "milestone_progress",
     "next_milestone_id", "is_milestone_exceeded"],
    20, 0,
  );
  if (!Array.isArray(raw)) return [];
  return raw.map(r => ({
    id: r.id as number,
    name: r.name as string,
    taskCount: (r.task_count as number) || 0,
    dateStart: (r.date_start as string) || null,
    dateEnd: (r.date as string) || null,
    lastUpdateStatus: (r.last_update_status as string) || "on_track",
    milestoneCount: (r.milestone_count as number) || 0,
    milestoneReached: (r.milestone_count_reached as number) || 0,
    milestoneProgress: (r.milestone_progress as number) || 0,
    nextMilestone: Array.isArray(r.next_milestone_id)
      ? (r.next_milestone_id as [number, string])[1]
      : null,
    isMilestoneExceeded: Boolean(r.is_milestone_exceeded),
  }));
}

export async function fetchUpcomingMilestones(): Promise<MilestoneSummary[]> {
  const client = getOdooClient();
  if (!client) return [];
  const t = today();
  const raw = await client.searchRead(
    "project.milestone",
    [["is_reached", "=", false]],
    ["id", "name", "project_id", "deadline", "is_reached", "is_deadline_exceeded"],
    15, 0,
  );
  if (!Array.isArray(raw)) return [];
  return raw.map(r => ({
    id: r.id as number,
    name: r.name as string,
    projectName: Array.isArray(r.project_id) ? (r.project_id as [number, string])[1] : "Unknown",
    deadline: (r.deadline as string) || null,
    isReached: Boolean(r.is_reached),
    isDeadlineExceeded: Boolean(r.is_deadline_exceeded),
  }));
}

export function generateAIInsights(
  kpis: ProjectKPIs,
  alerts: TaskAlerts,
  pipeline: StagePipeline[],
  teamActivity: TeamMemberActivity[],
  milestones: MilestoneSummary[],
): AIInsight[] {
  const insights: AIInsight[] = [];

  if (alerts.overdue > 10) {
    insights.push({
      type: "critical",
      title: "High Overdue Count",
      description: `${alerts.overdue} tasks are past deadline. Consider a triage session to reprioritize or reassign blocked work.`,
    });
  } else if (alerts.overdue > 0) {
    insights.push({
      type: "warning",
      title: "Overdue Tasks Need Attention",
      description: `${alerts.overdue} tasks are overdue. Review deadlines and reassign if team members are overloaded.`,
    });
  }

  const overloaded = teamActivity.filter(m => m.activeTasks > 40);
  if (overloaded.length > 0) {
    insights.push({
      type: "warning",
      title: "Workload Imbalance Detected",
      description: `${overloaded.map(m => m.name.split(" ")[0]).join(", ")} ${overloaded.length === 1 ? "has" : "have"} 40+ active tasks. Consider redistributing work.`,
    });
  }

  const exceededMilestones = milestones.filter(m => m.isDeadlineExceeded);
  if (exceededMilestones.length > 0) {
    insights.push({
      type: "critical",
      title: "Milestones At Risk",
      description: `${exceededMilestones.length} milestone${exceededMilestones.length > 1 ? "s have" : " has"} exceeded ${exceededMilestones.length > 1 ? "their" : "its"} deadline. Escalate to stakeholders.`,
    });
  }

  const backlog = pipeline.find(s => s.name === "Backlog");
  const inProgress = pipeline.find(s => s.name === "In Progress");
  if (backlog && inProgress && backlog.count > inProgress.count * 5) {
    insights.push({
      type: "info",
      title: "Large Backlog Ratio",
      description: `Backlog (${backlog.count}) is ${Math.round(backlog.count / Math.max(inProgress.count, 1))}x the in-progress count. Sprint planning may help reduce queue depth.`,
    });
  }

  if (alerts.deadlines7d > 5) {
    insights.push({
      type: "warning",
      title: "Busy Week Ahead",
      description: `${alerts.deadlines7d} deadlines in the next 7 days. Ensure team capacity is allocated.`,
    });
  }

  if (kpis.atRiskProjects === 0 && alerts.overdue === 0) {
    insights.push({
      type: "success",
      title: "All Projects On Track",
      description: "No at-risk projects and zero overdue tasks. Great delivery health!",
    });
  }

  return insights;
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
