import type { ModelTier } from "./agent-types";

interface ModelConfig {
  apiId: string;
  displayName: string;
  tier: ModelTier;
  maxTokens: number;
  costPerInputToken: number;
  costPerOutputToken: number;
}

const MODELS: Record<ModelTier, ModelConfig> = {
  lightweight: {
    apiId: "claude-haiku-5-5",
    displayName: "Claude Haiku 5.5",
    tier: "lightweight",
    maxTokens: 4096,
    costPerInputToken: 0.00025,
    costPerOutputToken: 0.00125,
  },
  default: {
    apiId: "claude-sonnet-5-5",
    displayName: "Claude Sonnet 5.5",
    tier: "default",
    maxTokens: 8192,
    costPerInputToken: 0.003,
    costPerOutputToken: 0.015,
  },
  complex: {
    apiId: "claude-opus-5-5",
    displayName: "Claude Opus 5.5",
    tier: "complex",
    maxTokens: 8192,
    costPerInputToken: 0.015,
    costPerOutputToken: 0.075,
  },
};

type TaskCategory =
  | "classification"
  | "extraction"
  | "summarization"
  | "analysis"
  | "planning"
  | "architecture"
  | "security"
  | "communication"
  | "reporting"
  | "orchestration";

const TASK_MODEL_MAP: Record<TaskCategory, ModelTier> = {
  classification: "lightweight",
  extraction: "lightweight",
  summarization: "lightweight",
  analysis: "default",
  planning: "default",
  reporting: "default",
  communication: "default",
  architecture: "complex",
  security: "complex",
  orchestration: "default",
};

export function getModelForTier(tier: ModelTier): ModelConfig {
  return MODELS[tier];
}

export function getModelForTask(category: TaskCategory): ModelConfig {
  return MODELS[TASK_MODEL_MAP[category]];
}

export function getModelApiId(tier: ModelTier): string {
  return MODELS[tier].apiId;
}

export function getAllModels(): ModelConfig[] {
  return Object.values(MODELS);
}

export function estimateCost(
  tier: ModelTier,
  inputTokens: number,
  outputTokens: number,
): number {
  const model = MODELS[tier];
  return (
    inputTokens * model.costPerInputToken +
    outputTokens * model.costPerOutputToken
  );
}

export { type ModelConfig, type TaskCategory };
