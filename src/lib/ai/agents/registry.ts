import type { AgentDefinition, SkillDefinition } from "../agent-types";

const agents = new Map<string, AgentDefinition>();
const skills = new Map<string, SkillDefinition>();

export function registerAgent(agent: AgentDefinition): void {
  agents.set(agent.id, agent);
}

export function registerSkill(skill: SkillDefinition): void {
  skills.set(skill.id, skill);
}

export function getAgent(id: string): AgentDefinition | undefined {
  return agents.get(id);
}

export function getSkill(id: string): SkillDefinition | undefined {
  return skills.get(id);
}

export function getAllAgents(): AgentDefinition[] {
  return Array.from(agents.values());
}

export function getAllSkills(): SkillDefinition[] {
  return Array.from(skills.values());
}

export function getEnabledAgents(): AgentDefinition[] {
  return Array.from(agents.values()).filter((a) => a.enabled);
}

export function getAgentsBySkill(skillId: string): AgentDefinition[] {
  return Array.from(agents.values()).filter((a) => a.skills.includes(skillId));
}

export function setAgentEnabled(id: string, enabled: boolean): boolean {
  const agent = agents.get(id);
  if (!agent) return false;
  agent.enabled = enabled;
  return true;
}

export function getAgentStats(): {
  total: number;
  enabled: number;
  byModel: Record<string, number>;
  byApprovalLevel: Record<string, number>;
} {
  const all = Array.from(agents.values());
  const byModel: Record<string, number> = {};
  const byApprovalLevel: Record<string, number> = {};

  for (const agent of all) {
    byModel[agent.modelTier] = (byModel[agent.modelTier] ?? 0) + 1;
    byApprovalLevel[agent.approvalLevel] =
      (byApprovalLevel[agent.approvalLevel] ?? 0) + 1;
  }

  return {
    total: all.length,
    enabled: all.filter((a) => a.enabled).length,
    byModel,
    byApprovalLevel,
  };
}
