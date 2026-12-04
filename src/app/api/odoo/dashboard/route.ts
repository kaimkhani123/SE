import { fetchOdooProjects, fetchOdooTasks, fetchOdooProjectCount, fetchOdooTaskCount } from "@/lib/odoo/queries";
import { success, handleError } from "@/lib/api-helpers";

export async function GET() {
  try {
    const [totalProjects, totalTasks, rawProjects, rawTasks] = await Promise.all([
      fetchOdooProjectCount(),
      fetchOdooTaskCount(),
      fetchOdooProjects(5, 0),
      fetchOdooTasks(undefined, 10, 0),
    ]);

    const recentProjects = Array.isArray(rawProjects) ? rawProjects : [];
    const recentTasks = Array.isArray(rawTasks) ? rawTasks : [];

    const overdueTasks = recentTasks.filter(
      (t) => t.date_deadline && t.date_deadline < new Date().toISOString().split("T")[0],
    );

    return success({
      kpis: {
        activeProjects: totalProjects,
        totalTasks,
        overdueTasks: overdueTasks.length,
      },
      recentProjects,
      recentTasks,
    });
  } catch (error) {
    return handleError(error);
  }
}
