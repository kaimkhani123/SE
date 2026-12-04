import { fetchTeamWithWorkload } from "@/lib/odoo/team-queries";
import { success, handleError } from "@/lib/api-helpers";

export async function GET() {
  try {
    const team = await fetchTeamWithWorkload();
    return success({ team });
  } catch (error) {
    return handleError(error);
  }
}
