import { AlertCircleIcon, PanelLeftIcon, PaperclipIcon, SquareIcon, XIcon } from "lucide-react";
import { memo, type ReactNode, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import {
  PromptInput,
  PromptInputActionAddAttachments,
  PromptInputActionAddScreenshot,
  PromptInputActionMenu,
  PromptInputActionMenuContent,
  PromptInputActionMenuTrigger,
  PromptInputBody,
  PromptInputFooter,
  PromptInputHeader,
  type PromptInputMessage,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
  usePromptInputAttachments,
} from "@/components/ai-elements/prompt-input";
import {
  Queue,
  QueueItem,
  QueueItemAction,
  QueueItemActions,
  QueueItemContent,
  QueueItemIndicator,
  QueueList,
  QueueSection,
  QueueSectionContent,
  QueueSectionLabel,
  QueueSectionTrigger,
} from "@/components/ai-elements/queue";
import { Suggestion, Suggestions } from "@/components/ai-elements/suggestion";
import { OpenAiProviderIcon } from "@/components/provider-icons";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Separator } from "@/components/ui/separator";
import { APP_NAME } from "@/lib/app-name";
import { cn } from "@/lib/utils";
import { RaidModeButton } from "@/raid/raid-mode";
import {
  type AgentSettings,
  describeProblem,
  type Model,
  type Problem,
  type QueuedMessage,
  USAGE_URL,
  type Usage,
} from "@/lib/api";
import { ContinueWithChatGpt } from "./account";
import { AgentSettingsPicker } from "./agent-settings-picker";
import {
  type AgentSkillOption,
  ComposerCommandMenu,
  type ComposerCommandId,
  getComposerSuggestion,
} from "./composer-command-menu";
import { ContextUsage } from "./context-usage";

const SUGGESTIONS = [
  "What should I do first at level 100?",
  "Tell me about Azem",
  "What caused the Final Days?",
] as const;

const NO_SKILLS: readonly AgentSkillOption[] = [];

export const AgentChatHeader = memo(function AgentChatHeader({
  account,
  onOpenThreads,
  title,
}: Readonly<{
  account: ReactNode;
  onOpenThreads: () => void;
  title: string;
}>) {
  return (
    <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-border px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <Button
          aria-label="Open conversations"
          className="-ms-2 md:hidden"
          onClick={onOpenThreads}
          size="icon-sm"
          type="button"
          variant="ghost"
        >
          <PanelLeftIcon aria-hidden="true" />
        </Button>
        <img alt="" height={24} src="/favicon.png" width={24} />
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground" translate="no">
            {APP_NAME}
          </p>
          <h1 className="truncate text-sm font-medium tracking-tight">{title}</h1>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <RaidModeButton />
        {account}
      </div>
    </header>
  );
});

/** What went wrong with the last answer, with the one thing that helps. */
export function AgentChatProblem({
  onRetry,
  problem,
}: Readonly<{ onRetry?: () => void; problem: Problem }>) {
  const { description, title } = describeProblem(problem);
  // Signed out, the button is already where the composer was.
  const signIn = problem.problem === "PlanNotAllowed";
  const limit = problem.problem === "LimitReached";

  return (
    <Alert>
      {limit ? <OpenAiProviderIcon /> : <AlertCircleIcon aria-hidden="true" />}
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>
        <p>{description}</p>
        {problem.requestId ? (
          <p className="mt-1 text-xs opacity-80">Request {problem.requestId}</p>
        ) : null}
        <div className="mt-3 flex flex-wrap gap-2">
          {signIn ? <ContinueWithChatGpt size="sm" /> : null}
          {limit ? (
            <Button
              className="no-underline!"
              nativeButton={false}
              render={<a href={USAGE_URL} rel="noreferrer" target="_blank" />}
              size="sm"
            >
              Manage usage
            </Button>
          ) : null}
          {onRetry ? (
            <Button onClick={onRetry} size="sm" type="button" variant="outline">
              Try again
            </Button>
          ) : null}
        </div>
      </AlertDescription>
    </Alert>
  );
}

export const AgentChatEmpty = memo(function AgentChatEmpty({
  onSuggestion,
}: Readonly<{ onSuggestion?: (suggestion: string) => void }>) {
  return (
    <section className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 px-4 pb-5 sm:px-6">
      <Empty className="items-start justify-end gap-6 p-0 text-left">
        <EmptyHeader className="max-w-none items-start">
          <EmptyTitle className="text-balance text-2xl">Ask about Final Fantasy XIV</EmptyTitle>
          <EmptyDescription className="max-w-prose text-pretty">
            Items, quests, lore, characters and more.
          </EmptyDescription>
        </EmptyHeader>
        {onSuggestion ? (
          <EmptyContent className="max-w-none items-start">
            <Suggestions>
              {SUGGESTIONS.map((suggestion) => (
                <Suggestion key={suggestion} onClick={onSuggestion} suggestion={suggestion} />
              ))}
            </Suggestions>
          </EmptyContent>
        ) : null}
      </Empty>
    </section>
  );
});

export const AgentChatComposer = memo(function AgentChatComposer({
  isBusy,
  isEmpty,
  models,
  onCommand,
  onRemoveQueued,
  onSettingsChange,
  onStop,
  onSubmit,
  queue,
  settings,
  usage,
}: Readonly<{
  isBusy: boolean;
  isEmpty: boolean;
  models: readonly Model[];
  onCommand: (command: ComposerCommandId) => void;
  onRemoveQueued: (id: string) => void;
  onSettingsChange: (settings: AgentSettings) => void;
  onStop: () => void;
  onSubmit: (message: PromptInputMessage, steer: boolean) => Promise<void>;
  queue: readonly QueuedMessage[];
  settings: AgentSettings;
  usage?: Usage;
}>) {
  const [caret, setCaret] = useState(0);
  const [dismissedSignature, setDismissedSignature] = useState<string>();
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const queueRef = useRef(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const activeSuggestion = useMemo(
    () => (focused ? getComposerSuggestion(value, caret) : undefined),
    [caret, focused, value],
  );

  const changeComposerValue = (nextValue: string, nextCaret?: number) => {
    setValue(nextValue);
    setCaret(nextCaret ?? nextValue.length);
    setDismissedSignature(undefined);
  };

  const submitMessage = async (message: PromptInputMessage) => {
    const steer = isBusy && !queueRef.current;
    queueRef.current = false;
    changeComposerValue("", 0);
    try {
      await onSubmit(message, steer);
    } catch (error) {
      changeComposerValue(message.text, message.text.length);
      throw error;
    }
  };

  return (
    <div
      className={cn(
        "mx-auto w-full max-w-3xl shrink-0 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-6",
        isEmpty && "max-w-2xl pt-0",
      )}
    >
      {queue.length > 0 ? <ComposerQueue onRemove={onRemoveQueued} queue={queue} /> : null}
      <div className="relative">
        <ComposerCommandMenu
          active={activeSuggestion}
          dismissedSignature={dismissedSignature}
          onCommand={onCommand}
          onDismiss={setDismissedSignature}
          onValueChange={changeComposerValue}
          skills={NO_SKILLS}
          textareaRef={textareaRef}
          value={value}
        />
        <PromptInput
          accept="image/*,application/pdf,text/plain,text/markdown"
          className="[&_[data-slot=input-group]]:rounded-[1.5rem] [&_[data-slot=input-group]]:border-border/70 [&_[data-slot=input-group]]:bg-card [&_[data-slot=input-group]]:shadow-sm [&_[data-slot=input-group]]:focus-within:border-border/70! [&_[data-slot=input-group]]:focus-within:ring-0!"
          globalDrop
          maxFileSize={10 * 1024 * 1024}
          maxFiles={5}
          multiple
          onError={(error) => toast.error(error.message)}
          onSubmit={submitMessage}
        >
          <ComposerAttachments />
          <PromptInputBody>
            <PromptInputTextarea
              aria-label="Message Agent XIV"
              autoComplete="off"
              className="min-h-23 px-4 pt-4 pb-2 text-base leading-6 md:text-base"
              name="message"
              onBlur={() => setFocused(false)}
              onChange={(event) => {
                setValue(event.currentTarget.value);
                setCaret(event.currentTarget.selectionStart);
                setDismissedSignature(undefined);
              }}
              onClick={(event) => setCaret(event.currentTarget.selectionStart)}
              onFocus={() => setFocused(true)}
              onKeyDown={(event) => {
                if (event.key !== "Enter" || !(event.metaKey || event.ctrlKey)) return;
                if (event.nativeEvent.isComposing) return;
                event.preventDefault();
                queueRef.current = isBusy;
                event.currentTarget.form?.requestSubmit();
              }}
              onKeyUp={(event) => setCaret(event.currentTarget.selectionStart)}
              placeholder={
                isBusy
                  ? "Change course, or Ctrl+Enter to ask it next…"
                  : "Ask about items, quests or lore…"
              }
              ref={textareaRef}
              value={value}
            />
          </PromptInputBody>
          <PromptInputFooter className="px-3 pb-3">
            <PromptInputTools>
              <PromptInputActionMenu>
                <PromptInputActionMenuTrigger aria-label="Add an attachment">
                  <PaperclipIcon aria-hidden="true" />
                </PromptInputActionMenuTrigger>
                <PromptInputActionMenuContent>
                  <PromptInputActionAddAttachments />
                  <PromptInputActionAddScreenshot />
                </PromptInputActionMenuContent>
              </PromptInputActionMenu>
              <Separator className="mx-1 h-4 self-center!" orientation="vertical" />
              <AgentSettingsPicker
                model={settings.model}
                models={models}
                onChange={onSettingsChange}
                reasoning={settings.reasoning}
              />
            </PromptInputTools>
            <div className="flex items-center gap-1">
              <ContextUsage
                contextTokens={
                  models.find((candidate) => candidate.id === settings.model)?.contextTokens ??
                  200_000
                }
                usage={usage}
              />
              <SendButton
                canSend={models.length > 0}
                isBusy={isBusy}
                isTyping={value.trim() !== ""}
                onStop={onStop}
              />
            </div>
          </PromptInputFooter>
        </PromptInput>
      </div>
    </div>
  );
});

/** One button: it sends what was typed, and stops the answer when nothing was. */
function SendButton({
  canSend,
  isBusy,
  isTyping,
  onStop,
}: Readonly<{ canSend: boolean; isBusy: boolean; isTyping: boolean; onStop: () => void }>) {
  const hasMessage = usePromptInputAttachments().files.length > 0 || isTyping;
  const stops = isBusy && !hasMessage;

  return (
    <PromptInputSubmit
      aria-label={stops ? "Stop" : "Send message"}
      className={cn(
        "size-9 rounded-full shadow-sm",
        !stops &&
          "bg-linear-to-b from-brand-highlight via-brand to-brand-shadow text-brand-foreground hover:brightness-105",
      )}
      disabled={!stops && !(canSend && hasMessage)}
      onStop={onStop}
      status={stops ? "streaming" : undefined}
    >
      {stops ? <SquareIcon aria-hidden="true" className="size-3.5 fill-current" /> : undefined}
    </PromptInputSubmit>
  );
}

function ComposerQueue({
  onRemove,
  queue,
}: Readonly<{ onRemove: (id: string) => void; queue: readonly QueuedMessage[] }>) {
  return (
    <Queue
      aria-label="Queued messages"
      className="mb-2 rounded-[1.25rem] border-border/70 shadow-none"
    >
      <QueueSection defaultOpen>
        <QueueSectionTrigger>
          <QueueSectionLabel count={queue.length} label="queued" />
        </QueueSectionTrigger>
        <QueueSectionContent>
          <QueueList>
            {queue.map(({ id, text }) => (
              <QueueItem key={id}>
                <div className="flex items-start gap-2">
                  <QueueItemIndicator />
                  <QueueItemContent title={text}>{text}</QueueItemContent>
                  <QueueItemActions>
                    <QueueItemAction
                      aria-label="Remove queued message"
                      onClick={() => onRemove(id)}
                    >
                      <XIcon aria-hidden="true" className="size-3.5" />
                    </QueueItemAction>
                  </QueueItemActions>
                </div>
              </QueueItem>
            ))}
          </QueueList>
        </QueueSectionContent>
      </QueueSection>
    </Queue>
  );
}

function ComposerAttachments() {
  const attachments = usePromptInputAttachments();
  if (attachments.files.length === 0) return null;

  return (
    <PromptInputHeader className="px-3 pt-3 pb-0">
      <AttachmentGroup className="w-full items-start gap-2 py-0">
        {attachments.files.map((file) => {
          const isImage = file.mediaType.startsWith("image/");
          const label = file.filename ?? "Attachment";

          if (isImage) {
            return (
              <Attachment
                className="w-32 border-0 bg-transparent"
                key={file.id}
                orientation="vertical"
                size="sm"
              >
                <AttachmentMedia className="w-full! rounded-xl" variant="image">
                  <img alt={label} height={128} src={file.url} width={128} />
                </AttachmentMedia>
                <AttachmentActions className="top-1 right-1">
                  <AttachmentAction
                    aria-label={`Remove ${label}`}
                    className="relative rounded-full shadow-sm after:absolute after:-inset-2.5 after:content-['']"
                    onClick={() => attachments.remove(file.id)}
                    variant="secondary"
                  >
                    <XIcon aria-hidden="true" />
                  </AttachmentAction>
                </AttachmentActions>
              </Attachment>
            );
          }

          return (
            <Attachment className="max-w-64" key={file.id} size="sm">
              <AttachmentMedia variant="icon">
                <PaperclipIcon aria-hidden="true" />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>{label}</AttachmentTitle>
                <AttachmentDescription>{file.mediaType}</AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction
                  aria-label={`Remove ${label}`}
                  onClick={() => attachments.remove(file.id)}
                >
                  <XIcon aria-hidden="true" />
                </AttachmentAction>
              </AttachmentActions>
            </Attachment>
          );
        })}
      </AttachmentGroup>
    </PromptInputHeader>
  );
}
