import { fetchExecutiveDashboard, fetchYesterdayCompletions, fetchTeamActivity, fetchSupportTickets } from "@/lib/odoo/dashboard-queries";
import { success, handleError } from "@/lib/api-helpers";

export async function GET() {
  try {
    const [dashboard, completions, teamActivity, supportTickets] = await Promise.all([
      fetchExecutiveDashboard(),
      fetchYesterdayCompletions(),
      fetchTeamActivity(),
      fetchSupportTickets(),
    ]);

    return success({
      ...dashboard,
      yesterdayTasks: completions,
      teamActivity,
      supportTickets,
    });
  } catch (error) {
    return handleError(error);
  }
}
