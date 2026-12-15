import { type AgentSettings, api, REASONING_LABELS } from "@/lib/api";
import { readClock } from "@/lib/clock";
import { navigate } from "@/lib/router";

const SETTINGS_KEY = "agent-xiv:settings";

/** What a new chat starts with: the last choice. */
export function loadSettings(): AgentSettings {
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? "{}") as Partial<AgentSettings>;
    return {
      model: typeof saved.model === "string" ? saved.model : "",
      reasoning: saved.reasoning && saved.reasoning in REASONING_LABELS ? saved.reasoning : "low",
    };
  } catch {
    return { model: "", reasoning: "low" };
  }
}

export const saveSettings = (settings: AgentSettings) =>
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));

/** Starts a chat with this message, from anywhere in the app, and opens it. */
export async function startChat(text: string) {
  const id = crypto.randomUUID();
  await api("POST", `/api/chats/${id}/messages`, {
    ...loadSettings(),
    clock: readClock(),
    files: [],
    steer: false,
    text,
  });
  navigate(`/?thread=${id}`);
}
