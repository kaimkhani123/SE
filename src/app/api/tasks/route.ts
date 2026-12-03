import { prisma } from "@/lib/prisma";
import { success, created, handleError, parseBody } from "@/lib/api-helpers";
import { requireString, optionalString, optionalDate, optionalEnum } from "@/lib/validation";
import type { CreateTaskInput } from "@/lib/types";
import { NextRequest } from "next/server";

const TASK_STATUSES = ["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE", "CANCELLED"] as const;
const PRIORITIES = ["LOW", "MEDIUM", "HIGH", "URGENT"] as const;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const projectId = searchParams.get("projectId");
    const status = searchParams.get("status");
    const assigneeId = searchParams.get("assigneeId");

    const tasks = await prisma.task.findMany({
      where: {
        ...(projectId && { projectId }),
        ...(status && { status: optionalEnum(status, TASK_STATUSES) }),
        ...(assigneeId && { assigneeId }),
      },
      include: {
        project: { select: { id: true, name: true } },
        assignee: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return success(tasks);
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await parseBody<CreateTaskInput>(request);
    const task = await prisma.task.create({
      data: {
        projectId: requireString(body.projectId, "projectId"),
        title: requireString(body.title, "title"),
        description: optionalString(body.description),
        status: optionalEnum(body.status, TASK_STATUSES) ?? "TODO",
        priority: optionalEnum(body.priority, PRIORITIES) ?? "MEDIUM",
        dueDate: optionalDate(body.dueDate),
        assigneeId: optionalString(body.assigneeId),
        createdById: "system",
      },
      include: {
        project: { select: { id: true, name: true } },
        assignee: { select: { id: true, name: true } },
      },
    });
    return created(task);
  } catch (error) {
    return handleError(error);
  }
}
