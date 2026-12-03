import { prisma } from "@/lib/prisma";
import { success, created, handleError, parseBody } from "@/lib/api-helpers";
import { requireString, optionalString, optionalEnum } from "@/lib/validation";
import type { CreateRiskInput } from "@/lib/types";
import { NextRequest } from "next/server";

const PROBABILITIES = ["LOW", "MEDIUM", "HIGH"] as const;
const IMPACTS = ["LOW", "MEDIUM", "HIGH"] as const;

export async function GET(request: NextRequest) {
  try {
    const projectId = request.nextUrl.searchParams.get("projectId");
    const risks = await prisma.risk.findMany({
      where: { ...(projectId && { projectId }) },
      include: { project: { select: { id: true, name: true } } },
      orderBy: { createdAt: "desc" },
    });
    return success(risks);
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await parseBody<CreateRiskInput>(request);
    const risk = await prisma.risk.create({
      data: {
        projectId: requireString(body.projectId, "projectId"),
        title: requireString(body.title, "title"),
        description: optionalString(body.description),
        probability: optionalEnum(body.probability, PROBABILITIES) ?? "MEDIUM",
        impact: optionalEnum(body.impact, IMPACTS) ?? "MEDIUM",
        mitigation: optionalString(body.mitigation),
      },
    });
    return created(risk);
  } catch (error) {
    return handleError(error);
  }
}
