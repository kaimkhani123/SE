import { NextRequest } from "next/server";
import { success, handleError } from "@/lib/api-helpers";
import { orchestrate, createPlan } from "@/lib/ai/orchestrator";
import type { OrchestratorContext } from "@/lib/ai/agent-types";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as OrchestratorContext;

    if (!body.request) {
      return new Response(
        JSON.stringify({ success: false, error: "request field is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const result = await orchestrate(body);
    return success(result);
  } catch (error) {
    return handleError(error);
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = (await request.json()) as OrchestratorContext;

    if (!body.request) {
      return new Response(
        JSON.stringify({ success: false, error: "request field is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const plan = createPlan(body);
    return success(plan);
  } catch (error) {
    return handleError(error);
  }
}
