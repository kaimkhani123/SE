import { prisma } from "@/lib/prisma";
import { success, noContent, handleError, parseBody } from "@/lib/api-helpers";
import { optionalString, optionalDate, optionalEnum } from "@/lib/validation";
import type { UpdateTaskInput } from "@/lib/types";

const TASK_STATUSES = ["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE", "CANCELLED"] as const;
const PRIORITIES = ["LOW", "MEDIUM", "HIGH", "URGENT"] as const;

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const task = await prisma.task.findUniqueOrThrow({
      where: { id },
      include: {
        project: { select: { id: true, name: true } },
        assignee: { select: { id: true, name: true, email: true } },
      },
    });
    return success(task);
  } catch (error) {
    return handleError(error);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await parseBody<UpdateTaskInput>(request);
    const task = await prisma.task.update({
      where: { id },
      data: {
        ...(body.title !== undefined && { title: body.title }),
        ...(body.description !== undefined && { description: optionalString(body.description) }),
        ...(body.status !== undefined && { status: optionalEnum(body.status, TASK_STATUSES) }),
        ...(body.priority !== undefined && { priority: optionalEnum(body.priority, PRIORITIES) }),
        ...(body.dueDate !== undefined && { dueDate: optionalDate(body.dueDate) }),
        ...(body.assigneeId !== undefined && { assigneeId: optionalString(body.assigneeId) }),
      },
    });
    return success(task);
  } catch (error) {
    return handleError(error);
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.task.delete({ where: { id } });
    return noContent();
  } catch (error) {
    return handleError(error);
  }
}
