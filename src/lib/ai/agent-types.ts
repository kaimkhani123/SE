export type ModelTier = "lightweight" | "default" | "complex";

export type ApprovalLevel = "read" | "prepare" | "execute";

export type ExecutionStatus =
  | "pending"
  | "assigned"
  | "in_progress"
  | "waiting_dependency"
  | "awaiting_approval"
  | "completed"
  | "failed"
  | "cancelled";

export interface AgentDefinition {
  id: string;
  name: string;
  description: string;
  modelTier: ModelTier;
  skills: string[];
  approvalLevel: ApprovalLevel;
  enabled: boolean;
  scope: string[];
  restrictions: string[];
}

export interface SkillDefinition {
  id: string;
  name: string;
  description: string;
  whenToUse: string;
  requiredInputs: string[];
  outputFormat: string;
  approvalRequired: boolean;
  procedure: string[];
  validationRules: string[];
}

export interface ExecutionRecord {
  id: string;
  agentId: string;
  skillId: string | null;
  input: string;
  output: string | null;
  status: ExecutionStatus;
  startedAt: string;
  completedAt: string | null;
  dependencies: string[];
  approvalStatus: "not_required" | "pending" | "approved" | "rejected";
  error: string | null;
  toolCalls: ToolCallRecord[];
  modelUsed: string;
  tokensUsed: { input: number; output: number } | null;
}

export interface ToolCallRecord {
  tool: string;
  input: string;
  output: string;
  timestamp: string;
}

export interface OrchestrationPlan {
  id: string;
  request: string;
  steps: OrchestrationStep[];
  status: ExecutionStatus;
  createdAt: string;
}

export interface OrchestrationStep {
  id: string;
  agentId: string;
  skillId: string | null;
  task: string;
  dependencies: string[];
  parallel: boolean;
  approvalLevel: ApprovalLevel;
  status: ExecutionStatus;
  result: string | null;
}

export interface AgentOutput {
  agentId: string;
  content: string;
  confidence: "high" | "medium" | "low";
  requiresApproval: boolean;
  suggestedActions: SuggestedAction[];
}

export interface SuggestedAction {
  action: string;
  description: string;
  approvalLevel: ApprovalLevel;
  target: string;
}

export interface OrchestratorContext {
  request: string;
  projectId?: number;
  taskId?: number;
  sprintId?: string;
  additionalContext?: Record<string, unknown>;
}
