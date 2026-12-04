import { NextRequest } from "next/server";
import { success, handleError } from "@/lib/api-helpers";
import {
  getRecentExecutions,
  getExecutionStats,
  getPendingApprovals,
  setApprovalStatus,
  updateExecutionStatus,
  getExecution,
} from "@/lib/ai/execution";

export async function GET(request: NextRequest) {
  try {
    const view = request.nextUrl.searchParams.get("view");
    const limit = Number(request.nextUrl.searchParams.get("limit") || 50);

    if (view === "stats") {
      return success(getExecutionStats());
    }

    if (view === "pending") {
      return success(getPendingApprovals());
    }

    return success(getRecentExecutions(limit));
  } catch (error) {
    return handleError(error);
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { executionId, action } = body as {
      executionId: string;
      action: "approve" | "reject";
    };

    if (!executionId || !action) {
      return new Response(
        JSON.stringify({ success: false, error: "executionId and action required" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const execution = getExecution(executionId);
    if (!execution) {
      return new Response(
        JSON.stringify({ success: false, error: "Execution not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } },
      );
    }

    if (action === "approve") {
      setApprovalStatus(executionId, "approved");
      updateExecutionStatus(executionId, "completed", execution.output ?? undefined);
    } else {
      setApprovalStatus(executionId, "rejected");
      updateExecutionStatus(executionId, "cancelled");
    }

    return success(getExecution(executionId));
  } catch (error) {
    return handleError(error);
  }
}
