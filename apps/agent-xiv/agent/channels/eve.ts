import type { AuthFn } from "eve/channels/auth";
import { defaultEveAuth, eveChannel } from "eve/channels/eve";

import {
  AGENT_MODEL_ATTRIBUTE,
  AGENT_MODEL_HEADER,
  AGENT_REASONING_ATTRIBUTE,
  AGENT_REASONING_HEADER,
  readAgentSettings,
} from "../../lib/agent-settings";
import { isTrustedLocalRequest } from "../../lib/local-request";

/**
 * The app has one player and no sign-in. Eve listens on its own loopback port,
 * so it repeats the check that proxy.ts makes for Next.js.
 */
const localPlayer: AuthFn = (request) =>
  isTrustedLocalRequest(request)
    ? {
        attributes: {},
        authenticator: "local-dev",
        principalId: "local-dev",
        principalType: "local-dev",
      }
    : null;

export default eveChannel({
  auth: localPlayer,
  onMessage(ctx) {
    const caller = defaultEveAuth(ctx);
    if (caller === null) return { auth: caller };

    const settings = readAgentSettings({
      model: ctx.eve.request.headers.get(AGENT_MODEL_HEADER),
      reasoning: ctx.eve.request.headers.get(AGENT_REASONING_HEADER),
    });

    return {
      auth: {
        ...caller,
        attributes: {
          ...caller.attributes,
          [AGENT_MODEL_ATTRIBUTE]: settings.model,
          [AGENT_REASONING_ATTRIBUTE]: settings.reasoning,
        },
      },
    };
  },
});
