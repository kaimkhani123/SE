import { prisma } from "@/lib/prisma";
import { callClaude, isAIConfigured } from "./client";
import { SYSTEM_PROMPTS } from "./prompts";

export async function generateDailyBriefing(): Promise<string> {
  if (!isAIConfigured()) {
    return "**AI not configured.** Add ANTHROPIC_API_KEY to your .env file to enable AI-powered briefings.";
  }

  const [projects, overdueTasks, pendingApprovals, openRisks] = await Promise.all([
    prisma.project.findMany({
      where: { status: "ACTIVE" },
      include: { _count: { select: { tasks: true, risks: true } } },
    }),
    prisma.task.findMany({
      where: { status: { not: "DONE" }, dueDate: { lt: new Date() } },
      include: { assignee: { select: { name: true } }, project: { select: { name: true } } },
    }),
    prisma.approvalRequest.findMany({ where: { status: "PENDING" } }),
    prisma.risk.findMany({ where: { status: "open" } }),
  ]);

  const context = JSON.stringify({ projects, overdueTasks, pendingApprovals, openRisks }, null, 2);
  return callClaude(SYSTEM_PROMPTS.pmBriefing, [{ role: "user", content: `Project data:\n${context}` }], "default");
}

export async function generateMeetingMinutes(meetingId: string): Promise<string> {
  if (!isAIConfigured()) {
    return "**AI not configured.** Add ANTHROPIC_API_KEY to enable AI meeting minutes.";
  }

  const meeting = await prisma.meeting.findUniqueOrThrow({
    where: { id: meetingId },
    include: { project: { select: { name: true } } },
  });

  if (!meeting.notes) return "No meeting notes provided to generate minutes from.";

  return callClaude(
    SYSTEM_PROMPTS.meetingMinutes,
    [{ role: "user", content: `Meeting: ${meeting.title}\nDate: ${meeting.date.toISOString()}\nProject: ${meeting.project.name}\n\nNotes/Transcript:\n${meeting.notes}` }],
    "default",
  );
}

export async function generateWeeklyReport(): Promise<string> {
  if (!isAIConfigured()) {
    return "**AI not configured.** Add ANTHROPIC_API_KEY to enable AI reports.";
  }

  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

  const [projects, completedTasks, inProgressTasks, risks] = await Promise.all([
    prisma.project.findMany({ include: { _count: { select: { tasks: true } } } }),
    prisma.task.findMany({ where: { status: "DONE", updatedAt: { gte: oneWeekAgo } } }),
    prisma.task.findMany({ where: { status: "IN_PROGRESS" } }),
    prisma.risk.findMany({ where: { status: "open" } }),
  ]);

  const context = JSON.stringify({ projects, completedTasks, inProgressTasks, risks }, null, 2);
  return callClaude(SYSTEM_PROMPTS.weeklyReport, [{ role: "user", content: `Project data:\n${context}` }], "default");
}

export async function analyzeRisks(): Promise<string> {
  if (!isAIConfigured()) {
    return "**AI not configured.** Add ANTHROPIC_API_KEY to enable risk analysis.";
  }

  const risks = await prisma.risk.findMany({
    include: { project: { select: { name: true } } },
  });

  if (risks.length === 0) return "No risks registered. Add risks to get AI analysis.";

  return callClaude(
    SYSTEM_PROMPTS.riskAnalysis,
    [{ role: "user", content: `Current risks:\n${JSON.stringify(risks, null, 2)}` }],
    "default",
  );
}
