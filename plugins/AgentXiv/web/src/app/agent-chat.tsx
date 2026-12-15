import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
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
  useMessageScroller,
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
  AgentChatGreeting,
  AgentChatHeader,
  AgentChatIdeas,
  AgentChatProblem,
} from "./agent-chat-ui";
import { AgentMessage } from "./agent-message";
import type { ComposerCommandId } from "./composer-command-menu";

const showError = (error: unknown) =>
  void toast.error(error instanceof Error ? error.message : "That didn’t work. Try again.");

export function AgentChat({
  account,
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
  panelShown,
  queue,
  settings,
  title,
}: Readonly<{
  account?: Account;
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
  /** The list of chats is beside this one, with the title in it. */
  panelShown: boolean;
  /** Nothing until it has a first message. */
  title?: string;
}>) {
  const path = `/api/chats/${chatId}`;
  const last = messages.at(-1);
  const isBusy = last?.state === "running";
  const isEmpty = messages.length === 0;
  const canChat = account === undefined || (account.signedIn && account.canUsePlan);

  const composerRef = useRef<HTMLDivElement>(null);
  const sentFrom = useRef<number>(undefined);

  // The first message brings the composer from the middle of the page to its end.
  useLayoutEffect(() => {
    const from = sentFrom.current;
    const composer = composerRef.current;
    if (isEmpty || from === undefined || !composer) return;
    sentFrom.current = undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    composer.animate(
      { translate: [`0 ${from - composer.getBoundingClientRect().top}px`, "0 0"] },
      { duration: 340, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }, [isEmpty]);

  const send = useCallback(
    async (message: PromptInputMessage, steer: boolean) => {
      sentFrom.current = composerRef.current?.getBoundingClientRect().top;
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
      <AgentChatHeader onOpenThreads={onOpenThreads} panelShown={panelShown} title={title} />

      {!loaded ? (
        <div className="min-h-0 flex-1" />
      ) : isEmpty ? (
        <AgentChatGreeting />
      ) : (
        <MessageScrollerProvider
          autoScroll
          defaultScrollPosition="last-anchor"
          scrollPreviousItemPeek={64}
        >
          <ScrollToSent messages={messages} />
          <MessageScroller className="min-h-0 flex-1">
            <MessageScrollerViewport>
              <MessageScrollerContent
                aria-busy={isBusy}
                className="mx-auto w-full max-w-[46rem] px-4 pt-8 pb-6 sm:px-6"
              >
                {messages.map((message) => (
                  <MessageScrollerItem
                    key={message.id}
                    messageId={message.id}
                    // Only a chat's first answer fills the page downwards. Later ones are followed to the end.
                    scrollAnchor={message === messages[0]}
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
        <div className="mx-auto w-full max-w-[46rem] shrink-0 px-4 sm:px-6">
          <AgentChatProblem problem={modelsProblem} />
        </div>
      ) : null}
      {account && !canChat ? (
        <SignInCard account={account} />
      ) : (
        <AgentChatComposer
          isBusy={isBusy}
          models={models}
          onCommand={runCommand}
          onRemoveQueued={removeQueued}
          onSettingsChange={onSettingsChange}
          onStop={stop}
          onSubmit={submit}
          queue={queue}
          ref={composerRef}
          settings={settings}
          usage={last?.summary ? undefined : messages.findLast((message) => message.usage)?.usage}
        />
      )}
      {loaded && isEmpty ? (
        <AgentChatIdeas onIdea={canChat && models.length > 0 ? sendSuggestion : undefined} />
      ) : null}
    </main>
  );
}

/** A message that the player sends brings them back to the end, wherever they were reading. */
function ScrollToSent({ messages }: Readonly<{ messages: readonly Message[] }>) {
  const { scrollToEnd } = useMessageScroller();
  const sentId = messages.findLast((message) => message.role === "user")?.id;
  const seen = useRef(sentId);

  useEffect(() => {
    if (seen.current === sentId) return;
    seen.current = sentId;
    const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollToEnd({ behavior: isCalm ? "auto" : "smooth" });
  }, [scrollToEnd, sentId]);
  return null;
}
