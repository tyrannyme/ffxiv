import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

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
} from "@/lib/api";
import { readClock } from "@/lib/clock";
import { readForSending } from "@/lib/draft-files";
import { SignInCard } from "./account";
import {
  AgentChatGreeting,
  AgentChatHeader,
  AgentChatIdeas,
  AgentChatProblem,
} from "./agent-chat-ui";
import { AgentMessage } from "./agent-message";
import { Composer } from "./composer";
import type { ComposerCommandId } from "./composer-command-menu";
import { QueuedMessages } from "./queued-messages";
import { hasPlace, ScrollMemory } from "./scroll-memory";
import { endEdit, findEdit, readMessage, rescueEdit, startEdit } from "./use-draft";
import { type Outgoing, useSending } from "./use-sending";

const showError = (error: unknown) =>
  void toast.error(error instanceof Error ? error.message : "That didn’t work. Try again.");

export function AgentChat({
  account,
  chatId,
  choice,
  draftKey,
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
  /** Where the unsent message is kept. */
  draftKey: string;
  loaded: boolean;
  messages: readonly Message[];
  models: readonly Model[];
  /** Why there are no models to choose from. */
  modelsProblem?: Problem;
  onCreateThread: () => void;
  onOpenThreads: () => void;
  onSent: () => void;
  onSettingsChange: (settings: AgentSettings) => void;
  queue: readonly Message[];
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
  const canChat = account === undefined || (account.signedIn && account.canUsePlan);

  const composerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [isRestoring, setIsRestoring] = useState(() => hasPlace(chatId));
  const endRestoring = useCallback(() => setIsRestoring(false), []);
  const sentFrom = useRef<number>(undefined);

  const deliver = useCallback(
    async ({ files, id, text }: Outgoing, waits: boolean) => {
      await api("POST", `${path}/messages`, {
        clock: readClock(),
        files: await Promise.all(files.map(readForSending)),
        id,
        model: choice.model,
        reasoning: choice.reasoning,
        // Ahead of what waits, and into the answer that is being written.
        steer: !waits,
        text,
      });
      onSent();
    },
    [choice.model, choice.reasoning, onSent, path],
  );
  const { send: sendMessage, shown, waiting } = useSending({ deliver, messages, queue });
  const isEmpty = shown.length === 0 && waiting.length === 0;

  const send = useCallback(
    (message: Outgoing, waits: boolean) => {
      sentFrom.current = composerRef.current?.getBoundingClientRect().top;
      return sendMessage(message, waits);
    },
    [sendMessage],
  );
  const retry = useCallback(
    () => void api("POST", `${path}/retry`, { clock: readClock() }).catch(showError),
    [path],
  );
  const stop = useCallback(() => void api("POST", `${path}/stop`).catch(showError), [path]);
  const sendText = useCallback(
    (text: string) =>
      void send({ files: [], id: crypto.randomUUID(), text }, false).catch(showError),
    [send],
  );

  const [editing, setEditing] = useState(() => findEdit(chatId));
  const endEditing = useCallback(() => {
    if (editing) endEdit(editing);
    setEditing(undefined);
  }, [editing]);
  const wasSent = loaded && editing && !waiting.some((message) => message.id === editing.id);
  useLayoutEffect(() => {
    if (!wasSent) return;
    const rescued = rescueEdit(editing, draftKey);
    setEditing(undefined);
    if (rescued?.isKept) toast("That message was sent before you saved it. Your change is here.");
    else if (rescued)
      toast("That message was sent before you saved your change.", {
        action: {
          label: "Copy change",
          onClick: () => void navigator.clipboard.writeText(rescued.text),
        },
        duration: Number.POSITIVE_INFINITY,
      });
  }, [draftKey, editing, wasSent]);
  const sendNow = useCallback(
    (message: Message) =>
      void send({ ...readMessage(message), id: message.id }, false).catch(showError),
    [send],
  );
  const removeWaiting = useCallback(
    (id: string) => void api("DELETE", `${path}/queue/${id}`).catch(showError),
    [path],
  );
  const firstWaiting = waiting[0];
  const resume = useMemo(
    () => (isBusy || !firstWaiting ? undefined : () => sendNow(firstWaiting)),
    [firstWaiting, isBusy, sendNow],
  );
  const sent = useMemo(
    () =>
      shown
        .filter((message) => message.role === "user")
        .map((message) => readMessage(message).text.trim())
        .filter((text, index, all) => text !== "" && text !== all[index - 1]),
    [shown],
  );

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
          autoScroll={!isRestoring}
          defaultScrollPosition={hasPlace(chatId) ? "start" : "end"}
          scrollPreviousItemPeek={64}
        >
          <ScrollToSent messages={shown} />
          <MessageScroller className="min-h-0 flex-1">
            <MessageScrollerViewport ref={viewportRef}>
              <MessageScrollerContent
                aria-busy={isBusy}
                className="mx-auto w-full max-w-[46rem] px-4 pt-8 pb-6 sm:px-6"
              >
                {shown.map((message) => (
                  <MessageScrollerItem
                    key={message.id}
                    messageId={message.id}
                    // Only a chat's first answer fills the page downwards. Later ones are followed to the end.
                    scrollAnchor={message === shown[0]}
                  >
                    {message.state !== "failed" || message.parts.length > 0 ? (
                      <AgentMessage
                        canRegenerate={canChat && message === last && message.state === "done"}
                        message={message}
                        onAnswer={
                          canChat && message === last && message.state === "done"
                            ? sendText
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
                <QueuedMessages
                  editing={editing?.id}
                  messages={waiting}
                  onCancelEdit={endEditing}
                  onEdit={(message) => {
                    startEdit(chatId, message);
                    setEditing(message);
                  }}
                  onRemove={removeWaiting}
                  onSendNow={sendNow}
                />
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
          <ScrollMemory chatId={chatId} onDone={endRestoring} viewportRef={viewportRef} />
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
        <Composer
          draftKey={draftKey}
          editing={editing}
          isBusy={isBusy}
          key={editing?.id ?? "draft"}
          models={models}
          onCommand={runCommand}
          onEdited={endEditing}
          onResume={resume}
          onSend={send}
          onSettingsChange={onSettingsChange}
          onStop={stop}
          ref={composerRef}
          sent={sent}
          settings={settings}
          usage={last?.summary ? undefined : messages.findLast((message) => message.usage)?.usage}
        />
      )}
      {loaded && isEmpty ? (
        <AgentChatIdeas onIdea={canChat && models.length > 0 ? sendText : undefined} />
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
