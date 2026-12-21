import { useCallback, useEffect, useMemo, useReducer, useState } from "react";
import { toast } from "sonner";

import { refreshGoals } from "@/app/use-goals";
import { refreshReminders } from "@/app/use-reminders";
import { changeName, refreshName } from "@/app/use-agent-name";
import {
  api,
  ApiError,
  type Account,
  type Chat,
  type Message,
  type Model,
  type Problem,
  type StreamEvent,
} from "./api";

type Live = {
  connected: boolean;
  /** Unknown until the plugin has answered. */
  chats?: Chat[];
  /** The chat that `messages` and `queue` belong to. */
  chatId?: string;
  loaded: boolean;
  messages: Message[];
  queue: Message[];
  /** The chats with an answer on its way. */
  running: readonly string[];
};

type Action = StreamEvent | { type: "open"; chatId: string } | { type: "disconnected" };

const initialLive: Live = { connected: true, loaded: false, messages: [], queue: [], running: [] };

/** The chats that were open since the page was, so that going back to one is instant. */
const visited = new Map<string, Pick<Live, "messages" | "queue">>();
const MAX_VISITED = 20;

function openChat(live: Live, chatId: string): Live {
  if (live.chatId === chatId) return live;
  const { messages = [], queue = [] } = visited.get(chatId) ?? {};
  return { ...live, chatId, loaded: visited.has(chatId), messages, queue };
}

const RETRY_MS = 15_000;
const signedOut: Account = { canUsePlan: false, email: null, signedIn: false };

function applyEvent(live: Live, event: Action): Live {
  switch (event.type) {
    case "open":
      return openChat(live, event.chatId);
    case "disconnected":
      return {
        ...live,
        connected: false,
        running: [],
        // Nobody is writing it any more. What became of it comes with the next snapshot.
        messages: live.messages.map((message) =>
          message.state === "running"
            ? { ...message, finishedAt: new Date().toISOString(), state: "steered" }
            : message,
        ),
      };
    case "snapshot":
      return {
        ...live,
        chats: event.chats,
        connected: true,
        loaded: true,
        messages: event.messages ?? [],
        queue: event.queue ?? [],
        running: event.running,
      };
    case "chat":
      return {
        ...live,
        chats: [event.chat, ...(live.chats ?? []).filter((chat) => chat.id !== event.chat.id)],
      };
    case "chat-removed":
      return { ...live, chats: live.chats?.filter((chat) => chat.id !== event.id) };
    case "message": {
      const index = live.messages.findIndex((message) => message.id === event.message.id);
      return {
        ...live,
        messages:
          index < 0 ? [...live.messages, event.message] : live.messages.with(index, event.message),
      };
    }
    case "message-removed":
      return { ...live, messages: live.messages.filter((message) => message.id !== event.id) };
    case "delta": {
      const index = live.messages.findIndex((message) => message.id === event.id);
      const message = live.messages[index];
      const part = message?.parts[event.part];
      if (!message || (part?.type !== "text" && part?.type !== "reasoning")) return live;
      const parts = message.parts.with(event.part, { ...part, text: part.text + event.delta });
      return { ...live, messages: live.messages.with(index, { ...message, parts }) };
    }
    case "queue":
      return { ...live, queue: event.queue };
    case "running":
      return { ...live, running: event.running };
    case "account":
    case "goals":
    case "name":
    case "reminders":
      return live;
  }
  return live;
}

/** Loads the page again when the plugin was updated, but never throws away what the player is typing. */
async function refreshInterface() {
  const script = document.querySelector("script[type=module]")?.getAttribute("src");
  const page = await fetch("/", { cache: "no-store" }).then((response) => response.text());
  if (!script || page.includes(script) || document.querySelector("textarea")?.value) return;
  window.location.reload();
}

/** Follows the plugin: the list of chats, one chat's messages, and who is signed in. */
export function useAgentXiv(chatId: string) {
  const [live, dispatch] = useReducer(applyEvent, initialLive);
  // The chat of this very render, before the plugin has sent anything about it.
  const shown = useMemo(() => openChat(live, chatId), [live, chatId]);
  useEffect(() => {
    if (!live.loaded || !live.chatId) return;
    visited.delete(live.chatId);
    visited.set(live.chatId, { messages: live.messages, queue: live.queue });
    const [oldest] = visited.keys();
    if (visited.size > MAX_VISITED && oldest) visited.delete(oldest);
  }, [live]);
  const [account, setAccount] = useState<Account>();
  const [models, setModels] = useState<Model[]>([]);

  const [modelsProblem, setModelsProblem] = useState<Problem>();

  const refreshAccount = useCallback(async () => {
    try {
      const next = await api<Account>("GET", "/api/account");
      setAccount(next);
      setModels(next.signedIn && next.canUsePlan ? await api<Model[]>("GET", "/api/models") : []);
      setModelsProblem(undefined);
    } catch (error) {
      // Without a problem, the plugin itself is gone, and the stream already says so.
      const problem = error instanceof ApiError ? error.problem : undefined;
      if (problem?.problem === "SignedOut") setAccount(signedOut);
      setModelsProblem(problem);
    }
  }, []);

  const { connected } = live;
  useEffect(() => {
    if (!connected) return;
    void refreshAccount();
    void refreshName().catch(() => undefined);
  }, [connected, refreshAccount]);

  useEffect(() => {
    if (!modelsProblem) return undefined;
    const timeout = window.setTimeout(() => void refreshAccount(), RETRY_MS);
    return () => window.clearTimeout(timeout);
  }, [modelsProblem, refreshAccount]);

  useEffect(() => {
    let source: EventSource | undefined;

    const connect = () => {
      dispatch({ type: "open", chatId });
      source = new EventSource(`/api/stream?chat=${encodeURIComponent(chatId)}`);
      source.addEventListener("message", ({ data }: MessageEvent<string>) => {
        const event = JSON.parse(data) as StreamEvent;
        if (event.type === "account") void refreshAccount();
        if (event.type === "goals") void refreshGoals().catch(() => undefined);
        if (event.type === "reminders") {
          if (event.due) toast(event.due, { duration: 60_000 });
          void refreshReminders().catch(() => undefined);
        }
        if (event.type === "name") changeName({ custom: event.custom });
        dispatch(event);
      });
      // Without an answer, the next connection tries again.
      source.addEventListener("open", () => void refreshInterface().catch(() => undefined));
      source.addEventListener("error", () => dispatch({ type: "disconnected" }));
    };

    // A browser allows six connections to one address, so a tab nobody looks at gives its own back.
    const handleVisibility = () => {
      if (document.visibilityState === "hidden") {
        source?.close();
        source = undefined;
      } else if (!source) {
        connect();
      }
    };

    connect();
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      source?.close();
    };
  }, [chatId, refreshAccount]);

  return { ...shown, account, models, modelsProblem };
}
