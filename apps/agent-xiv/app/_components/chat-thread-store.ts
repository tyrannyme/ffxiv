import type { ClientSessionState, MessageStreamEvent } from "eve/client";

import {
  type AgentModelId,
  type AgentReasoningLevel,
  DEFAULT_AGENT_SETTINGS,
  isAgentModelId,
  isAgentReasoningLevel,
} from "@/lib/agent-settings";
import { DEFAULT_THREAD_ICON_ID, type ThreadIconId, isThreadIconId } from "@/lib/thread-icons";

const CHAT_THREADS_STORAGE_KEY = "agent-xiv:threads:v1";
export const THREAD_CLIENT_HEADER = "x-agent-xiv-client";
export const THREAD_LEASE_TOKEN_HEADER = "x-agent-xiv-thread-lease";
export const NEW_THREAD_TITLE = "New conversation";
export const GENERATING_THREAD_TITLE = "Generating title…";
export const FALLBACK_THREAD_TITLE = "Conversation";

export type ChatThread = {
  createdAt: string;
  events: MessageStreamEvent[];
  icon: ThreadIconId;
  id: string;
  model: AgentModelId;
  pinned: boolean;
  reasoning: AgentReasoningLevel;
  session?: ClientSessionState;
  title: string;
  titleGenerated?: boolean;
  updatedAt: string;
};

type LegacyChatThread = Omit<ChatThread, "icon" | "model" | "pinned" | "reasoning"> &
  Partial<Pick<ChatThread, "icon" | "model" | "pinned" | "reasoning">>;

export async function listStoredThreads() {
  const result = await requestJson<{ threads: ChatThread[] }>("/api/threads");
  return result.threads;
}

export async function createStoredThread(input?: Partial<ChatThread>) {
  const result = await requestJson<{ thread: ChatThread }>("/api/threads", {
    body: JSON.stringify(input ?? {}),
    headers: { "Content-Type": "application/json" },
    method: "POST",
  });
  return result.thread;
}

export function createDraftThread(input: Partial<ChatThread> = {}): ChatThread {
  const now = new Date().toISOString();
  return {
    createdAt: input.createdAt ?? now,
    events: input.events ?? [],
    icon: input.icon ?? DEFAULT_THREAD_ICON_ID,
    id: input.id ?? crypto.randomUUID(),
    model: input.model ?? DEFAULT_AGENT_SETTINGS.model,
    pinned: input.pinned ?? false,
    reasoning: input.reasoning ?? DEFAULT_AGENT_SETTINGS.reasoning,
    session: input.session,
    title: input.title ?? NEW_THREAD_TITLE,
    titleGenerated: input.titleGenerated ?? false,
    updatedAt: input.updatedAt ?? now,
  };
}

export async function updateStoredThread(
  threadId: string,
  input: {
    icon?: ThreadIconId;
    model?: AgentModelId;
    pinned?: boolean;
    reasoning?: AgentReasoningLevel;
    session?: ClientSessionState;
    title?: string;
    titleGenerated?: boolean;
    updatedAt?: string;
  },
) {
  const result = await requestJson<{ thread: ChatThread }>(threadPath(threadId), {
    body: JSON.stringify(input),
    headers: { "Content-Type": "application/json" },
    method: "PATCH",
  });
  return result.thread;
}

export async function deleteStoredThread(threadId: string) {
  await request(threadPath(threadId), { method: "DELETE" });
}

export async function appendStoredThreadEvents(
  threadId: string,
  events: readonly MessageStreamEvent[],
) {
  await request(`${threadPath(threadId)}/events`, {
    body: JSON.stringify(events),
    headers: { "Content-Type": "application/json" },
    method: "POST",
  });
}

export async function replaceStoredThreadEvents(
  threadId: string,
  events: readonly MessageStreamEvent[],
  session: ClientSessionState | undefined,
) {
  await request(`${threadPath(threadId)}/events`, {
    body: JSON.stringify({ events, session }),
    headers: { "Content-Type": "application/json" },
    method: "PUT",
  });
}

export function loadLegacyChatThreads(): ChatThread[] {
  const raw = localStorage.getItem(CHAT_THREADS_STORAGE_KEY);
  if (raw === null) return [];

  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];

    return value.filter(isChatThread).map((thread) => ({
      ...thread,
      icon: thread.icon ?? DEFAULT_THREAD_ICON_ID,
      model: thread.model ?? DEFAULT_AGENT_SETTINGS.model,
      pinned: thread.pinned ?? false,
      reasoning: thread.reasoning ?? DEFAULT_AGENT_SETTINGS.reasoning,
    }));
  } catch {
    return [];
  }
}

export function clearLegacyChatThreads() {
  localStorage.removeItem(CHAT_THREADS_STORAGE_KEY);
}

let threadClientId: string | undefined;

export function getThreadClientId() {
  if (threadClientId !== undefined) return threadClientId;
  threadClientId = crypto.randomUUID();
  return threadClientId;
}

export function threadClientHeaders(init?: HeadersInit) {
  const headers = new Headers(init);
  headers.set(THREAD_CLIENT_HEADER, getThreadClientId());
  return headers;
}

export function firstMessageFromThread(thread: ChatThread) {
  const event = thread.events.find((candidate) => candidate.type === "message.received");
  return event?.type === "message.received" ? event.data.message : undefined;
}

function isChatThread(value: unknown): value is LegacyChatThread {
  if (typeof value !== "object" || value === null) return false;

  const thread = value as Partial<ChatThread>;
  return (
    typeof thread.id === "string" &&
    typeof thread.title === "string" &&
    typeof thread.createdAt === "string" &&
    typeof thread.updatedAt === "string" &&
    Array.isArray(thread.events) &&
    (thread.icon === undefined || isThreadIconId(thread.icon)) &&
    (thread.titleGenerated === undefined || typeof thread.titleGenerated === "boolean") &&
    (thread.model === undefined || isAgentModelId(thread.model)) &&
    (thread.pinned === undefined || typeof thread.pinned === "boolean") &&
    (thread.reasoning === undefined || isAgentReasoningLevel(thread.reasoning)) &&
    (thread.session === undefined ||
      (typeof thread.session === "object" &&
        thread.session !== null &&
        typeof thread.session.sessionId === "string" &&
        typeof thread.session.streamIndex === "number"))
  );
}

function threadPath(threadId: string) {
  return `/api/threads/${encodeURIComponent(threadId)}`;
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await request(url, init);
  return (await response.json()) as T;
}

async function request(url: string, init?: RequestInit) {
  const response = await fetch(url, {
    ...init,
    headers: threadClientHeaders(init?.headers),
  });
  if (response.ok) return response;

  let message = `Request failed with status ${response.status}.`;
  try {
    const body = (await response.json()) as { error?: unknown };
    if (typeof body.error === "string") message = body.error;
  } catch {
    // Keep the status-based error when the response is not JSON.
  }
  throw new Error(message);
}
