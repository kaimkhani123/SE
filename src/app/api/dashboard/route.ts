import { prisma } from "@/lib/prisma";
import { success, handleError } from "@/lib/api-helpers";

export async function GET() {
  try {
    const [
      projectCount,
      activeProjects,
      taskCount,
      overdueTasks,
      pendingApprovals,
      openRisks,
      upcomingMeetings,
      recentActivity,
    ] = await Promise.all([
      prisma.project.count(),
      prisma.project.count({ where: { status: "ACTIVE" } }),
      prisma.task.count(),
      prisma.task.count({
        where: { status: { not: "DONE" }, dueDate: { lt: new Date() } },
      }),
      prisma.approvalRequest.count({ where: { status: "PENDING" } }),
      prisma.risk.count({ where: { status: "open" } }),
      prisma.meeting.findMany({
        where: { date: { gte: new Date() } },
        include: { project: { select: { name: true } } },
        orderBy: { date: "asc" },
        take: 5,
      }),
      prisma.auditLog.findMany({
        include: { user: { select: { name: true } } },
        orderBy: { createdAt: "desc" },
        take: 10,
      }),
    ]);

    const recentProjects = await prisma.project.findMany({
      include: { _count: { select: { tasks: true } } },
      orderBy: { updatedAt: "desc" },
      take: 5,
    });

    return success({
      kpis: {
        activeProjects,
        totalProjects: projectCount,
        totalTasks: taskCount,
        overdueTasks,
        pendingApprovals,
        openRisks,
      },
      recentProjects,
      upcomingMeetings,
      recentActivity,
    });
  } catch (error) {
    return handleError(error);
  }
}
