import { prisma } from "@/lib/prisma";
import { getOdooClient } from "./client";
import type { OdooProject, OdooTask } from "@/lib/types";

export type SyncDirection = "pull" | "push";
export type SyncEntity = "projects" | "tasks";

interface SyncResult {
  entity: SyncEntity;
  direction: SyncDirection;
  created: number;
  updated: number;
  errors: string[];
}

async function logSync(type: string, direction: string, entity: string, entityId: string | null, status: string, message?: string) {
  await prisma.syncLog.create({
    data: { integrationType: type, direction, entity, entityId, status, message },
  });
}

export async function pullProjects(): Promise<SyncResult> {
  const client = getOdooClient();
  if (!client) throw new Error("Odoo not configured");

  const result: SyncResult = { entity: "projects", direction: "pull", created: 0, updated: 0, errors: [] };

  const odooProjects = (await client.searchRead(
    "project.project",
    [],
    ["id", "name", "date_start", "date", "description"],
  )) as unknown as OdooProject[];

  for (const op of odooProjects) {
    try {
      const existing = await prisma.project.findUnique({ where: { odooId: op.id } });
      if (existing) {
        await prisma.project.update({
          where: { odooId: op.id },
          data: {
            name: op.name,
            description: op.description || existing.description,
            startDate: op.date_start ? new Date(op.date_start) : existing.startDate,
            endDate: op.date ? new Date(op.date) : existing.endDate,
          },
        });
        result.updated++;
      } else {
        await prisma.project.create({
          data: {
            name: op.name,
            description: op.description || null,
            odooId: op.id,
            startDate: op.date_start ? new Date(op.date_start) : null,
            endDate: op.date ? new Date(op.date) : null,
          },
        });
        result.created++;
      }
      await logSync("odoo", "pull", "project", String(op.id), "success");
    } catch (error) {
      const msg = error instanceof Error ? error.message : "Unknown error";
      result.errors.push(`Project ${op.id}: ${msg}`);
      await logSync("odoo", "pull", "project", String(op.id), "error", msg);
    }
  }
  return result;
}

export async function pullTasks(): Promise<SyncResult> {
  const client = getOdooClient();
  if (!client) throw new Error("Odoo not configured");

  const result: SyncResult = { entity: "tasks", direction: "pull", created: 0, updated: 0, errors: [] };

  const odooTasks = (await client.searchRead(
    "project.task",
    [],
    ["id", "name", "project_id", "priority", "date_deadline", "description"],
  )) as unknown as OdooTask[];

  for (const ot of odooTasks) {
    try {
      const projectOdooId = ot.project_id?.[0];
      let projectId: string | null = null;

      if (projectOdooId) {
        const project = await prisma.project.findUnique({ where: { odooId: projectOdooId } });
        projectId = project?.id ?? null;
      }

      if (!projectId) {
        result.errors.push(`Task ${ot.id}: parent project not found in DeliveryPilot`);
        continue;
      }

      const existing = await prisma.task.findUnique({ where: { odooId: ot.id } });
      if (existing) {
        await prisma.task.update({
          where: { odooId: ot.id },
          data: {
            title: ot.name,
            description: ot.description || existing.description,
            dueDate: ot.date_deadline ? new Date(ot.date_deadline) : existing.dueDate,
          },
        });
        result.updated++;
      } else {
        await prisma.task.create({
          data: {
            title: ot.name,
            projectId,
            odooId: ot.id,
            description: ot.description || null,
            dueDate: ot.date_deadline ? new Date(ot.date_deadline) : null,
            createdById: "system",
          },
        });
        result.created++;
      }
      await logSync("odoo", "pull", "task", String(ot.id), "success");
    } catch (error) {
      const msg = error instanceof Error ? error.message : "Unknown error";
      result.errors.push(`Task ${ot.id}: ${msg}`);
      await logSync("odoo", "pull", "task", String(ot.id), "error", msg);
    }
  }
  return result;
}

export async function syncAll(): Promise<SyncResult[]> {
  const projects = await pullProjects();
  const tasks = await pullTasks();
  return [projects, tasks];
}
