"use client";

import type { UserContent } from "ai";
import {
  Client,
  type ClientSession,
  type ClientSessionState,
  defaultMessageReducer,
  type EveMessage,
  type EveMessageData,
  isCurrentTurnBoundaryEvent,
  type MessageStreamEvent,
} from "eve/client";
import { useEveAgent } from "eve/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { PromptInputMessage } from "@/components/ai-elements/prompt-input";
import { AGENT_CONTEXT_WINDOW_TOKENS, agentSettingsHeaders } from "@/lib/agent-settings";
import type { AgentInputResponse } from "./agent-message-actions";
import type { ChatThread } from "./chat-thread-store";
import { ThreadBusyError, useThreadSendLease } from "./thread-send-lease";

type CancellationState = "idle" | "requested" | "cancelling";

export type QueuedChatMessage = {
  files: PromptInputMessage["files"];
  id: string;
  text: string;
};

type Cancellation = {
  requested: boolean;
  sent: boolean;
  turnId?: string;
};

export type AgentSkillOption = {
  description: string;
  name: string;
};

type AgentCapabilities = {
  contextWindowTokens: number;
  skills: AgentSkillOption[];
};

const FALLBACK_CAPABILITIES: AgentCapabilities = {
  contextWindowTokens: AGENT_CONTEXT_WINDOW_TOKENS,
  skills: [],
};

let capabilitiesRequest: Promise<AgentCapabilities> | undefined;

type UseAgentChatOptions = {
  onMessageStart: (threadId: string, message: string) => void | Promise<void>;
  onSessionChange: (threadId: string, session: ClientSessionState | undefined) => void;
  onThreadEvent: (threadId: string, event: MessageStreamEvent) => void;
  onThreadFinish: (
    threadId: string,
    events: readonly MessageStreamEvent[],
    session: ClientSessionState | undefined,
  ) => void;
  thread: ChatThread;
};

export function useAgentChat({
  onMessageStart,
  onSessionChange,
  onThreadEvent,
  onThreadFinish,
  thread,
}: UseAgentChatOptions) {
  const [client] = useState(
    () => new Client({ host: `/api/thread-agent/${encodeURIComponent(thread.id)}` }),
  );
  const { lockedByOther, runWithLease } = useThreadSendLease(thread.id);
  // Share one session handle between resume and useEveAgent so the stream cursor
  // advances in one place (required after reconnecting an in-flight turn).
  const sharedSessionRef = useRef<ClientSession | undefined>(undefined);
  if (sharedSessionRef.current === undefined && thread.session) {
    sharedSessionRef.current = client.sessions.attach(thread.session.sessionId, {
      streamIndex: thread.events.length,
    });
  }
  const sharedSession = sharedSessionRef.current;

  const sessionIdRef = useRef<string | undefined>(thread.session?.sessionId);
  const cancellationRef = useRef<Cancellation>({
    requested: false,
    sent: false,
    turnId: activeTurnIdFromEvents(thread.events),
  });
  const resumeAbortRef = useRef<AbortController | undefined>(undefined);
  const stopAgentRef = useRef<(() => void) | undefined>(undefined);
  const [cancellationError, setCancellationError] = useState<string>();
  const [cancellationState, setCancellationState] = useState<CancellationState>("idle");
  const [capabilities, setCapabilities] = useState(FALLBACK_CAPABILITIES);
  const [isResuming, setIsResuming] = useState(sharedSession !== undefined);
  const [resumeError, setResumeError] = useState<string>();
  const [queue, setQueue] = useState<QueuedChatMessage[]>([]);
  const [steering, setSteering] = useState<QueuedChatMessage>();
  const queueRef = useRef<QueuedChatMessage[]>([]);
  const steeringMessageRef = useRef<QueuedChatMessage | undefined>(undefined);
  const drainingRef = useRef(false);
  // Set when a queued message could not be sent, so that it is not retried in a tight loop.
  const queuePausedRef = useRef(false);
  const isBusyRef = useRef(false);
  const [isDraining, setIsDraining] = useState(false);
  const [isSettling, setIsSettling] = useState(false);
  // Authoritative UI/persistence log. Built from initial events + every stream
  // event so resume/catch-up and live send share one projection.
  const [detachedLog, setDetachedLog] = useState<MessageStreamEvent[] | undefined>();
  const detachedLogRef = useRef<MessageStreamEvent[] | undefined>(undefined);
  const initialEventsRef = useRef(thread.events);
  const eventIdsRef = useRef<Set<string>>(new Set(thread.events.map((event) => event.meta.id)));
  const reducerRef = useRef(defaultMessageReducer());
  const detachedDataRef = useRef<EveMessageData | undefined>(undefined);
  const [detachedData, setDetachedData] = useState<EveMessageData | undefined>();
  // Local optimistic bubble shown in the same paint as composer clear. Eve's own
  // optimistic projection is delayed by an await microtask inside send().
  const [pendingUserMessage, setPendingUserMessage] = useState<EveMessage>();
  const onThreadEventRef = useRef(onThreadEvent);
  const onSessionChangeRef = useRef(onSessionChange);
  const onThreadFinishRef = useRef(onThreadFinish);
  onThreadEventRef.current = onThreadEvent;
  onSessionChangeRef.current = onSessionChange;
  onThreadFinishRef.current = onThreadFinish;

  const settingsHeaders = useMemo(
    () => agentSettingsHeaders({ model: thread.model, reasoning: thread.reasoning }),
    [thread.model, thread.reasoning],
  );

  const noteStreamEvent = useCallback((event: MessageStreamEvent) => {
    if (event.type === "turn.started") {
      cancellationRef.current.turnId = event.data.turnId;
    }
  }, []);

  const appendDetachedEvent = useCallback(
    (event: MessageStreamEvent) => {
      if (eventIdsRef.current.has(event.meta.id)) return false;
      eventIdsRef.current.add(event.meta.id);
      noteStreamEvent(event);

      const base = detachedLogRef.current ?? initialEventsRef.current;
      const nextLog = [...base, event];
      detachedLogRef.current = nextLog;
      setDetachedLog(nextLog);

      const reducer = reducerRef.current;
      const previousData =
        detachedDataRef.current ??
        initialEventsRef.current.reduce(
          (data, item) => reducer.reduce(data, item),
          reducer.initial(),
        );
      const nextData = reducer.reduce(previousData, event);
      detachedDataRef.current = nextData;
      setDetachedData(nextData);

      onThreadEventRef.current(thread.id, event);
      return true;
    },
    [noteStreamEvent, thread.id],
  );

  useEffect(() => {
    let cancelled = false;
    capabilitiesRequest ??= client
      .info()
      .then((info) => ({
        contextWindowTokens: info.agent.model.contextWindowTokens ?? AGENT_CONTEXT_WINDOW_TOKENS,
        skills: info.skills.static.map((skill) => ({
          description: skill.description,
          name: skill.name,
        })),
      }))
      .catch(() => {
        capabilitiesRequest = undefined;
        return FALLBACK_CAPABILITIES;
      });
    void capabilitiesRequest.then((nextCapabilities) => {
      if (!cancelled) setCapabilities(nextCapabilities);
      return undefined;
    });
    return () => {
      cancelled = true;
    };
  }, [client]);

  // Reattach durable streams after refresh, HMR, or a dropped HTTP body.
  // useEveAgent only follows a stream during send(); in-flight turns must be
  // resumed with session.stream() from the lower-level client.
  useEffect(() => {
    const session = sharedSessionRef.current;
    if (!session) {
      setIsResuming(false);
      return undefined;
    }

    const controller = new AbortController();
    resumeAbortRef.current = controller;
    let active = true;
    setIsResuming(true);
    setResumeError(undefined);

    void (async () => {
      let received = 0;
      let lastEvent: MessageStreamEvent | undefined = initialEventsRef.current.at(-1);

      try {
        // Single GET to the durable tail — no idle reconnect loop when already
        // caught up (a parked session.waiting stream would otherwise hang).
        for await (const event of session.stream({
          follow: false,
          signal: controller.signal,
          streamReconnectPolicy: { reconnect: false },
        })) {
          if (!active) return;
          lastEvent = event;
          if (appendDetachedEvent(event)) received += 1;
        }

        const needsLiveFollow = lastEvent !== undefined && !isCurrentTurnBoundaryEvent(lastEvent);
        if (needsLiveFollow && active && !controller.signal.aborted) {
          for await (const event of session.stream({ signal: controller.signal })) {
            if (!active) return;
            lastEvent = event;
            if (appendDetachedEvent(event)) received += 1;
            if (isCurrentTurnBoundaryEvent(event)) break;
          }
        }

        if (!active) return;

        const sessionState = session.state;
        sessionIdRef.current = sessionState.sessionId;
        onSessionChangeRef.current(thread.id, sessionState);

        if (received > 0) {
          const events = detachedLogRef.current ?? initialEventsRef.current;
          onThreadFinishRef.current(thread.id, events, sessionState);
        }
      } catch (error) {
        if (!active || controller.signal.aborted) return;
        setResumeError(toErrorMessage(error));
      } finally {
        if (resumeAbortRef.current === controller) resumeAbortRef.current = undefined;
        if (active) {
          // A reattached turn never reaches handleFinish, which resets this for a sent turn.
          cancellationRef.current = { requested: false, sent: false };
          setCancellationState("idle");
          setIsResuming(false);
        }
      }
    })();

    return () => {
      active = false;
      if (resumeAbortRef.current === controller) resumeAbortRef.current = undefined;
      controller.abort();
    };
  }, [appendDetachedEvent, thread.id]);

  const sendCancel = useCallback(() => {
    const cancellation = cancellationRef.current;
    const sessionId = sessionIdRef.current;
    if (!cancellation.requested || cancellation.sent || !sessionId) return;

    cancellation.sent = true;
    setCancellationState("cancelling");

    const turnId = cancellation.turnId;
    void client.sessions
      .attach(sessionId)
      .cancel(turnId ? { turnId } : undefined)
      .then((result) => {
        if (cancellationRef.current !== cancellation) return undefined;
        if (result.status === "no_active_turn") {
          cancellation.requested = false;
          cancellation.sent = false;
          setCancellationState("idle");
        }
        return undefined;
      })
      .catch((error: unknown) => {
        if (cancellationRef.current !== cancellation) return undefined;
        cancellation.requested = false;
        cancellation.sent = false;
        setCancellationError(toErrorMessage(error));
        setCancellationState("idle");
        return undefined;
      });
  }, [client]);

  const seedDetachedLog = useCallback(
    (events: readonly MessageStreamEvent[]) => {
      if (detachedLogRef.current !== undefined) {
        for (const event of events) appendDetachedEvent(event);
        return;
      }
      const reducer = reducerRef.current;
      let data = reducer.initial();
      const ids = new Set<string>();
      const log: MessageStreamEvent[] = [];
      for (const event of events) {
        if (ids.has(event.meta.id)) continue;
        ids.add(event.meta.id);
        log.push(event);
        data = reducer.reduce(data, event);
        noteStreamEvent(event);
      }
      eventIdsRef.current = ids;
      detachedLogRef.current = log;
      detachedDataRef.current = data;
      setDetachedLog(log);
      setDetachedData(data);
    },
    [appendDetachedEvent, noteStreamEvent],
  );

  const catchUpStream = useCallback(async () => {
    const sessionId = sessionIdRef.current;
    if (!sessionId) return 0;

    const knownCount = detachedLogRef.current?.length ?? initialEventsRef.current.length;
    const session =
      sharedSessionRef.current ?? client.sessions.attach(sessionId, { streamIndex: knownCount });
    // Keep the shared handle cursor aligned when we attach a temporary one.
    if (sharedSessionRef.current === undefined) {
      sharedSessionRef.current = session;
    }

    let received = 0;
    for await (const event of session.stream({
      follow: false,
      startIndex: knownCount,
      streamReconnectPolicy: { reconnect: false },
    })) {
      if (appendDetachedEvent(event)) received += 1;
    }
    return received;
  }, [appendDetachedEvent, client.sessions]);

  const handleEvent = useCallback(
    (event: MessageStreamEvent) => {
      if (event.type === "message.received") {
        setPendingUserMessage(undefined);
      }
      appendDetachedEvent(event);
      if (event.type === "turn.started" && cancellationRef.current.requested) {
        sendCancel();
      }
    },
    [appendDetachedEvent, sendCancel],
  );

  const handleSessionChange = useCallback(
    (session: ClientSessionState | undefined) => {
      sessionIdRef.current = session?.sessionId;
      onSessionChange(thread.id, session);
      if (cancellationRef.current.requested) sendCancel();
    },
    [onSessionChange, sendCancel, thread.id],
  );

  const handleFinish = useCallback(
    (snapshot: {
      events: readonly MessageStreamEvent[];
      session: ClientSessionState | undefined;
    }) => {
      // Keep the composer busy while we pull any events the abort dropped
      // (e.g. turn.cancelled → session.waiting after a local stream detach).
      setIsSettling(true);
      void (async () => {
        try {
          seedDetachedLog(snapshot.events);
          await catchUpStream();
          const events = detachedLogRef.current ?? snapshot.events;
          const sessionState =
            sharedSessionRef.current?.state ??
            snapshot.session ??
            (sessionIdRef.current
              ? { sessionId: sessionIdRef.current, streamIndex: events.length }
              : undefined);
          onThreadFinishRef.current(thread.id, events, sessionState);
        } catch (error) {
          setCancellationError(toErrorMessage(error));
          onThreadFinishRef.current(
            thread.id,
            detachedLogRef.current ?? snapshot.events,
            snapshot.session,
          );
        } finally {
          cancellationRef.current = {
            requested: false,
            sent: false,
            turnId: activeTurnIdFromEvents(detachedLogRef.current ?? snapshot.events),
          };
          setCancellationState("idle");
          setIsSettling(false);
        }
      })();
    },
    [catchUpStream, seedDetachedLog, thread.id],
  );

  const agent = useEveAgent({
    initialEvents: thread.events,
    // Prefer the shared handle so resume advances the same cursor send() uses.
    ...(sharedSession ? { session: sharedSession } : { initialSession: thread.session }),
    onEvent: handleEvent,
    onFinish: handleFinish,
    onSessionChange: handleSessionChange,
  });
  const respondToInput = agent.respond;
  const send = agent.send;
  stopAgentRef.current = agent.stop;

  useEffect(() => {
    return () => {
      stopAgentRef.current?.();
    };
  }, []);

  const usingDetachedLog = detachedLog !== undefined || isResuming || isSettling;
  const status = isResuming || isSettling || isDraining ? "streaming" : agent.status;
  const isBusy =
    status === "submitted" || status === "streaming" || isResuming || isSettling || isDraining;
  isBusyRef.current = isBusy;
  const events = usingDetachedLog ? (detachedLog ?? initialEventsRef.current) : agent.events;
  // Detached log is stream-only, so show a sync pending user bubble until
  // message.received lands. Do not also merge Eve's optimistic copy — that
  // produced a double bubble once the confirmed message arrived.
  const messages = useMemo(() => {
    const projected = usingDetachedLog
      ? (detachedData?.messages ??
        initialEventsRef.current.reduce(
          (data, event) => reducerRef.current.reduce(data, event),
          reducerRef.current.initial(),
        ).messages)
      : agent.data.messages;
    return withPendingUserMessage(projected, pendingUserMessage);
  }, [agent.data.messages, detachedData?.messages, pendingUserMessage, usingDetachedLog]);

  const prepareTurn = useCallback(() => {
    cancellationRef.current = { requested: false, sent: false, turnId: undefined };
    setCancellationError(undefined);
    setCancellationState("idle");
  }, []);

  const dispatchMessage = useCallback(
    async (message: PromptInputMessage) => {
      const text = message.text.trim();
      if (text.length === 0 && message.files.length === 0) return;

      setPendingUserMessage(createPendingUserMessage(message, text));
      prepareTurn();

      try {
        await onMessageStart(thread.id, text || "Attachment");
        await runWithLease(async (leaseHeaders) => {
          const headers = { ...settingsHeaders, ...Object.fromEntries(leaseHeaders) };
          if (message.files.length === 0) {
            await send(text, { headers });
            return;
          }

          const parts: UserContent = [];
          if (text) parts.push({ text, type: "text" });
          for (const file of message.files) {
            parts.push({
              data: file.url,
              filename: file.filename,
              mediaType: file.mediaType,
              type: "file",
            });
          }
          await send(parts, { headers });
        });
      } finally {
        setPendingUserMessage(undefined);
      }
    },
    [onMessageStart, prepareTurn, runWithLease, send, settingsHeaders, thread.id],
  );

  const enqueueMessage = useCallback((message: PromptInputMessage) => {
    const text = message.text.trim();
    if (text.length === 0 && message.files.length === 0) return;
    const entry: QueuedChatMessage = {
      files: message.files.map((file) => ({ ...file })),
      id: crypto.randomUUID(),
      text,
    };
    queuePausedRef.current = false;
    queueRef.current = [...queueRef.current, entry];
    setQueue(queueRef.current);
  }, []);

  const removeQueuedMessage = useCallback((id: string) => {
    queuePausedRef.current = false;
    queueRef.current = queueRef.current.filter((entry) => entry.id !== id);
    setQueue(queueRef.current);
    if (steeringMessageRef.current?.id === id) {
      steeringMessageRef.current = undefined;
      setSteering(undefined);
    }
  }, []);

  const drainQueue = useCallback(async () => {
    if (isBusyRef.current || drainingRef.current || queuePausedRef.current) return;
    // Wait for an in-flight cancel to settle before starting the next turn.
    if (cancellationRef.current.requested) return;

    const steered = steeringMessageRef.current;
    const next = steered ?? queueRef.current[0];
    if (next === undefined) return;

    drainingRef.current = true;
    setIsDraining(true);
    try {
      if (steered?.id === next.id) {
        steeringMessageRef.current = undefined;
        setSteering(undefined);
      } else {
        queueRef.current = queueRef.current.filter((entry) => entry.id !== next.id);
        setQueue(queueRef.current);
      }
      await dispatchMessage({ files: next.files, text: next.text });
    } catch (error) {
      // Put the message back so a failed/aborted dispatch is not dropped.
      if (steered?.id === next.id) {
        steeringMessageRef.current = next;
        setSteering(next);
      } else {
        queueRef.current = [next, ...queueRef.current];
        setQueue(queueRef.current);
      }
      // A conversation in use by another tab is retried as soon as that tab lets go.
      if (!(error instanceof ThreadBusyError)) queuePausedRef.current = true;
      setCancellationError(toErrorMessage(error));
    } finally {
      drainingRef.current = false;
      setIsDraining(false);
    }
  }, [dispatchMessage]);

  useEffect(() => {
    if (isBusy || lockedByOther || cancellationState !== "idle") return;
    void drainQueue();
  }, [cancellationState, drainQueue, isBusy, lockedByOther, queue, steering]);

  const submit = useCallback(
    async (message: PromptInputMessage) => {
      const text = message.text.trim();
      if (text.length === 0 && message.files.length === 0) return;

      if (isBusy || queueRef.current.length > 0) {
        enqueueMessage(message);
        return;
      }

      await dispatchMessage(message);
    },
    [dispatchMessage, enqueueMessage, isBusy],
  );

  const steer = useCallback(
    async (message: PromptInputMessage) => {
      const text = message.text.trim();
      if (text.length === 0 && message.files.length === 0) return;

      if (!isBusy) {
        await dispatchMessage(message);
        return;
      }

      // Cancel the live turn and deliver this message next. Keep the queue —
      // those items still run after the steered turn settles.
      const entry: QueuedChatMessage = {
        files: message.files.map((file) => ({ ...file })),
        id: crypto.randomUUID(),
        text,
      };
      const replaced = steeringMessageRef.current;
      if (replaced) {
        queueRef.current = [replaced, ...queueRef.current];
        setQueue(queueRef.current);
      }
      queuePausedRef.current = false;
      steeringMessageRef.current = entry;
      setSteering(entry);

      if (cancellationState === "idle") {
        const log = detachedLogRef.current ?? events;
        cancellationRef.current = {
          requested: true,
          sent: false,
          turnId: cancellationRef.current.turnId ?? activeTurnIdFromEvents(log),
        };
        setCancellationError(undefined);
        setCancellationState("requested");
        // Keep the live stream open so we observe turn.cancelled → session.waiting.
        sendCancel();
      }
    },
    [cancellationState, dispatchMessage, events, isBusy, sendCancel],
  );

  const sendSuggestion = useCallback(
    (suggestion: string) => {
      void submit({ files: [], text: suggestion });
    },
    [submit],
  );

  const respond = useCallback(
    async (responses: readonly AgentInputResponse[]) => {
      prepareTurn();
      await runWithLease((leaseHeaders) =>
        respondToInput(responses, {
          headers: { ...settingsHeaders, ...Object.fromEntries(leaseHeaders) },
        }),
      );
    },
    [prepareTurn, respondToInput, runWithLease, settingsHeaders],
  );

  const retryMessage = useCallback(
    async (message: EveMessage) => {
      const retry = promptInputFromMessage(message);
      if (retry === undefined) throw new Error("This message can’t be retried.");
      await submit(retry);
    },
    [submit],
  );

  const requestCancellation = useCallback(() => {
    if (!isBusy || cancellationState !== "idle") return;

    const log = detachedLogRef.current ?? events;
    cancellationRef.current = {
      requested: true,
      sent: false,
      turnId: cancellationRef.current.turnId ?? activeTurnIdFromEvents(log),
    };
    setCancellationError(undefined);
    setCancellationState("requested");

    // Do not abort the client stream here. Aborting drops turn.cancelled /
    // session.waiting, leaves half-written turns in the UI, and can strand
    // a just-drained queued message with no follow-up.
    sendCancel();
  }, [cancellationState, events, isBusy, sendCancel]);

  const compactContext = useCallback(async () => {
    const sessionId = sessionIdRef.current;
    if (!sessionId) throw new Error("Send a message before compacting context.");
    const result = await client.sessions.attach(sessionId).compact();
    if (result.status !== "accepted") throw new Error("This conversation is no longer active.");
  }, [client]);

  const clearContext = useCallback(async () => {
    const sessionId = sessionIdRef.current;
    if (!sessionId) throw new Error("Send a message before clearing context.");
    const result = await client.sessions.attach(sessionId).clear();
    if (result.status !== "accepted") throw new Error("This conversation is no longer active.");
  }, [client]);

  return {
    capabilities,
    cancellationState,
    clearContext,
    compactContext,
    errorMessage: cancellationError ?? resumeError ?? agent.error?.message,
    events,
    isBusy,
    lockedByOther,
    messages,
    queue,
    removeQueuedMessage,
    requestCancellation,
    respond,
    retryMessage,
    sendSuggestion,
    status,
    steer,
    steering,
    submit,
  };
}

function promptInputFromMessage(message: EveMessage): PromptInputMessage | undefined {
  if (message.role !== "user") return undefined;
  const files: PromptInputMessage["files"] = [];
  const text: string[] = [];

  for (const part of message.parts) {
    if (part.type === "text") text.push(part.text);
    if (part.type === "file" && typeof part.url === "string") {
      files.push({
        filename: part.filename,
        mediaType: part.mediaType,
        type: "file",
        url: part.url,
      });
    }
  }

  const value = text.join("").trim();
  return value.length > 0 || files.length > 0 ? { files, text: value } : undefined;
}

function createPendingUserMessage(message: PromptInputMessage, text: string): EveMessage {
  const parts: EveMessage["parts"][number][] = [];
  if (text) parts.push({ text, type: "text" });
  for (const file of message.files) {
    parts.push({
      filename: file.filename,
      mediaType: file.mediaType,
      type: "file",
      url: file.url,
    });
  }
  if (parts.length === 0) parts.push({ text: "Attachment", type: "text" });

  return {
    id: `pending:${crypto.randomUUID()}`,
    metadata: { optimistic: true, status: "submitted" },
    parts,
    role: "user",
  };
}

function userMessageText(message: EveMessage): string {
  return message.parts
    .filter(
      (part): part is Extract<EveMessage["parts"][number], { type: "text" }> =>
        part.type === "text",
    )
    .map((part) => part.text)
    .join("");
}

function withPendingUserMessage(
  messages: readonly EveMessage[],
  pending: EveMessage | undefined,
): readonly EveMessage[] {
  if (!pending) return messages;
  if (messages.some((message) => message.metadata?.optimistic || message.id === pending.id)) {
    return messages;
  }
  // message.received can land in the projection before pending state clears.
  const pendingText = userMessageText(pending);
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index];
    if (message?.role !== "user") continue;
    if (userMessageText(message) === pendingText) return messages;
    break;
  }
  return [...messages, pending];
}

function activeTurnIdFromEvents(events: readonly MessageStreamEvent[]): string | undefined {
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const event = events[index];
    if (event === undefined) continue;
    if (event.type === "turn.started") return event.data.turnId;
    if (
      event.type === "turn.completed" ||
      event.type === "turn.cancelled" ||
      isCurrentTurnBoundaryEvent(event)
    ) {
      return undefined;
    }
    const data = "data" in event ? event.data : undefined;
    if (
      typeof data === "object" &&
      data !== null &&
      "turnId" in data &&
      typeof data.turnId === "string"
    ) {
      return data.turnId;
    }
  }
  return undefined;
}

function toErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong.";
}
