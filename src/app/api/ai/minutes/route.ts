import { generateMeetingMinutes } from "@/lib/ai/services";
import { success, handleError, parseBody } from "@/lib/api-helpers";
import { requireString } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await parseBody<{ meetingId: string }>(request);
    const minutes = await generateMeetingMinutes(requireString(body.meetingId, "meetingId"));
    return success({ content: minutes });
  } catch (error) {
    return handleError(error);
  }
}
