import { prisma } from "@/lib/prisma";
import { success, created, handleError, parseBody } from "@/lib/api-helpers";
import { requireString } from "@/lib/validation";
import type { CreateApprovalInput } from "@/lib/types";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const status = request.nextUrl.searchParams.get("status");
    const approvals = await prisma.approvalRequest.findMany({
      where: { ...(status && { status: status as "PENDING" | "APPROVED" | "REJECTED" }) },
      include: {
        requester: { select: { id: true, name: true } },
        decider: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return success(approvals);
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await parseBody<CreateApprovalInput>(request);
    const approval = await prisma.approvalRequest.create({
      data: {
        type: requireString(body.type, "type"),
        description: requireString(body.description, "description"),
        requesterId: "system",
      },
    });
    return created(approval);
  } catch (error) {
    return handleError(error);
  }
}
