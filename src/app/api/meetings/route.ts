import { prisma } from "@/lib/prisma";
import { success, created, handleError, parseBody } from "@/lib/api-helpers";
import { requireString, optionalString } from "@/lib/validation";
import type { CreateMeetingInput } from "@/lib/types";

export async function GET() {
  try {
    const meetings = await prisma.meeting.findMany({
      include: {
        project: { select: { id: true, name: true } },
        actionItems: true,
      },
      orderBy: { date: "desc" },
    });
    return success(meetings);
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await parseBody<CreateMeetingInput>(request);
    const meeting = await prisma.meeting.create({
      data: {
        projectId: requireString(body.projectId, "projectId"),
        title: requireString(body.title, "title"),
        date: new Date(requireString(body.date, "date")),
        notes: optionalString(body.notes),
      },
      include: { project: { select: { id: true, name: true } } },
    });
    return created(meeting);
  } catch (error) {
    return handleError(error);
  }
}
