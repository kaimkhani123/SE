import { prisma } from "@/lib/prisma";
import { success, noContent, handleError, parseBody } from "@/lib/api-helpers";
import { optionalString, optionalEnum } from "@/lib/validation";

const PROBABILITIES = ["LOW", "MEDIUM", "HIGH"] as const;
const IMPACTS = ["LOW", "MEDIUM", "HIGH"] as const;

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await parseBody<Record<string, unknown>>(request);
    const risk = await prisma.risk.update({
      where: { id },
      data: {
        ...(body.title !== undefined && { title: String(body.title) }),
        ...(body.description !== undefined && { description: optionalString(body.description) }),
        ...(body.probability !== undefined && { probability: optionalEnum(body.probability, PROBABILITIES) }),
        ...(body.impact !== undefined && { impact: optionalEnum(body.impact, IMPACTS) }),
        ...(body.mitigation !== undefined && { mitigation: optionalString(body.mitigation) }),
        ...(body.status !== undefined && { status: String(body.status) }),
      },
    });
    return success(risk);
  } catch (error) {
    return handleError(error);
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.risk.delete({ where: { id } });
    return noContent();
  } catch (error) {
    return handleError(error);
  }
}
