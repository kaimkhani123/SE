import { callClaude, isAIConfigured } from "./client";
import { getModelForTier } from "./model-router";
import {
  createExecution,
  updateExecutionStatus,
  setApprovalStatus,
  setTokenUsage,
} from "./execution";
import { getAgent, getEnabledAgents, getSkill, getAllSkills } from "./agents/registry";
import { initializeAgents } from "./agents/definitions";
import { initializeSkills } from "./agents/skill-definitions";
import type {
  AgentDefinition,
  AgentOutput,
  ApprovalLevel,
  OrchestratorContext,
  OrchestrationPlan,
  OrchestrationStep,
} from "./agent-types";

let initialized = false;

function ensureInitialized(): void {
  if (initialized) return;
  initializeAgents();
  initializeSkills();
  initialized = true;
}

function generateId(): string {
  return `plan_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function classifyRequest(request: string): {
  agentIds: string[];
  parallel: boolean;
  approvalLevel: ApprovalLevel;
} {
  const lower = request.toLowerCase();

  if (lower.includes("proposal") || lower.includes("project plan") || lower.includes("sow")) {
    return {
      agentIds: ["project-planning", "risk-delivery", "quality-assurance"],
      parallel: false,
      approvalLevel: "prepare",
    };
  }

  if (lower.includes("sprint") && (lower.includes("plan") || lower.includes("start"))) {
    return {
      agentIds: ["odoo-integration", "team-resource", "risk-delivery", "sprint-planning", "quality-assurance"],
      parallel: false,
      approvalLevel: "prepare",
    };
  }

  if (lower.includes("standup") || lower.includes("daily")) {
    return {
      agentIds: ["daily-standup"],
      parallel: false,
      approvalLevel: "read",
    };
  }

  if (lower.includes("risk") || lower.includes("health") || lower.includes("overdue")) {
    return {
      agentIds: ["odoo-integration", "risk-delivery"],
      parallel: false,
      approvalLevel: "read",
    };
  }

  if (lower.includes("report") || lower.includes("summary") || lower.includes("analytics")) {
    return {
      agentIds: ["odoo-integration", "reporting"],
      parallel: false,
      approvalLevel: "read",
    };
  }

  if (lower.includes("task") && (lower.includes("create") || lower.includes("add") || lower.includes("new"))) {
    return {
      agentIds: ["task-intelligence"],
      parallel: false,
      approvalLevel: "prepare",
    };
  }

  if (lower.includes("workload") || lower.includes("capacity") || lower.includes("resource")) {
    return {
      agentIds: ["odoo-integration", "team-resource"],
      parallel: false,
      approvalLevel: "read",
    };
  }

  if (lower.includes("email") || lower.includes("follow") || lower.includes("client") || lower.includes("communication")) {
    return {
      agentIds: ["communication"],
      parallel: false,
      approvalLevel: "prepare",
    };
  }

  if (lower.includes("sync") || lower.includes("odoo")) {
    return {
      agentIds: ["odoo-integration"],
      parallel: false,
      approvalLevel: "read",
    };
  }

  return {
    agentIds: ["orchestrator"],
    parallel: false,
    approvalLevel: "read",
  };
}

export function createPlan(context: OrchestratorContext): OrchestrationPlan {
  ensureInitialized();
  const classification = classifyRequest(context.request);

  const steps: OrchestrationStep[] = classification.agentIds.map(
    (agentId, index) => {
      const agent = getAgent(agentId);
      const dependencies = index > 0 && !classification.parallel
        ? [classification.agentIds[index - 1]]
        : [];

      return {
        id: `step_${index}`,
        agentId,
        skillId: agent?.skills[0] ?? null,
        task: context.request,
        dependencies,
        parallel: classification.parallel,
        approvalLevel: agent?.approvalLevel ?? "read",
        status: "pending",
        result: null,
      };
    },
  );

  return {
    id: generateId(),
    request: context.request,
    steps,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
}

function buildAgentPrompt(
  agent: AgentDefinition,
  request: string,
  context: OrchestratorContext,
  priorResults: string[],
): string {
  const skill = agent.skills[0] ? getSkill(agent.skills[0]) : null;

  let prompt = `You are the ${agent.name} for DeliveryPilot PMO.\n`;
  prompt += `Role: ${agent.description}\n\n`;
  prompt += `Scope: ${agent.scope.join("; ")}\n`;
  prompt += `Restrictions: ${agent.restrictions.join("; ")}\n\n`;

  if (skill) {
    prompt += `Active Skill: ${skill.name}\n`;
    prompt += `Procedure:\n${skill.procedure.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n`;
    prompt += `Validation: ${skill.validationRules.join("; ")}\n\n`;
  }

  if (priorResults.length > 0) {
    prompt += `Previous agent results:\n${priorResults.join("\n---\n")}\n\n`;
  }

  if (context.projectId) {
    prompt += `Project ID: ${context.projectId}\n`;
  }

  prompt += `\nProvide structured, actionable output. Flag items that require PM approval. Be specific and data-driven.`;

  return prompt;
}

export async function executeStep(
  step: OrchestrationStep,
  context: OrchestratorContext,
  priorResults: string[],
): Promise<AgentOutput> {
  ensureInitialized();
  const agent = getAgent(step.agentId);
  if (!agent) {
    throw new Error(`Agent not found: ${step.agentId}`);
  }

  if (!agent.enabled) {
    throw new Error(`Agent disabled: ${step.agentId}`);
  }

  const model = getModelForTier(agent.modelTier);
  const execution = createExecution(
    step.agentId,
    context.request,
    step.skillId,
    step.dependencies,
    model.apiId,
  );

  updateExecutionStatus(execution.id, "in_progress");

  if (!isAIConfigured()) {
    const output: AgentOutput = {
      agentId: step.agentId,
      content: `[${agent.name}] AI not configured. Add ANTHROPIC_API_KEY to enable this agent.`,
      confidence: "low",
      requiresApproval: false,
      suggestedActions: [],
    };
    updateExecutionStatus(execution.id, "completed", output.content);
    return output;
  }

  const systemPrompt = buildAgentPrompt(agent, context.request, context, priorResults);

  try {
    const result = await callClaude(
      systemPrompt,
      [{ role: "user", content: context.request }],
      agent.modelTier,
    );

    const requiresApproval = step.approvalLevel === "execute" ||
      (step.approvalLevel === "prepare" && result.toLowerCase().includes("approval"));

    const output: AgentOutput = {
      agentId: step.agentId,
      content: result,
      confidence: "high",
      requiresApproval,
      suggestedActions: [],
    };

    if (requiresApproval) {
      setApprovalStatus(execution.id, "pending");
    } else {
      updateExecutionStatus(execution.id, "completed", result);
    }

    return output;
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : "Unknown error";
    updateExecutionStatus(execution.id, "failed", undefined, errorMsg);
    return {
      agentId: step.agentId,
      content: `[${agent.name}] Error: ${errorMsg}`,
      confidence: "low",
      requiresApproval: false,
      suggestedActions: [],
    };
  }
}

export async function executePlan(
  plan: OrchestrationPlan,
  context: OrchestratorContext,
): Promise<AgentOutput[]> {
  ensureInitialized();
  const results: AgentOutput[] = [];
  const priorResults: string[] = [];

  plan.status = "in_progress";

  for (const step of plan.steps) {
    const completedDeps = step.dependencies.every((dep) =>
      plan.steps.find((s) => s.agentId === dep)?.status === "completed",
    );

    if (!completedDeps && step.dependencies.length > 0) {
      step.status = "waiting_dependency";
      continue;
    }

    step.status = "in_progress";
    const output = await executeStep(step, context, priorResults);
    results.push(output);
    priorResults.push(`[${step.agentId}]: ${output.content}`);
    step.result = output.content;
    step.status = output.requiresApproval ? "awaiting_approval" : "completed";
  }

  const allCompleted = plan.steps.every(
    (s) => s.status === "completed" || s.status === "awaiting_approval",
  );
  plan.status = allCompleted ? "completed" : "in_progress";

  return results;
}

export async function orchestrate(
  context: OrchestratorContext,
): Promise<{
  plan: OrchestrationPlan;
  results: AgentOutput[];
  summary: string;
}> {
  const plan = createPlan(context);
  const results = await executePlan(plan, context);

  const agentSummaries = results
    .map((r) => `**${getAgent(r.agentId)?.name ?? r.agentId}**: ${r.content.slice(0, 200)}...`)
    .join("\n\n");

  const pendingApprovals = results.filter((r) => r.requiresApproval);
  const approvalNote = pendingApprovals.length > 0
    ? `\n\n**Pending Approvals (${pendingApprovals.length}):** ${pendingApprovals.map((r) => getAgent(r.agentId)?.name).join(", ")}`
    : "";

  return {
    plan,
    results,
    summary: `Orchestration complete. ${results.length} agent(s) executed.\n\n${agentSummaries}${approvalNote}`,
  };
}

export function getAgentSummary(): {
  agents: { id: string; name: string; enabled: boolean; model: string; skills: string[]; approvalLevel: string }[];
  skills: { id: string; name: string; approvalRequired: boolean }[];
} {
  ensureInitialized();
  const agents = getEnabledAgents().map((a) => ({
    id: a.id,
    name: a.name,
    enabled: a.enabled,
    model: getModelForTier(a.modelTier).displayName,
    skills: a.skills,
    approvalLevel: a.approvalLevel,
  }));

  const skills = getAllSkills().map((s: { id: string; name: string; approvalRequired: boolean }) => ({
    id: s.id,
    name: s.name,
    approvalRequired: s.approvalRequired,
  }));

  return { agents, skills };
}
