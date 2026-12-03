import { prisma } from "@/lib/prisma";
import { success, handleError } from "@/lib/api-helpers";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const entity = searchParams.get("entity");
    const entityId = searchParams.get("entityId");
    const take = Math.min(Number(searchParams.get("limit") || 50), 200);

    const logs = await prisma.auditLog.findMany({
      where: {
        ...(entity && { entity }),
        ...(entityId && { entityId }),
      },
      include: { user: { select: { id: true, name: true } } },
      orderBy: { createdAt: "desc" },
      take,
    });
    return success(logs);
  } catch (error) {
    return handleError(error);
  }
}
