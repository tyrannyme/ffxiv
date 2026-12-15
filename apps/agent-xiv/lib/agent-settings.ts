export const AGENT_MODELS = [
  {
    description: "Fast, efficient everyday model",
    id: "gpt-5.6-luna",
    label: "GPT-5.6-Luna",
    provider: "openai",
    providerLabel: "OpenAI",
  },
  {
    description: "Balanced general-purpose model",
    id: "gpt-5.6-terra",
    label: "GPT-5.6-Terra",
    provider: "openai",
    providerLabel: "OpenAI",
  },
  {
    description: "Most capable model",
    id: "gpt-5.6-sol",
    label: "GPT-5.6-Sol",
    provider: "openai",
    providerLabel: "OpenAI",
  },
] as const;

export const AGENT_REASONING_LEVELS = ["low", "medium", "high", "xhigh"] as const;

export type AgentModelId = (typeof AGENT_MODELS)[number]["id"];
export type AgentReasoningLevel = (typeof AGENT_REASONING_LEVELS)[number];

export const AGENT_REASONING_LABELS: Readonly<Record<AgentReasoningLevel, string>> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  xhigh: "Extra High",
};

export type AgentSettings = {
  model: AgentModelId;
  reasoning: AgentReasoningLevel;
};

export const DEFAULT_AGENT_SETTINGS = {
  model: "gpt-5.6-luna",
  reasoning: "medium",
} as const satisfies AgentSettings;

export const AGENT_CONTEXT_WINDOW_TOKENS = 200_000;

export const AGENT_MODEL_HEADER = "x-agent-xiv-model";
export const AGENT_REASONING_HEADER = "x-agent-xiv-reasoning";
export const AGENT_MODEL_ATTRIBUTE = "agent-xiv:model";
export const AGENT_REASONING_ATTRIBUTE = "agent-xiv:reasoning";

export function isAgentModelId(value: unknown): value is AgentModelId {
  return AGENT_MODELS.some((model) => model.id === value);
}

export function isAgentReasoningLevel(value: unknown): value is AgentReasoningLevel {
  return AGENT_REASONING_LEVELS.some((level) => level === value);
}

export function readAgentSettings(input: { model?: unknown; reasoning?: unknown }): AgentSettings {
  return {
    model: isAgentModelId(input.model) ? input.model : DEFAULT_AGENT_SETTINGS.model,
    reasoning: isAgentReasoningLevel(input.reasoning)
      ? input.reasoning
      : DEFAULT_AGENT_SETTINGS.reasoning,
  };
}

export function agentSettingsHeaders(settings: AgentSettings) {
  return {
    [AGENT_MODEL_HEADER]: settings.model,
    [AGENT_REASONING_HEADER]: settings.reasoning,
  };
}
