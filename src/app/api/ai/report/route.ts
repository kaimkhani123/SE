import { generateWeeklyReport } from "@/lib/ai/services";
import { success, handleError } from "@/lib/api-helpers";

export async function GET() {
  try {
    const report = await generateWeeklyReport();
    return success({ content: report });
  } catch (error) {
    return handleError(error);
  }
}
