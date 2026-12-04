import { getOdooClient } from "./client";

export interface OdooProjectRecord {
  id: number;
  name: string;
  date_start: string | false;
  date: string | false;
  description: string | false;
  task_count: number;
  color: number;
  partner_id: [number, string] | false;
  user_id: [number, string] | false;
  stage_id: [number, string] | false;
}

export interface OdooTaskRecord {
  id: number;
  name: string;
  project_id: [number, string] | false;
  stage_id: [number, string] | false;
  priority: string;
  date_deadline: string | false;
  user_ids: number[];
  description: string | false;
  date_last_stage_update: string | false;
}

export async function fetchOdooProjects(limit = 50, offset = 0): Promise<OdooProjectRecord[]> {
  const client = getOdooClient();
  if (!client) throw new Error("Odoo not configured");
  return (await client.searchRead(
    "project.project",
    [],
    ["id", "name", "date_start", "date", "description", "task_count", "color", "partner_id", "user_id", "stage_id"],
    limit,
    offset,
  )) as unknown as OdooProjectRecord[];
}

export async function fetchOdooTasks(
  projectId?: number,
  limit = 50,
  offset = 0,
): Promise<OdooTaskRecord[]> {
  const client = getOdooClient();
  if (!client) throw new Error("Odoo not configured");
  const domain: unknown[][] = projectId ? [["project_id", "=", projectId]] : [];
  return (await client.searchRead(
    "project.task",
    domain,
    ["id", "name", "project_id", "stage_id", "priority", "date_deadline", "user_ids", "description", "date_last_stage_update"],
    limit,
    offset,
  )) as unknown as OdooTaskRecord[];
}

export async function fetchOdooProjectCount(): Promise<number> {
  const client = getOdooClient();
  if (!client) return 0;
  return (await client.execute("project.project", "search_count", [[]])) as number;
}

export async function fetchOdooTaskCount(overdue = false): Promise<number> {
  const client = getOdooClient();
  if (!client) return 0;
  const domain: unknown[][] = overdue
    ? [["date_deadline", "<", new Date().toISOString().split("T")[0]]]
    : [];
  return (await client.execute("project.task", "search_count", [domain])) as number;
}
