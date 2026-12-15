import { type ReactNode, useCallback } from "react";
import { toast } from "sonner";

import type { PromptInputMessage } from "@/components/ai-elements/prompt-input";
import { Marker, MarkerContent } from "@/components/ui/marker";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import {
  type Account,
  type AgentSettings,
  api,
  type Message,
  type Model,
  type Problem,
  type QueuedMessage,
} from "@/lib/api";
import { readClock } from "@/lib/clock";
import { SignInCard } from "./account";
import {
  AgentChatComposer,
  AgentChatEmpty,
  AgentChatHeader,
  AgentChatProblem,
} from "./agent-chat-ui";
import { AgentMessage } from "./agent-message";
import type { ComposerCommandId } from "./composer-command-menu";

const showError = (error: unknown) =>
  void toast.error(error instanceof Error ? error.message : "That didn’t work. Try again.");

export function AgentChat({
  account,
  accountMenu,
  chatId,
  choice,
  loaded,
  messages,
  models,
  modelsProblem,
  onCreateThread,
  onOpenThreads,
  onSent,
  onSettingsChange,
  queue,
  settings,
  title,
}: Readonly<{
  account?: Account;
  accountMenu: ReactNode;
  chatId: string;
  /** What the player chose. Empty when they left it to us. */
  choice: AgentSettings;
  loaded: boolean;
  messages: readonly Message[];
  models: readonly Model[];
  /** Why there are no models to choose from. */
  modelsProblem?: Problem;
  onCreateThread: () => void;
  onOpenThreads: () => void;
  onSent: () => void;
  onSettingsChange: (settings: AgentSettings) => void;
  queue: readonly QueuedMessage[];
  /** What answers: the choice, or the default. */
  settings: AgentSettings;
  title: string;
}>) {
  const path = `/api/chats/${chatId}`;
  const last = messages.at(-1);
  const isBusy = last?.state === "running";
  const isEmpty = messages.length === 0;
  const canChat = account === undefined || (account.signedIn && account.canUsePlan);

  const send = useCallback(
    async (message: PromptInputMessage, steer: boolean) => {
      if (!settings.model) throw new Error("ChatGPT isn’t ready yet. Try again in a moment.");
      await api("POST", `${path}/messages`, {
        ...message,
        clock: readClock(),
        model: choice.model,
        reasoning: choice.reasoning,
        steer,
      });
      onSent();
    },
    [choice.model, choice.reasoning, onSent, path, settings.model],
  );
  const retry = useCallback(
    () => void api("POST", `${path}/retry`, { clock: readClock() }).catch(showError),
    [path],
  );
  const stop = useCallback(() => void api("POST", `${path}/stop`).catch(showError), [path]);
  const removeQueued = useCallback(
    (id: string) => void api("DELETE", `${path}/queue/${id}`).catch(showError),
    [path],
  );
  const submit = useCallback(
    (message: PromptInputMessage, steer: boolean) =>
      send(message, steer).catch((error: unknown) => {
        showError(error);
        // Puts the text back in the composer.
        throw error;
      }),
    [send],
  );
  const sendSuggestion = useCallback(
    (text: string) => void send({ files: [], text }, false).catch(showError),
    [send],
  );
  const runCommand = useCallback(
    (command: ComposerCommandId) => {
      if (command === "new") onCreateThread();
      else if (command === "compact")
        toast.promise(api("POST", `${path}/sum-up`), {
          error: (error) => (error instanceof Error ? error.message : "That didn’t work."),
          loading: "Summing up the conversation…",
          success: "Summed up.",
        });
      else
        toast("Commands", {
          description: "Type / at the start of a message to see them.",
        });
    },
    [onCreateThread, path],
  );

  return (
    <main
      className="flex h-full min-h-0 flex-col overflow-hidden bg-background text-foreground"
      id="main-content"
    >
      <AgentChatHeader account={accountMenu} onOpenThreads={onOpenThreads} title={title} />

      {!loaded ? (
        <div className="min-h-0 flex-1" />
      ) : isEmpty ? (
        <AgentChatEmpty onSuggestion={models.length > 0 ? sendSuggestion : undefined} />
      ) : (
        <MessageScrollerProvider
          autoScroll
          defaultScrollPosition="last-anchor"
          scrollPreviousItemPeek={64}
        >
          <MessageScroller className="min-h-0 flex-1">
            <MessageScrollerViewport>
              <MessageScrollerContent
                aria-busy={isBusy}
                className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6"
              >
                {messages.map((message) => (
                  <MessageScrollerItem
                    key={message.id}
                    messageId={message.id}
                    scrollAnchor={message.role === "user"}
                  >
                    {message.state !== "failed" || message.parts.length > 0 ? (
                      <AgentMessage
                        canRegenerate={canChat && message === last && message.state === "done"}
                        message={message}
                        onAnswer={
                          canChat && message === last && message.state === "done"
                            ? sendSuggestion
                            : undefined
                        }
                        onRegenerate={retry}
                      />
                    ) : null}
                    {message.summary ? (
                      <Marker className="mt-4" variant="separator">
                        <MarkerContent>Summed up to here</MarkerContent>
                      </Marker>
                    ) : null}
                    {message === last && message.problem ? (
                      <AgentChatProblem onRetry={retry} problem={message.problem} />
                    ) : null}
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      )}

      {modelsProblem && account?.signedIn && !last?.problem ? (
        <div className="mx-auto w-full max-w-3xl shrink-0 px-4 sm:px-6">
          <AgentChatProblem problem={modelsProblem} />
        </div>
      ) : null}
      {account && !canChat ? (
        <SignInCard account={account} />
      ) : (
        <AgentChatComposer
          isBusy={isBusy}
          isEmpty={isEmpty}
          models={models}
          onCommand={runCommand}
          onRemoveQueued={removeQueued}
          onSettingsChange={onSettingsChange}
          onStop={stop}
          onSubmit={submit}
          queue={queue}
          settings={settings}
          usage={last?.summary ? undefined : messages.findLast((message) => message.usage)?.usage}
        />
      )}
    </main>
  );
}
