import { NextRequest } from "next/server";
import { success, handleError } from "@/lib/api-helpers";
import { getAgentSummary } from "@/lib/ai/orchestrator";
import { setAgentEnabled, getAgentStats, getAgent } from "@/lib/ai/agents/registry";
import { initializeAgents } from "@/lib/ai/agents/definitions";
import { initializeSkills } from "@/lib/ai/agents/skill-definitions";

let initialized = false;
function ensureInit() {
  if (initialized) return;
  initializeAgents();
  initializeSkills();
  initialized = true;
}

export async function GET() {
  try {
    ensureInit();
    const summary = getAgentSummary();
    const stats = getAgentStats();
    return success({ ...summary, stats });
  } catch (error) {
    return handleError(error);
  }
}

export async function PATCH(request: NextRequest) {
  try {
    ensureInit();
    const body = await request.json();
    const { agentId, enabled } = body as { agentId: string; enabled: boolean };

    if (!agentId || typeof enabled !== "boolean") {
      return new Response(
        JSON.stringify({ success: false, error: "agentId and enabled required" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const agent = getAgent(agentId);
    if (!agent) {
      return new Response(
        JSON.stringify({ success: false, error: `Agent not found: ${agentId}` }),
        { status: 404, headers: { "Content-Type": "application/json" } },
      );
    }

    setAgentEnabled(agentId, enabled);
    return success({ agentId, enabled });
  } catch (error) {
    return handleError(error);
  }
}
