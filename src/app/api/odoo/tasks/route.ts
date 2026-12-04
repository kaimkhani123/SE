import { fetchOdooTasks } from "@/lib/odoo/queries";
import { success, handleError } from "@/lib/api-helpers";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const projectId = request.nextUrl.searchParams.get("projectId");
    const limit = Number(request.nextUrl.searchParams.get("limit") || 50);
    const offset = Number(request.nextUrl.searchParams.get("offset") || 0);
    const tasks = await fetchOdooTasks(
      projectId ? Number(projectId) : undefined,
      limit,
      offset,
    );
    return success(tasks);
  } catch (error) {
    return handleError(error);
  }
}
