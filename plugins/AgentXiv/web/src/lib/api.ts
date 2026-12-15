/** What the plugin sends. `Chats/ChatService.cs` writes these. */

export type Chat = {
  id: string;
  title: string;
  icon: string | null;
  pinned: boolean;
  model: string;
  reasoning: Reasoning;
  createdAt: string;
  updatedAt: string;
};

export type TextPart = { type: "text" | "reasoning"; text: string };
export type FilePart = {
  type: "file";
  filename: string;
  mediaType: string;
  size: number;
  url: string;
};
export type ToolPart = {
  type: "dynamic-tool";
  toolCallId: string;
  toolName: string;
  state: "input-available" | "output-available" | "output-error";
  input?: unknown;
  output?: unknown;
  errorText?: string;
  /** What a tool photographed, such as the game. */
  picture?: string;
};
export type MessagePart = TextPart | FilePart | ToolPart;

export type Message = {
  id: string;
  role: "user" | "assistant";
  parts: MessagePart[];
  createdAt: string;
  /** Only answers have the rest. */
  state?: "running" | "done" | "steered" | "stopped" | "failed";
  finishedAt?: string;
  problem?: Problem;
  /** The pages that the answer is based on. */
  sources?: Source[];
  usage?: Usage;
  /** The model no longer sees this message or the ones above it, only a summary. */
  summary?: true;
};

export type Source = { url: string; title: string };

export type Usage = {
  inputTokens: number;
  cachedTokens: number;
  outputTokens: number;
  contextTokens: number;
};

export type Problem = {
  problem:
    | "Failed"
    | "SignedOut"
    | "PlanNotAllowed"
    | "NotEligible"
    | "LimitReached"
    | "Unavailable"
    | "NoConnection";
  code?: string | null;
  requestId?: string | null;
};

export type Account = {
  signedIn: boolean;
  canUsePlan: boolean;
  email: string | null;
};

export type Model = {
  id: string;
  name: string;
  /** What OpenAI says it is good for. */
  description: string | null;
  /** For everyday questions, quick and light on the plan. */
  isDefault: boolean;
  isOlder: boolean;
  reasoning: Reasoning[];
  defaultReasoning: Reasoning;
  contextTokens: number;
};

export const REASONING_LABELS = {
  low: "Low",
  medium: "Medium",
  high: "High",
  xhigh: "Extra High",
  max: "Max",
} as const;
export type Reasoning = keyof typeof REASONING_LABELS;

/** The wanted choice, or the account's default when the model is gone. The plugin decides the same. */
export function checkSettings(models: readonly Model[], wanted: AgentSettings): AgentSettings {
  const model = models.find((candidate) => candidate.id === wanted.model);
  if (model?.reasoning.includes(wanted.reasoning)) return wanted;
  const next = model ?? models.find((candidate) => candidate.isDefault);
  return next ? { model: next.id, reasoning: next.defaultReasoning } : wanted;
}

/** `model` is empty until the player has chosen one. */
export type AgentSettings = { model: string; reasoning: Reasoning };

export type StreamEvent =
  | {
      type: "snapshot";
      chats: Chat[];
      messages: Message[] | null;
      /** What the player wants to ask after the answer. */
      queue: Message[] | null;
    }
  | { type: "chat"; chat: Chat }
  | { type: "chat-removed"; id: string }
  | { type: "message"; message: Message }
  | { type: "message-removed"; id: string }
  | { type: "delta"; id: string; part: number; delta: string }
  | { type: "queue"; queue: Message[] }
  | { type: "account" };

/** A request the plugin refused. `problem` is set when ChatGPT was the reason. */
export class ApiError extends Error {
  readonly problem?: Problem;

  constructor(message: string, problem?: Problem) {
    super(message);
    this.problem = problem;
  }
}

export async function api<T = unknown>(method: string, path: string, body?: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(path, {
      body: body === undefined ? undefined : JSON.stringify(body),
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      method,
    });
  } catch {
    throw new ApiError("Agent XIV isn’t running. Start the game, then try again.");
  }
  if (response.ok) return (await response.json()) as T;
  const text = await response.text();
  if (response.headers.get("Content-Type")?.startsWith("application/json")) {
    const problem = JSON.parse(text) as Problem;
    throw new ApiError(describeProblem(problem).title, problem);
  }
  throw new ApiError(text || "That didn’t work. Try again.");
}

export const USAGE_URL = "https://chatgpt.com/settings/usage";

export function describeProblem({ problem }: Problem): { title: string; description: string } {
  switch (problem) {
    case "SignedOut":
      return {
        title: "You’re signed out",
        description: "Continue with ChatGPT to keep chatting.",
      };
    case "PlanNotAllowed":
      return {
        title: "Agent XIV can’t use your ChatGPT plan",
        description: "Sign in again and allow Agent XIV to use your plan.",
      };
    case "NotEligible":
      return {
        title: "This needs ChatGPT Plus or Pro",
        description:
          "ChatGPT doesn’t let this account use its plan in other apps. Raid guides still work without it.",
      };
    case "LimitReached":
      return {
        title: "Usage limit reached",
        description: "Review your plan’s limit and the one for Agent XIV in ChatGPT settings.",
      };
    case "Unavailable":
      return {
        title: "ChatGPT is busy",
        description: "It couldn’t answer just now. Try again in a moment.",
      };
    case "NoConnection":
      return {
        title: "ChatGPT can’t be reached",
        description: "Check your internet connection, then try again.",
      };
    case "Failed":
      return {
        title: "The answer stopped early",
        description: "Something went wrong on the way. Try again.",
      };
  }
  return problem satisfies never;
}
