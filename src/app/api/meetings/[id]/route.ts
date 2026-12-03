import { prisma } from "@/lib/prisma";
import { success, noContent, handleError, parseBody } from "@/lib/api-helpers";
import { optionalString } from "@/lib/validation";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const meeting = await prisma.meeting.findUniqueOrThrow({
      where: { id },
      include: {
        project: { select: { id: true, name: true } },
        actionItems: true,
      },
    });
    return success(meeting);
  } catch (error) {
    return handleError(error);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await parseBody<{ notes?: string; minutes?: string }>(request);
    const meeting = await prisma.meeting.update({
      where: { id },
      data: {
        ...(body.notes !== undefined && { notes: optionalString(body.notes) }),
        ...(body.minutes !== undefined && { minutes: optionalString(body.minutes) }),
      },
    });
    return success(meeting);
  } catch (error) {
    return handleError(error);
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.meeting.delete({ where: { id } });
    return noContent();
  } catch (error) {
    return handleError(error);
  }
}
