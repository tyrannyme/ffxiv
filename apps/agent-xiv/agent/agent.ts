import { defineAgent, defineDynamic } from "eve";
import { experimental_chatgpt } from "eve/models/openai";

import {
  AGENT_MODEL_ATTRIBUTE,
  AGENT_REASONING_ATTRIBUTE,
  AGENT_CONTEXT_WINDOW_TOKENS,
  DEFAULT_AGENT_SETTINGS,
  readAgentSettings,
} from "../lib/agent-settings";

export default defineAgent({
  model: defineDynamic({
    fallback: experimental_chatgpt(DEFAULT_AGENT_SETTINGS.model),
    events: {
      "step.started": (_event, ctx) => {
        const attributes = ctx.session.auth.current?.attributes;
        const settings = readAgentSettings({
          model: attributes?.[AGENT_MODEL_ATTRIBUTE],
          reasoning: attributes?.[AGENT_REASONING_ATTRIBUTE],
        });

        return {
          model: experimental_chatgpt(settings.model),
          modelContextWindowTokens: AGENT_CONTEXT_WINDOW_TOKENS,
          modelOptions: {
            providerOptions: {
              openai: { reasoningEffort: settings.reasoning },
            },
          },
        };
      },
    },
  }),
  modelContextWindowTokens: AGENT_CONTEXT_WINDOW_TOKENS,
  reasoning: DEFAULT_AGENT_SETTINGS.reasoning,
  // Eve ends a session after 30 days by default, and that chat then refuses new messages.
  limits: { sessionTimeoutMs: false },
});
