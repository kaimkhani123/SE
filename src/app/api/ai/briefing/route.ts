import { generateDailyBriefing } from "@/lib/ai/services";
import { success, handleError } from "@/lib/api-helpers";

export async function GET() {
  try {
    const briefing = await generateDailyBriefing();
    return success({ content: briefing });
  } catch (error) {
    return handleError(error);
  }
}
