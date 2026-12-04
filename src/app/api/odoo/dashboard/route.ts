import { fetchExecutiveDashboard, fetchYesterdayCompletions, fetchTeamMembers } from "@/lib/odoo/dashboard-queries";
import { success, handleError } from "@/lib/api-helpers";

export async function GET() {
  try {
    const [dashboard, completions, team] = await Promise.all([
      fetchExecutiveDashboard(),
      fetchYesterdayCompletions(),
      fetchTeamMembers(),
    ]);

    return success({
      ...dashboard,
      yesterdayTasks: completions,
      team,
    });
  } catch (error) {
    return handleError(error);
  }
}
