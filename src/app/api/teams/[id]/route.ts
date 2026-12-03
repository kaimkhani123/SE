import { prisma } from "@/lib/prisma";
import { success, noContent, handleError, parseBody } from "@/lib/api-helpers";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const team = await prisma.team.findUniqueOrThrow({
      where: { id },
      include: {
        members: { include: { user: { select: { id: true, name: true, email: true, role: true } } } },
      },
    });
    return success(team);
  } catch (error) {
    return handleError(error);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await parseBody<{ name?: string }>(request);
    const team = await prisma.team.update({
      where: { id },
      data: { ...(body.name && { name: body.name }) },
    });
    return success(team);
  } catch (error) {
    return handleError(error);
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.team.delete({ where: { id } });
    return noContent();
  } catch (error) {
    return handleError(error);
  }
}
