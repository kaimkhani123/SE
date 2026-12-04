import { fetchSprintData } from "@/lib/odoo/team-queries";
import { success, handleError } from "@/lib/api-helpers";

export async function GET() {
  try {
    const data = await fetchSprintData();
    return success(data);
  } catch (error) {
    return handleError(error);
  }
}
