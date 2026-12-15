"use client";

import type { ClientSessionState, MessageStreamEvent } from "eve/client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { startTransition, useCallback, useEffect, useMemo, useReducer, useRef } from "react";

import type { AgentSettings } from "@/lib/agent-settings";
import { DEFAULT_THREAD_ICON_ID, type ThreadIconId, isThreadIconId } from "@/lib/thread-icons";
import {
  appendStoredThreadEvents,
  type ChatThread,
  clearLegacyChatThreads,
  createDraftThread,
  createStoredThread,
  deleteStoredThread,
  FALLBACK_THREAD_TITLE,
  firstMessageFromThread,
  GENERATING_THREAD_TITLE,
  getThreadClientId,
  listStoredThreads,
  loadLegacyChatThreads,
  NEW_THREAD_TITLE,
  replaceStoredThreadEvents,
  threadClientHeaders,
  updateStoredThread,
} from "./chat-thread-store";

type ThreadViewState = {
  activeThreadId?: string;
  draft?: ChatThread;
  hydrated: boolean;
  threads: ChatThread[];
};

type ThreadViewAction =
  | { fallback: ChatThread; requestedThreadId: string | null; type: "navigate" }
  | { draft: ChatThread; type: "open-draft" }
  | { threadId: string; type: "select" }
  | { thread: ChatThread; type: "promote-draft" }
  | { threadId: string; type: "remove" }
  | { activeThreadId?: string; thread: ChatThread; type: "restore" }
  | {
      fallback: ChatThread;
      requestedThreadId: string | null;
      threads: ChatThread[];
      type: "synchronize";
    }
  | { threadId: string; type: "update"; update: (thread: ChatThread) => ChatThread };

const initialState: ThreadViewState = {
  hydrated: false,
  threads: [],
};

function threadViewReducer(state: ThreadViewState, action: ThreadViewAction): ThreadViewState {
  switch (action.type) {
    case "navigate": {
      if (action.requestedThreadId) {
        const requested = state.threads.find((thread) => thread.id === action.requestedThreadId);
        return requested && requested.id !== state.activeThreadId
          ? { ...state, activeThreadId: requested.id }
          : state;
      }
      const draft = state.draft ?? action.fallback;
      return draft.id === state.activeThreadId && state.draft
        ? state
        : { ...state, activeThreadId: draft.id, draft };
    }
    case "open-draft":
      return { ...state, activeThreadId: action.draft.id, draft: action.draft };
    case "select":
      return state.threads.some((thread) => thread.id === action.threadId)
        ? { ...state, activeThreadId: action.threadId }
        : state;
    case "promote-draft":
      return {
        ...state,
        activeThreadId: action.thread.id,
        draft: state.draft?.id === action.thread.id ? undefined : state.draft,
        threads: [
          action.thread,
          ...state.threads.filter((thread) => thread.id !== action.thread.id),
        ],
      };
    case "remove":
      return {
        ...state,
        threads: state.threads.filter((thread) => thread.id !== action.threadId),
      };
    case "restore":
      return {
        ...state,
        activeThreadId: action.activeThreadId ?? state.activeThreadId,
        threads: [
          action.thread,
          ...state.threads.filter((thread) => thread.id !== action.thread.id),
        ],
      };
    case "synchronize": {
      if (!state.hydrated) {
        const requested = action.threads.find((thread) => thread.id === action.requestedThreadId);
        return {
          activeThreadId: requested?.id ?? action.fallback.id,
          draft: requested ? undefined : action.fallback,
          hydrated: true,
          threads: action.threads,
        };
      }
      const activeStillExists =
        state.activeThreadId === state.draft?.id ||
        action.threads.some((thread) => thread.id === state.activeThreadId);
      const fallbackDraft = state.draft ?? action.fallback;
      const draft = activeStillExists ? state.draft : fallbackDraft;
      return {
        ...state,
        activeThreadId: activeStillExists ? state.activeThreadId : fallbackDraft.id,
        draft,
        threads: action.threads,
      };
    }
    case "update": {
      if (state.draft?.id === action.threadId) {
        return { ...state, draft: action.update(state.draft) };
      }
      return {
        ...state,
        threads: state.threads.map((thread) =>
          thread.id === action.threadId ? action.update(thread) : thread,
        ),
      };
    }
  }
  return state;
}

function isThreadTitleResponse(value: unknown): value is { icon: ThreadIconId; title: string } {
  return (
    typeof value === "object" &&
    value !== null &&
    "title" in value &&
    typeof value.title === "string" &&
    value.title.length > 0 &&
    "icon" in value &&
    typeof value.icon === "string" &&
    isThreadIconId(value.icon)
  );
}

export function useChatThreads() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedThreadId = searchParams.get("thread");
  const initialRequestedThreadId = useRef(requestedThreadId);
  const reconciledUrlThreadId = useRef(requestedThreadId);
  const pendingNavigationThreadId = useRef<string | null | undefined>(undefined);
  const [state, dispatch] = useReducer(threadViewReducer, initialState);
  const titleRequests = useRef(new Set<string>());
  const manuallyRenamedThreadIds = useRef(new Set<string>());
  const threadWrites = useRef(new Map<string, Promise<void>>());
  const persistedSessionIds = useRef(new Map<string, string>());
  const liveEvents = useRef(new Map<string, MessageStreamEvent[]>());
  const liveEventIds = useRef(new Map<string, Set<string>>());
  const liveSessions = useRef(new Map<string, ClientSessionState>());
  const pendingEvents = useRef(new Map<string, MessageStreamEvent[]>());
  const eventFlushTimers = useRef(new Map<string, number>());
  const deletedThreadIds = useRef(new Set<string>());
  const persistenceRevision = useRef(0);

  const queueThreadWrite = useCallback((threadId: string, write: () => Promise<unknown>) => {
    persistenceRevision.current += 1;
    const previous = threadWrites.current.get(threadId) ?? Promise.resolve();
    const next = previous
      .catch(() => undefined)
      .then(write)
      .then(() => undefined);
    threadWrites.current.set(threadId, next);
    void next
      .catch((error: unknown) => {
        console.error("Failed to persist conversation", error);
      })
      .finally(() => {
        if (threadWrites.current.get(threadId) === next) threadWrites.current.delete(threadId);
      });
    return next;
  }, []);

  const loadThreads = useCallback(async () => {
    for (;;) {
      await Promise.allSettled(threadWrites.current.values());
      const revision = persistenceRevision.current;
      const storedThreads = await listStoredThreads();
      if (revision !== persistenceRevision.current || threadWrites.current.size > 0) continue;

      for (const thread of storedThreads) {
        if (thread.session) persistedSessionIds.current.set(thread.id, thread.session.sessionId);
      }
      dispatch({
        fallback: createDraftThread(),
        requestedThreadId: initialRequestedThreadId.current,
        threads: storedThreads.filter(isStoredThreadVisible),
        type: "synchronize",
      });
      return;
    }
  }, []);

  // The change stream reconnects by itself and then sends a message, so a failed load is retried.
  const synchronizeThreads = useCallback(
    () =>
      loadThreads().catch((error: unknown) => {
        console.error("Failed to load conversations", error);
      }),
    [loadThreads],
  );

  useEffect(() => {
    void importLegacyChatThreads().then(synchronizeThreads);

    const changes = new EventSource(
      `/api/threads/stream?client=${encodeURIComponent(getThreadClientId())}`,
    );
    const synchronizeAfterChange = () => void synchronizeThreads();
    changes.addEventListener("message", synchronizeAfterChange);
    const synchronizeWhenFocused = () => void synchronizeThreads();
    window.addEventListener("focus", synchronizeWhenFocused);

    return () => {
      changes.close();
      window.removeEventListener("focus", synchronizeWhenFocused);
    };
  }, [synchronizeThreads]);

  useEffect(() => {
    if (!state.hydrated) return;
    if (pendingNavigationThreadId.current !== undefined) {
      if (pendingNavigationThreadId.current === requestedThreadId) {
        pendingNavigationThreadId.current = undefined;
        reconciledUrlThreadId.current = requestedThreadId;
      }
      return;
    }
    if (reconciledUrlThreadId.current === requestedThreadId) return;
    reconciledUrlThreadId.current = requestedThreadId;
    startTransition(() => {
      dispatch({
        fallback: createDraftThread(),
        requestedThreadId,
        type: "navigate",
      });
    });
  }, [requestedThreadId, state.hydrated]);

  const updateThread = useCallback(
    (threadId: string, update: (thread: ChatThread) => ChatThread) =>
      dispatch({ threadId, type: "update", update }),
    [],
  );

  const flushThreadEvents = useCallback(
    (threadId: string) => {
      const timer = eventFlushTimers.current.get(threadId);
      if (timer !== undefined) window.clearTimeout(timer);
      eventFlushTimers.current.delete(threadId);

      const events = pendingEvents.current.get(threadId);
      if (!events?.length || deletedThreadIds.current.has(threadId)) return;
      pendingEvents.current.delete(threadId);
      void queueThreadWrite(threadId, () => appendStoredThreadEvents(threadId, events));
    },
    [queueThreadWrite],
  );

  const generateThreadTitle = useCallback(
    async (threadId: string, message: string, after: Promise<void> = Promise.resolve()) => {
      if (titleRequests.current.has(threadId)) return;
      titleRequests.current.add(threadId);
      updateThread(threadId, (thread) => ({ ...thread, title: GENERATING_THREAD_TITLE }));

      let title = FALLBACK_THREAD_TITLE;
      let icon = DEFAULT_THREAD_ICON_ID;
      let titleGenerated = false;

      try {
        await after;
        const response = await fetch("/api/thread-title", {
          body: JSON.stringify({ message, threadId }),
          headers: threadClientHeaders({ "Content-Type": "application/json" }),
          method: "POST",
        });
        const result: unknown = await response.json();
        if (!response.ok || !isThreadTitleResponse(result)) {
          throw new Error("The title endpoint returned an invalid response.");
        }
        title = result.title;
        icon = result.icon;
        titleGenerated = true;
      } catch (error) {
        console.warn(
          "Using fallback conversation metadata:",
          error instanceof Error ? error.message : String(error),
        );
      }

      if (deletedThreadIds.current.has(threadId)) return;
      updateThread(threadId, (thread) =>
        thread.title === GENERATING_THREAD_TITLE
          ? { ...thread, icon, title, titleGenerated }
          : thread,
      );
      if (!titleGenerated && !manuallyRenamedThreadIds.current.has(threadId)) {
        void queueThreadWrite(threadId, () =>
          updateStoredThread(threadId, { icon, title, titleGenerated }),
        );
      }
    },
    [queueThreadWrite, updateThread],
  );

  useEffect(() => {
    if (!state.hydrated) return;
    for (const thread of state.threads) {
      if (thread.titleGenerated || titleRequests.current.has(thread.id)) continue;
      const firstMessage = firstMessageFromThread(thread);
      if (firstMessage) void generateThreadTitle(thread.id, firstMessage);
    }
  }, [generateThreadTitle, state.hydrated, state.threads]);

  const sortedThreads = useMemo(() => {
    // Copy before sorting so reducer state remains immutable.
    // oxlint-disable-next-line unicorn/no-array-sort
    return [...state.threads].sort(
      (left, right) =>
        Number(right.pinned) - Number(left.pinned) || right.updatedAt.localeCompare(left.updatedAt),
    );
  }, [state.threads]);

  const selectedThread =
    state.draft?.id === state.activeThreadId
      ? state.draft
      : state.threads.find((thread) => thread.id === state.activeThreadId);
  const activeThread = useMemo(() => {
    if (!selectedThread) return undefined;
    const streamedEvents = liveEvents.current.get(selectedThread.id);
    const streamedSession = liveSessions.current.get(selectedThread.id);
    if (!streamedEvents && !streamedSession) return selectedThread;
    const eventIds = new Set(selectedThread.events.map((event) => event.meta.id));
    return {
      ...selectedThread,
      events: [
        ...selectedThread.events,
        ...(streamedEvents?.filter((event) => !eventIds.has(event.meta.id)) ?? []),
      ],
      session: streamedSession ?? selectedThread.session,
    };
  }, [selectedThread]);

  const threadHref = useCallback(
    (threadId: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.delete("mode");
      params.delete("duty");
      params.delete("view");
      params.delete("encounter");
      params.set("thread", threadId);
      return `${pathname}?${params.toString()}`;
    },
    [pathname, searchParams],
  );

  const createThread = useCallback(() => {
    const draft = state.draft ?? createDraftThread();
    startTransition(() => dispatch({ draft, type: "open-draft" }));
    pendingNavigationThreadId.current = requestedThreadId === null ? undefined : null;
    if (requestedThreadId === null) reconciledUrlThreadId.current = null;
    router.push(pathname, { scroll: false });
  }, [pathname, requestedThreadId, router, state.draft]);

  const selectThread = useCallback(
    (threadId: string) => {
      pendingNavigationThreadId.current = requestedThreadId === threadId ? undefined : threadId;
      if (requestedThreadId === threadId) reconciledUrlThreadId.current = threadId;
      startTransition(() => dispatch({ threadId, type: "select" }));
    },
    [requestedThreadId],
  );

  const handleMessageStart = useCallback(
    (threadId: string, message: string) => {
      const thread =
        state.draft?.id === threadId
          ? state.draft
          : state.threads.find((candidate) => candidate.id === threadId);
      if (!thread) return false;

      const updatedAt = new Date().toISOString();
      const needsTitle = !thread.titleGenerated;
      const updatedThread = {
        ...thread,
        title: needsTitle ? GENERATING_THREAD_TITLE : thread.title,
        updatedAt,
      };
      const isDraft = state.draft?.id === threadId;
      dispatch(
        isDraft
          ? { thread: updatedThread, type: "promote-draft" }
          : { threadId, type: "update", update: () => updatedThread },
      );

      const persistence = isDraft
        ? queueThreadWrite(threadId, () => createStoredThread(updatedThread))
        : queueThreadWrite(threadId, () => updateStoredThread(threadId, { updatedAt }));
      if (needsTitle) void generateThreadTitle(threadId, message, persistence);
      return { isDraft, persistence };
    },
    [generateThreadTitle, queueThreadWrite, state.draft, state.threads],
  );

  const handleSettingsChange = useCallback(
    (threadId: string, settings: AgentSettings) => {
      updateThread(threadId, (thread) => ({ ...thread, ...settings }));
      if (state.draft?.id !== threadId) {
        void queueThreadWrite(threadId, () => updateStoredThread(threadId, settings));
      }
    },
    [queueThreadWrite, state.draft?.id, updateThread],
  );

  const toggleThreadPin = useCallback(
    (thread: ChatThread) => {
      const pinned = !thread.pinned;
      updateThread(thread.id, (current) => ({ ...current, pinned }));
      const persistence = queueThreadWrite(thread.id, () =>
        updateStoredThread(thread.id, { pinned }),
      );
      void persistence.catch(() => {
        updateThread(thread.id, (current) =>
          current.pinned === pinned ? { ...current, pinned: thread.pinned } : current,
        );
      });
    },
    [queueThreadWrite, updateThread],
  );

  const renameThread = useCallback(
    async (thread: ChatThread, nextTitle: string) => {
      const title = nextTitle.trim();
      if (title.length === 0) throw new Error("Enter a conversation name.");
      if (title.length > 120)
        throw new Error("Conversation names must be 120 characters or fewer.");
      if (title === thread.title) return;

      manuallyRenamedThreadIds.current.add(thread.id);
      updateThread(thread.id, (current) => ({ ...current, title, titleGenerated: true }));
      try {
        await queueThreadWrite(thread.id, () =>
          updateStoredThread(thread.id, { title, titleGenerated: true }),
        );
      } catch (error) {
        manuallyRenamedThreadIds.current.delete(thread.id);
        updateThread(thread.id, (current) =>
          current.title === title
            ? { ...current, title: thread.title, titleGenerated: thread.titleGenerated }
            : current,
        );
        throw error;
      }
    },
    [queueThreadWrite, updateThread],
  );

  const handleThreadEvent = useCallback(
    (threadId: string, event: MessageStreamEvent) => {
      if (deletedThreadIds.current.has(threadId)) return;
      const eventIds = liveEventIds.current.get(threadId) ?? new Set<string>();
      if (eventIds.has(event.meta.id)) return;
      eventIds.add(event.meta.id);
      liveEventIds.current.set(threadId, eventIds);
      const events = liveEvents.current.get(threadId) ?? [];
      events.push(event);
      liveEvents.current.set(threadId, events);
      const pending = pendingEvents.current.get(threadId) ?? [];
      pending.push(event);
      pendingEvents.current.set(threadId, pending);
      if (!eventFlushTimers.current.has(threadId)) {
        const timer = window.setTimeout(() => flushThreadEvents(threadId), 400);
        eventFlushTimers.current.set(threadId, timer);
      }
    },
    [flushThreadEvents],
  );

  const handleSessionChange = useCallback(
    (threadId: string, session: ClientSessionState | undefined) => {
      if (!session || deletedThreadIds.current.has(threadId)) return;
      liveSessions.current.set(threadId, session);
      if (persistedSessionIds.current.get(threadId) === session.sessionId) return;
      persistedSessionIds.current.set(threadId, session.sessionId);
      void queueThreadWrite(threadId, () =>
        updateStoredThread(threadId, {
          session: { sessionId: session.sessionId, streamIndex: 0 },
        }),
      );
    },
    [queueThreadWrite],
  );

  const handleThreadFinish = useCallback(
    (
      threadId: string,
      events: readonly MessageStreamEvent[],
      session: ClientSessionState | undefined,
    ) => {
      if (deletedThreadIds.current.has(threadId)) return;
      flushThreadEvents(threadId);
      liveEvents.current.delete(threadId);
      liveEventIds.current.delete(threadId);
      liveSessions.current.delete(threadId);
      const updatedAt = new Date().toISOString();
      updateThread(threadId, (thread) => ({
        ...thread,
        events: [...events],
        session,
        updatedAt,
      }));
      void queueThreadWrite(threadId, () => replaceStoredThreadEvents(threadId, events, session));
    },
    [flushThreadEvents, queueThreadWrite, updateThread],
  );

  const deleteThread = useCallback(
    (thread: ChatThread) => {
      const wasActive = state.activeThreadId === thread.id;
      deletedThreadIds.current.add(thread.id);
      dispatch({ threadId: thread.id, type: "remove" });
      liveEvents.current.delete(thread.id);
      liveEventIds.current.delete(thread.id);
      liveSessions.current.delete(thread.id);
      pendingEvents.current.delete(thread.id);
      const timer = eventFlushTimers.current.get(thread.id);
      if (timer !== undefined) window.clearTimeout(timer);
      eventFlushTimers.current.delete(thread.id);

      if (wasActive) {
        dispatch({ draft: state.draft ?? createDraftThread(), type: "open-draft" });
      }

      const deletion = queueThreadWrite(thread.id, () => deleteStoredThread(thread.id));
      void deletion.catch(() => {
        deletedThreadIds.current.delete(thread.id);
        dispatch({
          activeThreadId: wasActive ? thread.id : undefined,
          thread,
          type: "restore",
        });
      });
      return wasActive;
    },
    [queueThreadWrite, state.activeThreadId, state.draft],
  );

  const deleteThreadAndNavigate = useCallback(
    (thread: ChatThread) => {
      if (!deleteThread(thread)) return;
      pendingNavigationThreadId.current = null;
      router.replace(pathname, { scroll: false });
    },
    [deleteThread, pathname, router],
  );

  const handleMessageStartAndNavigate = useCallback(
    async (threadId: string, message: string) => {
      const started = handleMessageStart(threadId, message);
      if (!started) return;
      if (started.isDraft) {
        pendingNavigationThreadId.current = threadId;
        router.replace(threadHref(threadId), { scroll: false });
      }
      await started.persistence;
    },
    [handleMessageStart, router, threadHref],
  );

  return {
    activeThread,
    createThread,
    deleteThread: deleteThreadAndNavigate,
    handleMessageStart: handleMessageStartAndNavigate,
    handleSettingsChange,
    handleSessionChange,
    handleThreadEvent,
    handleThreadFinish,
    renameThread,
    selectThread,
    sortedThreads,
    threadHref,
    threads: state.hydrated ? state.threads : undefined,
    toggleThreadPin,
  };
}

/** Moves conversations that older versions kept in the browser into the database. */
async function importLegacyChatThreads() {
  const threads = loadLegacyChatThreads();
  if (threads.length === 0) return;
  const results = await Promise.allSettled(threads.map((thread) => createStoredThread(thread)));
  if (results.every((result) => result.status === "fulfilled")) clearLegacyChatThreads();
  else console.error("Some conversations could not be imported from browser storage.");
}

function isStoredThreadVisible(thread: ChatThread) {
  return (
    thread.title !== NEW_THREAD_TITLE ||
    thread.session !== undefined ||
    firstMessageFromThread(thread) !== undefined
  );
}
