import { fetchOverdueTasksDetailed } from "@/lib/odoo/team-queries";
import { success, handleError } from "@/lib/api-helpers";

export async function GET() {
  try {
    const tasks = await fetchOverdueTasksDetailed();
    return success({ tasks });
  } catch (error) {
    return handleError(error);
  }
}
