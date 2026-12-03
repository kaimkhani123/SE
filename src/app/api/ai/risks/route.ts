import { analyzeRisks } from "@/lib/ai/services";
import { success, handleError } from "@/lib/api-helpers";

export async function GET() {
  try {
    const analysis = await analyzeRisks();
    return success({ content: analysis });
  } catch (error) {
    return handleError(error);
  }
}
