import type {
  ExecutionRecord,
  ExecutionStatus,
  ToolCallRecord,
} from "./agent-types";

let executionLog: ExecutionRecord[] = [];

function generateId(): string {
  return `exec_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function createExecution(
  agentId: string,
  input: string,
  skillId: string | null = null,
  dependencies: string[] = [],
  modelUsed: string = "",
): ExecutionRecord {
  const record: ExecutionRecord = {
    id: generateId(),
    agentId,
    skillId,
    input,
    output: null,
    status: "pending",
    startedAt: new Date().toISOString(),
    completedAt: null,
    dependencies,
    approvalStatus: "not_required",
    error: null,
    toolCalls: [],
    modelUsed,
    tokensUsed: null,
  };
  executionLog.push(record);
  return record;
}

export function updateExecutionStatus(
  id: string,
  status: ExecutionStatus,
  output?: string,
  error?: string,
): ExecutionRecord | null {
  const record = executionLog.find((r) => r.id === id);
  if (!record) return null;
  record.status = status;
  if (output !== undefined) record.output = output;
  if (error !== undefined) record.error = error;
  if (status === "completed" || status === "failed" || status === "cancelled") {
    record.completedAt = new Date().toISOString();
  }
  return record;
}

export function setApprovalStatus(
  id: string,
  status: "pending" | "approved" | "rejected",
): ExecutionRecord | null {
  const record = executionLog.find((r) => r.id === id);
  if (!record) return null;
  record.approvalStatus = status;
  if (status === "pending") record.status = "awaiting_approval";
  if (status === "rejected") record.status = "cancelled";
  return record;
}

export function addToolCall(
  executionId: string,
  toolCall: ToolCallRecord,
): void {
  const record = executionLog.find((r) => r.id === executionId);
  if (record) record.toolCalls.push(toolCall);
}

export function setTokenUsage(
  executionId: string,
  input: number,
  output: number,
): void {
  const record = executionLog.find((r) => r.id === executionId);
  if (record) record.tokensUsed = { input, output };
}

export function getExecution(id: string): ExecutionRecord | null {
  return executionLog.find((r) => r.id === id) ?? null;
}

export function getExecutionsByAgent(agentId: string): ExecutionRecord[] {
  return executionLog.filter((r) => r.agentId === agentId);
}

export function getExecutionsByStatus(
  status: ExecutionStatus,
): ExecutionRecord[] {
  return executionLog.filter((r) => r.status === status);
}

export function getRecentExecutions(limit = 50): ExecutionRecord[] {
  return executionLog.slice(-limit).reverse();
}

export function getPendingApprovals(): ExecutionRecord[] {
  return executionLog.filter((r) => r.approvalStatus === "pending");
}

export function getExecutionStats(): {
  total: number;
  byStatus: Record<string, number>;
  byAgent: Record<string, number>;
  totalTokens: { input: number; output: number };
} {
  const byStatus: Record<string, number> = {};
  const byAgent: Record<string, number> = {};
  let totalInput = 0;
  let totalOutput = 0;

  for (const record of executionLog) {
    byStatus[record.status] = (byStatus[record.status] ?? 0) + 1;
    byAgent[record.agentId] = (byAgent[record.agentId] ?? 0) + 1;
    if (record.tokensUsed) {
      totalInput += record.tokensUsed.input;
      totalOutput += record.tokensUsed.output;
    }
  }

  return {
    total: executionLog.length,
    byStatus,
    byAgent,
    totalTokens: { input: totalInput, output: totalOutput },
  };
}

export function clearExecutionLog(): void {
  executionLog = [];
}
