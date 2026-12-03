import { prisma } from "@/lib/prisma";
import { success, created, handleError, parseBody } from "@/lib/api-helpers";
import { requireString } from "@/lib/validation";
import type { CreateTeamInput } from "@/lib/types";

export async function GET() {
  try {
    const teams = await prisma.team.findMany({
      include: {
        members: { include: { user: { select: { id: true, name: true, email: true, role: true } } } },
        _count: { select: { members: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return success(teams);
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await parseBody<CreateTeamInput>(request);
    const team = await prisma.team.create({
      data: {
        name: requireString(body.name, "name"),
        ...(body.members && {
          members: {
            create: body.members.map((m) => ({
              userId: m.userId,
              role: m.role ?? "member",
            })),
          },
        }),
      },
      include: {
        members: { include: { user: { select: { id: true, name: true, email: true } } } },
      },
    });
    return created(team);
  } catch (error) {
    return handleError(error);
  }
}
