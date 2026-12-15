"use client";

import type { ClientSessionState, EveMessage, MessageStreamEvent } from "eve/client";
import { useCallback, useMemo } from "react";
import { toast } from "sonner";

import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import {
  AgentChatComposer,
  AgentChatEmpty,
  AgentChatError,
  AgentChatHeader,
  AgentChatLocked,
  type ComposerContextMetrics,
} from "./agent-chat-ui";
import type { ComposerCommandId } from "./composer-command-menu";
import { AgentMessage } from "./agent-message";
import { AgentInputRequestCard } from "./agent-message-actions";
import { AgentWorkingIndicator } from "./agent-turn-activity";
import type { ChatThread } from "./chat-thread-store";
import type { AgentSettings } from "@/lib/agent-settings";
import { useAgentChat } from "./use-agent-chat";

type AgentChatProps = {
  onMessageStart: (threadId: string, message: string) => void | Promise<void>;
  onCreateThread: () => void;
  onOpenThreads: () => void;
  onSettingsChange: (threadId: string, settings: AgentSettings) => void;
  onSessionChange: (threadId: string, session: ClientSessionState | undefined) => void;
  onThreadEvent: (threadId: string, event: MessageStreamEvent) => void;
  onThreadFinish: (
    threadId: string,
    events: readonly MessageStreamEvent[],
    session: ClientSessionState | undefined,
  ) => void;
  raidModeHref: string;
  thread: ChatThread;
};

export function AgentChat({
  onCreateThread,
  onMessageStart,
  onOpenThreads,
  onSettingsChange,
  onSessionChange,
  onThreadEvent,
  onThreadFinish,
  raidModeHref,
  thread,
}: Readonly<AgentChatProps>) {
  const chat = useAgentChat({
    onMessageStart,
    onSessionChange,
    onThreadEvent,
    onThreadFinish,
    thread,
  });
  const isEmpty = chat.messages.length === 0;
  const submitStatus = chat.isBusy && chat.cancellationState !== "idle" ? "submitted" : chat.status;
  const turnTimings = useMemo(() => getTurnTimings(chat.events), [chat.events]);
  const activeTurnId = useMemo(() => getActiveTurnId(chat.events), [chat.events]);
  const latestTurnFailed = useMemo(() => hasLatestTurnFailed(chat.events), [chat.events]);
  const activeTurnHasAssistantOutput =
    activeTurnId !== undefined &&
    chat.messages.some(
      (message) =>
        message.role !== "user" &&
        message.metadata?.turnId === activeTurnId &&
        messageHasVisibleOutput(message),
    );
  const showWorkingIndicator =
    chat.isBusy && activeTurnId !== undefined && !activeTurnHasAssistantOutput;
  const visibleMessages = chat.messages.filter(
    (message) =>
      message.role === "user" ||
      messageHasVisibleOutput(message) ||
      (message.metadata?.turnId !== undefined &&
        turnTimings.get(message.metadata.turnId)?.cancelled === true),
  );
  const pendingInputRequest = getPendingInputRequest(chat.messages);
  const contextMetrics = useMemo(() => getContextMetrics(chat.events), [chat.events]);
  const lastUserMessage = findLastUserMessage(chat.messages);
  const lastAssistantMessage = findLastAssistantMessage(chat.messages);

  const changeSettings = useCallback(
    (settings: AgentSettings) => onSettingsChange(thread.id, settings),
    [onSettingsChange, thread.id],
  );

  const runComposerCommand = useCallback(
    async (command: ComposerCommandId) => {
      try {
        switch (command) {
          case "new":
            onCreateThread();
            return;
          case "compact":
            await chat.compactContext();
            toast.success("Context compaction requested.");
            return;
          case "clear":
            await chat.clearContext();
            toast.success("Conversation context cleared.");
            return;
          case "help":
            toast("Composer commands", {
              description: "Use / for commands and $ to mention an agent skill.",
            });
        }
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "The command couldn’t be completed.");
      }
    },
    [chat, onCreateThread],
  );

  const retryLastTurn = useCallback(() => {
    if (!lastUserMessage) return;
    void chat.retryMessage(lastUserMessage).catch((error: unknown) => {
      toast.error(error instanceof Error ? error.message : "The turn couldn’t be retried.");
    });
  }, [chat, lastUserMessage]);

  return (
    <main
      className="flex h-full min-h-0 flex-col overflow-hidden bg-background text-foreground"
      id="main-content"
    >
      <AgentChatHeader
        onOpenThreads={onOpenThreads}
        raidModeHref={raidModeHref}
        title={thread.title}
      />

      {chat.lockedByOther ? <AgentChatLocked /> : null}
      {chat.errorMessage ? (
        <AgentChatError
          message={chat.errorMessage}
          onRetry={
            latestTurnFailed && !chat.isBusy && !chat.lockedByOther && lastUserMessage
              ? retryLastTurn
              : undefined
          }
        />
      ) : null}

      {isEmpty ? (
        <AgentChatEmpty onSuggestion={chat.sendSuggestion} />
      ) : (
        <MessageScrollerProvider
          autoScroll
          defaultScrollPosition="last-anchor"
          scrollPreviousItemPeek={64}
        >
          <MessageScroller className="min-h-0 flex-1">
            <MessageScrollerViewport>
              <MessageScrollerContent
                aria-busy={chat.isBusy}
                className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6"
              >
                {visibleMessages.map((message) => {
                  const turnTiming =
                    message.metadata?.turnId === undefined
                      ? undefined
                      : turnTimings.get(message.metadata.turnId);
                  return (
                    <MessageScrollerItem
                      key={message.id}
                      messageId={message.id}
                      scrollAnchor={message.role === "user"}
                    >
                      <AgentMessage
                        canRespond={!chat.isBusy}
                        canRegenerate={
                          !chat.isBusy &&
                          !chat.lockedByOther &&
                          message.id === lastAssistantMessage?.id &&
                          lastUserMessage !== undefined
                        }
                        durationSeconds={turnTiming?.durationSeconds}
                        isCancelled={turnTiming?.cancelled === true}
                        isStreaming={
                          chat.status === "streaming" && message.id === chat.messages.at(-1)?.id
                        }
                        message={message}
                        onRegenerate={retryLastTurn}
                        onInputResponses={chat.respond}
                        pinnedInputRequestId={pendingInputRequest?.toolCallId}
                        showSendingStatus={activeTurnId === undefined}
                        startedAt={turnTiming?.startedAt}
                      />
                    </MessageScrollerItem>
                  );
                })}
                {showWorkingIndicator ? (
                  <MessageScrollerItem key="agent-working" messageId={`working:${activeTurnId}`}>
                    <AgentWorkingIndicator />
                  </MessageScrollerItem>
                ) : null}
              </MessageScrollerContent>
              {pendingInputRequest ? (
                <AgentInputRequestCard
                  canRespond={!chat.isBusy}
                  onInputResponses={chat.respond}
                  part={pendingInputRequest}
                />
              ) : null}
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      )}

      <AgentChatComposer
        contextMetrics={contextMetrics}
        contextWindowTokens={chat.capabilities.contextWindowTokens}
        disabled={chat.lockedByOther}
        isBusy={chat.isBusy}
        isEmpty={isEmpty}
        model={thread.model}
        onRemoveQueued={chat.removeQueuedMessage}
        onSteer={chat.steer}
        onStop={chat.requestCancellation}
        onSettingsChange={changeSettings}
        onSubmit={chat.submit}
        onCommand={runComposerCommand}
        queue={chat.queue}
        reasoning={thread.reasoning}
        status={submitStatus}
        skills={chat.capabilities.skills}
        steering={chat.steering}
      />
    </main>
  );
}

function findLastUserMessage(messages: readonly EveMessage[]) {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    if (messages[index]?.role === "user") return messages[index];
  }
  return undefined;
}

function findLastAssistantMessage(messages: readonly EveMessage[]) {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index];
    if (message && message.role !== "user" && messageHasVisibleOutput(message)) {
      return message;
    }
  }
  return undefined;
}

type DynamicToolPart = Extract<EveMessage["parts"][number], { type: "dynamic-tool" }>;

function getPendingInputRequest(messages: readonly EveMessage[]): DynamicToolPart | undefined {
  for (let messageIndex = messages.length - 1; messageIndex >= 0; messageIndex -= 1) {
    const message = messages[messageIndex];
    if (!message || message.role === "user") continue;

    for (let partIndex = message.parts.length - 1; partIndex >= 0; partIndex -= 1) {
      const part = message.parts[partIndex];
      if (
        part?.type === "dynamic-tool" &&
        part.toolMetadata?.eve?.inputRequest !== undefined &&
        part.toolMetadata.eve.inputResponse === undefined
      ) {
        return part;
      }
    }
  }

  return undefined;
}

function getContextMetrics(events: readonly MessageStreamEvent[]): ComposerContextMetrics {
  let cacheReadTokens = 0;
  let cacheWriteTokens = 0;
  let inputTokens = 0;
  let outputTokens = 0;
  let usedTokens = 0;

  for (const event of events) {
    if (event.type === "context.cleared" || event.type === "compaction.completed") {
      usedTokens = 0;
      continue;
    }
    if (event.type !== "step.completed" || !event.data.usage) continue;
    const usage = event.data.usage;
    inputTokens += usage.inputTokens ?? 0;
    outputTokens += usage.outputTokens ?? 0;
    cacheReadTokens += usage.cacheReadTokens ?? 0;
    cacheWriteTokens += usage.cacheWriteTokens ?? 0;
    usedTokens = usage.inputTokens ?? usedTokens;
  }

  return { cacheReadTokens, cacheWriteTokens, inputTokens, outputTokens, usedTokens };
}

type TurnTiming = {
  cancelled?: boolean;
  durationSeconds?: number;
  startedAt: number;
};

function getActiveTurnId(events: readonly MessageStreamEvent[]): string | undefined {
  let activeTurnId: string | undefined;

  for (const event of events) {
    if (event.type === "turn.started") {
      activeTurnId = event.data.turnId;
      continue;
    }

    if (
      activeTurnId !== undefined &&
      (event.type === "turn.completed" ||
        event.type === "turn.failed" ||
        event.type === "turn.cancelled") &&
      event.data.turnId === activeTurnId
    ) {
      activeTurnId = undefined;
    }
  }

  return activeTurnId;
}

function hasLatestTurnFailed(events: readonly MessageStreamEvent[]) {
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const event = events[index];
    if (event?.type === "turn.failed" || event?.type === "session.failed") return true;
    if (
      event?.type === "turn.completed" ||
      event?.type === "turn.cancelled" ||
      event?.type === "session.waiting" ||
      event?.type === "session.completed"
    ) {
      return false;
    }
  }
  return false;
}

function messageHasVisibleOutput(message: EveMessage) {
  return message.parts.some((part) => {
    if (part.type === "step-start") return false;
    if (part.type === "text") return part.text.trim().length > 0;
    return true;
  });
}

function getTurnTimings(events: readonly MessageStreamEvent[]) {
  const timings = new Map<string, TurnTiming>();

  for (const event of events) {
    if (event.type === "turn.started") {
      timings.set(event.data.turnId, { startedAt: Date.parse(event.meta.at) });
      continue;
    }

    if (
      event.type !== "turn.completed" &&
      event.type !== "turn.failed" &&
      event.type !== "turn.cancelled"
    ) {
      continue;
    }

    const timing = timings.get(event.data.turnId);
    if (timing === undefined) continue;
    timing.durationSeconds = Math.max(
      0,
      Math.round((Date.parse(event.meta.at) - timing.startedAt) / 1000),
    );
    if (event.type === "turn.cancelled") timing.cancelled = true;
  }

  return timings;
}
