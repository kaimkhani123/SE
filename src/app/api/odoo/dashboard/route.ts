import {
  fetchExecutiveDashboard,
  fetchYesterdayCompletions,
  fetchTeamActivity,
  fetchSupportTickets,
  fetchProjectStatuses,
  fetchUpcomingMilestones,
  generateAIInsights,
} from "@/lib/odoo/dashboard-queries";
import { success, handleError } from "@/lib/api-helpers";

export async function GET() {
  try {
    const [dashboard, completions, teamActivity, supportTickets, projects, milestones] =
      await Promise.all([
        fetchExecutiveDashboard(),
        fetchYesterdayCompletions(),
        fetchTeamActivity(),
        fetchSupportTickets(),
        fetchProjectStatuses(),
        fetchUpcomingMilestones(),
      ]);

    const aiInsights = generateAIInsights(
      dashboard.kpis,
      dashboard.alerts,
      dashboard.pipeline,
      teamActivity,
      milestones,
    );

    return success({
      ...dashboard,
      yesterdayTasks: completions,
      teamActivity,
      supportTickets,
      projects,
      milestones,
      aiInsights,
    });
  } catch (error) {
    return handleError(error);
  }
}
