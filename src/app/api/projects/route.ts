import { prisma } from "@/lib/prisma";
import { success, created, handleError, parseBody } from "@/lib/api-helpers";
import { requireString, optionalString, optionalDate, optionalEnum } from "@/lib/validation";
import type { CreateProjectInput } from "@/lib/types";

const PROJECT_STATUSES = ["PLANNING", "ACTIVE", "ON_HOLD", "COMPLETED", "CANCELLED"] as const;
const HEALTH_VALUES = ["ON_TRACK", "AT_RISK", "DELAYED"] as const;

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      include: { _count: { select: { tasks: true, risks: true } } },
      orderBy: { updatedAt: "desc" },
    });
    return success(projects);
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await parseBody<CreateProjectInput>(request);
    const project = await prisma.project.create({
      data: {
        name: requireString(body.name, "name"),
        description: optionalString(body.description),
        status: optionalEnum(body.status, PROJECT_STATUSES) ?? "PLANNING",
        health: optionalEnum(body.health, HEALTH_VALUES) ?? "ON_TRACK",
        startDate: optionalDate(body.startDate),
        endDate: optionalDate(body.endDate),
      },
    });
    return created(project);
  } catch (error) {
    return handleError(error);
  }
}
