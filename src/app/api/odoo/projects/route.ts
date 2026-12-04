import { fetchOdooProjects } from "@/lib/odoo/queries";
import { success, handleError } from "@/lib/api-helpers";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const limit = Number(request.nextUrl.searchParams.get("limit") || 50);
    const offset = Number(request.nextUrl.searchParams.get("offset") || 0);
    const projects = await fetchOdooProjects(limit, offset);
    return success(projects);
  } catch (error) {
    return handleError(error);
  }
}
