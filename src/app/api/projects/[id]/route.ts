import { prisma } from "@/lib/prisma";
import { success, noContent, handleError, parseBody } from "@/lib/api-helpers";
import { optionalString, optionalDate, optionalEnum, clampInt } from "@/lib/validation";
import type { UpdateProjectInput } from "@/lib/types";

const PROJECT_STATUSES = ["PLANNING", "ACTIVE", "ON_HOLD", "COMPLETED", "CANCELLED"] as const;
const HEALTH_VALUES = ["ON_TRACK", "AT_RISK", "DELAYED"] as const;

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const project = await prisma.project.findUniqueOrThrow({
      where: { id },
      include: {
        tasks: { orderBy: { createdAt: "desc" } },
        risks: true,
        meetings: { orderBy: { date: "desc" } },
        milestones: { orderBy: { targetDate: "asc" } },
        _count: { select: { tasks: true, risks: true } },
      },
    });
    return success(project);
  } catch (error) {
    return handleError(error);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await parseBody<UpdateProjectInput>(request);
    const project = await prisma.project.update({
      where: { id },
      data: {
        ...(body.name !== undefined && { name: body.name }),
        ...(body.description !== undefined && { description: optionalString(body.description) }),
        ...(body.status !== undefined && { status: optionalEnum(body.status, PROJECT_STATUSES) }),
        ...(body.health !== undefined && { health: optionalEnum(body.health, HEALTH_VALUES) }),
        ...(body.startDate !== undefined && { startDate: optionalDate(body.startDate) }),
        ...(body.endDate !== undefined && { endDate: optionalDate(body.endDate) }),
        ...(body.progress !== undefined && { progress: clampInt(body.progress, 0, 100) }),
      },
    });
    return success(project);
  } catch (error) {
    return handleError(error);
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.project.delete({ where: { id } });
    return noContent();
  } catch (error) {
    return handleError(error);
  }
}
