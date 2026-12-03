import { prisma } from "@/lib/prisma";
import { success, handleError, parseBody } from "@/lib/api-helpers";
import { requireEnum, optionalString } from "@/lib/validation";

const DECISIONS = ["APPROVED", "REJECTED"] as const;

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await parseBody<{ status: string; reason?: string }>(request);
    const approval = await prisma.approvalRequest.update({
      where: { id },
      data: {
        status: requireEnum(body.status, DECISIONS, "status"),
        reason: optionalString(body.reason),
        deciderId: "system",
        decidedAt: new Date(),
      },
    });
    return success(approval);
  } catch (error) {
    return handleError(error);
  }
}
