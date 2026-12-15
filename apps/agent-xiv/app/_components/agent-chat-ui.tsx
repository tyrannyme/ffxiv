"use client";

import type { ChatStatus, LanguageModelUsage } from "ai";
import {
  AlertCircleIcon,
  LockKeyholeIcon,
  PanelLeftIcon,
  PaperclipIcon,
  RotateCcwIcon,
  SquareIcon,
  XIcon,
} from "lucide-react";
import Image from "next/image";
import { memo, useMemo, useRef, useState, ViewTransition } from "react";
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
import {
  Context,
  ContextCacheUsage,
  ContextContent,
  ContextContentBody,
  ContextContentHeader,
  ContextInputUsage,
  ContextOutputUsage,
  ContextTrigger,
} from "@/components/ai-elements/context";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { formatChatRequestError } from "@/lib/chat-request-error";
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
import { cn } from "@/lib/utils";
import type { AgentModelId, AgentReasoningLevel, AgentSettings } from "@/lib/agent-settings";
import { AgentSettingsPicker } from "./agent-settings-picker";
import {
  type AgentSkillOption,
  ComposerCommandMenu,
  type ComposerCommandId,
  getComposerSuggestion,
} from "./composer-command-menu";
import type { QueuedChatMessage } from "./use-agent-chat";
import { RaidModeButton } from "./raid-mode-button";

const SUGGESTIONS = [
  "When is the next maintenance?",
  "Tell me about Azem",
  "What caused the Final Days?",
] as const;

export const AgentChatHeader = memo(function AgentChatHeader({
  onOpenThreads,
  raidModeHref,
  title,
}: Readonly<{
  onOpenThreads: () => void;
  raidModeHref: string;
  title: string;
}>) {
  return (
    <ViewTransition default="none" name="app-main-header" share="raid-header-morph">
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
          <Image alt="" height={24} priority src="/favicon.png" width={24} />
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground" translate="no">
              Agent XIV
            </p>
            <h1 className="truncate text-sm font-medium tracking-tight">{title}</h1>
          </div>
        </div>
        <RaidModeButton href={raidModeHref} />
      </header>
    </ViewTransition>
  );
});

export function AgentChatError({
  message,
  onRetry,
}: Readonly<{ message: string; onRetry?: () => void }>) {
  const formatted = formatChatRequestError(message);

  return (
    <div aria-live="polite" className="mx-auto w-full max-w-3xl shrink-0 px-4 pt-3 sm:px-6">
      <Alert variant="destructive">
        <AlertCircleIcon aria-hidden="true" />
        <AlertTitle>{formatted.title}</AlertTitle>
        <AlertDescription className="break-words">
          <p>{formatted.description}</p>
          {formatted.detail ? (
            <p className="mt-1.5 text-xs opacity-80">{formatted.detail}</p>
          ) : null}
          {onRetry ? (
            <Button className="mt-3" onClick={onRetry} size="sm" type="button" variant="outline">
              <RotateCcwIcon aria-hidden="true" data-icon="inline-start" />
              Retry failed turn
            </Button>
          ) : null}
        </AlertDescription>
      </Alert>
    </div>
  );
}

export function AgentChatLocked() {
  return (
    <div aria-live="polite" className="mx-auto w-full max-w-3xl shrink-0 px-4 pt-3 sm:px-6">
      <Alert>
        <LockKeyholeIcon aria-hidden="true" />
        <AlertTitle>Open in another tab</AlertTitle>
        <AlertDescription>
          This conversation is read-only here until the other tab finishes its response.
        </AlertDescription>
      </Alert>
    </div>
  );
}

export const AgentChatEmpty = memo(function AgentChatEmpty({
  onSuggestion,
}: Readonly<{ onSuggestion: (suggestion: string) => void }>) {
  return (
    <section className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 px-4 pb-5 sm:px-6">
      <Empty className="items-start justify-end gap-6 p-0 text-left">
        <EmptyHeader className="max-w-none items-start">
          <EmptyTitle className="text-balance text-2xl">Ask about Final Fantasy XIV</EmptyTitle>
          <EmptyDescription className="max-w-prose text-pretty">
            Lore, quests, characters, maintenance, and more.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="max-w-none items-start">
          <Suggestions>
            {SUGGESTIONS.map((suggestion) => (
              <Suggestion key={suggestion} onClick={onSuggestion} suggestion={suggestion} />
            ))}
          </Suggestions>
        </EmptyContent>
      </Empty>
    </section>
  );
});

export const AgentChatComposer = memo(function AgentChatComposer({
  contextMetrics,
  contextWindowTokens,
  disabled,
  isBusy,
  isEmpty,
  model,
  onCommand,
  onRemoveQueued,
  onSteer,
  onStop,
  onSettingsChange,
  onSubmit,
  queue,
  reasoning,
  status,
  skills,
  steering,
}: Readonly<{
  contextMetrics: ComposerContextMetrics;
  contextWindowTokens: number;
  disabled?: boolean;
  isBusy: boolean;
  isEmpty: boolean;
  model: AgentModelId;
  onCommand: (command: ComposerCommandId) => void | Promise<void>;
  onRemoveQueued: (id: string) => void;
  onSteer: (message: PromptInputMessage) => void | Promise<void>;
  onStop: () => void;
  onSettingsChange: (settings: AgentSettings) => void;
  onSubmit: (message: PromptInputMessage) => void | Promise<void>;
  queue: readonly QueuedChatMessage[];
  reasoning: AgentReasoningLevel;
  status: ChatStatus;
  skills: readonly AgentSkillOption[];
  steering?: QueuedChatMessage;
}>) {
  const [caret, setCaret] = useState(0);
  const [dismissedSignature, setDismissedSignature] = useState<string>();
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const submitModeRef = useRef<"send" | "steer">("send");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const activeSuggestion = useMemo(
    () => (focused ? getComposerSuggestion(value, caret) : undefined),
    [caret, focused, value],
  );
  const usage = useMemo(() => toLanguageModelUsage(contextMetrics), [contextMetrics]);
  const queueVisible = queue.length > 0 || steering !== undefined;

  const changeComposerValue = (nextValue: string, nextCaret?: number) => {
    setValue(nextValue);
    setCaret(nextCaret ?? nextValue.length);
    setDismissedSignature(undefined);
  };

  const submitMessage = async (message: PromptInputMessage) => {
    const mode = submitModeRef.current;
    submitModeRef.current = "send";
    // Clear immediately. PromptInput's form.reset() does not update this
    // controlled value, and awaiting send() would keep the draft visible for
    // the whole turn (queue/steer return quickly; a live send does not).
    changeComposerValue("", 0);
    try {
      if (mode === "steer") {
        await onSteer(message);
      } else {
        await onSubmit(message);
      }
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
      {queueVisible ? (
        <ComposerQueue onRemove={onRemoveQueued} queue={queue} steering={steering} />
      ) : null}
      <div className="relative">
        <ComposerCommandMenu
          active={activeSuggestion}
          dismissedSignature={dismissedSignature}
          onCommand={onCommand}
          onDismiss={setDismissedSignature}
          onValueChange={changeComposerValue}
          skills={skills}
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
              disabled={disabled}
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
                submitModeRef.current = "steer";
                event.currentTarget.form?.requestSubmit();
              }}
              onKeyUp={(event) => setCaret(event.currentTarget.selectionStart)}
              placeholder={
                disabled
                  ? "Conversation active in another tab…"
                  : isBusy
                    ? "Queue a follow-up, or Ctrl+Enter to steer…"
                    : "Ask about lore, quests, or maintenance…"
              }
              ref={textareaRef}
              value={value}
            />
          </PromptInputBody>
          <PromptInputFooter className="px-3 pb-3">
            <PromptInputTools>
              <PromptInputActionMenu>
                <PromptInputActionMenuTrigger aria-label="Add an attachment" disabled={disabled}>
                  <PaperclipIcon aria-hidden="true" />
                </PromptInputActionMenuTrigger>
                <PromptInputActionMenuContent>
                  <PromptInputActionAddAttachments />
                  <PromptInputActionAddScreenshot />
                </PromptInputActionMenuContent>
              </PromptInputActionMenu>
              <Separator className="mx-1 h-4 self-center!" orientation="vertical" />
              <AgentSettingsPicker
                disabled={disabled === true}
                model={model}
                onChange={onSettingsChange}
                reasoning={reasoning}
              />
            </PromptInputTools>
            <div className="flex items-center gap-1">
              <Context
                maxTokens={contextWindowTokens}
                modelId={model}
                usage={usage}
                usedTokens={contextMetrics.usedTokens}
              >
                <ContextTrigger size="icon-sm" />
                <ContextContent align="end" side="top" sideOffset={8}>
                  <ContextContentHeader />
                  <ContextContentBody className="flex flex-col gap-2">
                    <ContextInputUsage />
                    <ContextOutputUsage />
                    <ContextCacheUsage />
                  </ContextContentBody>
                </ContextContent>
              </Context>
              {isBusy ? (
                <Button
                  aria-label="Stop generating"
                  className="rounded-full"
                  onClick={onStop}
                  size="icon-sm"
                  type="button"
                  variant="outline"
                >
                  <SquareIcon aria-hidden="true" className="size-3.5 fill-current" />
                </Button>
              ) : null}
              <PromptInputSubmit
                aria-label={isBusy ? "Queue message" : "Send message"}
                className="rounded-full bg-linear-to-b from-brand-highlight via-brand to-brand-shadow text-brand-foreground shadow-sm hover:brightness-105"
                disabled={disabled}
                // Keep send as submit while busy so Enter queues instead of stopping.
                status={isBusy ? undefined : status}
              />
            </div>
          </PromptInputFooter>
        </PromptInput>
        {isBusy ? (
          <p className="mt-2 px-1 text-xs text-muted-foreground">
            Enter queues · Ctrl+Enter steers (cancels the current turn)
          </p>
        ) : null}
      </div>
    </div>
  );
});

function ComposerQueue({
  onRemove,
  queue,
  steering,
}: Readonly<{
  onRemove: (id: string) => void;
  queue: readonly QueuedChatMessage[];
  steering?: QueuedChatMessage;
}>) {
  const count = queue.length + (steering ? 1 : 0);
  return (
    <Queue
      aria-label="Queued messages"
      className="mb-2 rounded-[1.25rem] border-border/70 shadow-none"
    >
      <QueueSection defaultOpen>
        <QueueSectionTrigger>
          <QueueSectionLabel count={count} label="queued" />
        </QueueSectionTrigger>
        <QueueSectionContent>
          <QueueList>
            {steering ? (
              <QueueItem>
                <div className="flex items-start gap-2">
                  <QueueItemIndicator className="border-foreground/60 bg-foreground/20" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-foreground">Steering…</p>
                    <QueueItemContent className="text-foreground" title={queueLabel(steering)}>
                      {queueLabel(steering)}
                    </QueueItemContent>
                  </div>
                </div>
              </QueueItem>
            ) : null}
            {queue.map((item) => {
              const label = queueLabel(item);
              return (
                <QueueItem key={item.id}>
                  <div className="flex items-start gap-2">
                    <QueueItemIndicator />
                    <QueueItemContent title={label}>{label}</QueueItemContent>
                    <QueueItemActions>
                      <QueueItemAction
                        aria-label="Remove queued message"
                        onClick={() => onRemove(item.id)}
                      >
                        <XIcon aria-hidden="true" className="size-3.5" />
                      </QueueItemAction>
                    </QueueItemActions>
                  </div>
                </QueueItem>
              );
            })}
          </QueueList>
        </QueueSectionContent>
      </QueueSection>
    </Queue>
  );
}

function queueLabel(item: QueuedChatMessage) {
  if (item.text) return item.text;
  if (item.files.length > 0) {
    return item.files.map((file) => file.filename ?? "Attachment").join(", ");
  }
  return "Message";
}

export type ComposerContextMetrics = {
  cacheReadTokens: number;
  cacheWriteTokens: number;
  inputTokens: number;
  outputTokens: number;
  usedTokens: number;
};

function toLanguageModelUsage(metrics: ComposerContextMetrics): LanguageModelUsage {
  return {
    inputTokenDetails: {
      cacheReadTokens: metrics.cacheReadTokens,
      cacheWriteTokens: metrics.cacheWriteTokens,
      noCacheTokens: Math.max(0, metrics.inputTokens - metrics.cacheReadTokens),
    },
    inputTokens: metrics.inputTokens,
    outputTokenDetails: { reasoningTokens: undefined, textTokens: metrics.outputTokens },
    outputTokens: metrics.outputTokens,
    totalTokens: metrics.inputTokens + metrics.outputTokens,
  };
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
                  <Image alt={label} height={128} src={file.url} unoptimized width={128} />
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
