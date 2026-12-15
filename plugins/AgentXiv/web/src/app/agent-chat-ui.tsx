import { AlertCircleIcon, PanelLeftIcon, PaperclipIcon, SquareIcon, XIcon } from "lucide-react";
import { memo, type Ref, useMemo, useRef, useState } from "react";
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
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { GamePicture } from "@/raid/game-picture";
import { useCharacter } from "./character-card";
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
import { PictureButton } from "./picture-viewer";
import { useTypeAnywhere } from "./use-type-anywhere";

const NO_SKILLS: readonly AgentSkillOption[] = [];

/** Only where the list of chats isn't beside the chat: that has the title and everything else. */
export const AgentChatHeader = memo(function AgentChatHeader({
  onOpenThreads,
  panelShown,
  title = "New chat",
}: Readonly<{
  onOpenThreads: () => void;
  panelShown: boolean;
  title?: string;
}>) {
  return (
    <header className={cn("flex h-12 shrink-0 items-center gap-1 px-2", panelShown && "md:hidden")}>
      <Button
        aria-label="Open your chats"
        className="size-10"
        onClick={onOpenThreads}
        size="icon"
        type="button"
        variant="ghost"
      >
        <PanelLeftIcon aria-hidden="true" />
      </Button>
      <h1 className="truncate font-semibold">{title}</h1>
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

export const AgentChatGreeting = memo(function AgentChatGreeting() {
  const { character } = useCharacter();
  const firstName = character?.name.split(" ")[0];
  return (
    <div className="mx-auto flex w-full max-w-[46rem] flex-1 flex-col justify-end px-4 pb-3 sm:px-6">
      <h2 className="text-4xl font-bold tracking-tight text-balance">
        {firstName ? `What do you need, ${firstName}?` : "What do you need?"}
      </h2>
    </div>
  );
});

/** Things worth asking that the AI can look up in the game, for whoever doesn't know where to start. */
export const AgentChatIdeas = memo(function AgentChatIdeas({
  onIdea,
}: Readonly<{ onIdea?: (idea: string) => void }>) {
  const { character } = useCharacter();
  const weapon = character?.jobIcon ?? "/game/icon/16.png";
  return (
    <div className="mx-auto w-full max-w-[46rem] flex-[1.35] px-4 sm:px-6">
      {onIdea ? (
        <ul className="flex flex-col">
          {[
            { icon: weapon, text: "Find a better weapon for me" },
            { icon: "/game/icon/65137.png", text: "How do I spend my tomestones?" },
            { icon: "/game/icon/61848.png", text: "What can I still do today?" },
          ].map(({ icon, text }) => (
            <li key={text}>
              <button
                className="flex h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-lg text-muted-foreground outline-none hover:bg-card hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring active:translate-y-px"
                onClick={() => onIdea(text)}
                type="button"
              >
                <GamePicture
                  className="size-7 object-contain"
                  fallback={<span className="size-7" />}
                  src={icon}
                />
                {text}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
});

export const AgentChatComposer = memo(function AgentChatComposer({
  isBusy,
  models,
  onCommand,
  onRemoveQueued,
  onSettingsChange,
  onStop,
  onSubmit,
  queue,
  ref,
  settings,
  usage,
}: Readonly<{
  isBusy: boolean;
  models: readonly Model[];
  onCommand: (command: ComposerCommandId) => void;
  onRemoveQueued: (id: string) => void;
  onSettingsChange: (settings: AgentSettings) => void;
  onStop: () => void;
  onSubmit: (message: PromptInputMessage, steer: boolean) => Promise<void>;
  queue: readonly QueuedMessage[];
  ref: Ref<HTMLDivElement>;
  settings: AgentSettings;
  usage?: Usage;
}>) {
  const [caret, setCaret] = useState(0);
  const [dismissedSignature, setDismissedSignature] = useState<string>();
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const queueRef = useRef(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  useTypeAnywhere(textareaRef);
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
      className="relative z-10 mx-auto w-full max-w-[46rem] shrink-0 px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6"
      ref={ref}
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
          className="[&_[data-slot=input-group]]:rounded-2xl [&_[data-slot=input-group]]:border-border [&_[data-slot=input-group]]:bg-card [&_[data-slot=input-group]]:focus-within:border-ring/70! [&_[data-slot=input-group]]:focus-within:ring-0!"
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
              className="min-h-14 px-4 pt-3.5 pb-1 text-lg leading-7 md:text-lg"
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
                  ? "Change its course, or Ctrl+Enter to ask next"
                  : "Ask about anything in the game"
              }
              ref={textareaRef}
              value={value}
            />
          </PromptInputBody>
          <PromptInputFooter className="px-2.5 pb-2.5">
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
              {usage ? (
                <ContextUsage
                  contextTokens={
                    models.find((candidate) => candidate.id === settings.model)?.contextTokens ??
                    200_000
                  }
                  usage={usage}
                />
              ) : null}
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
        "size-9 rounded-full [&_svg]:size-5",
        stops && "bg-foreground text-background hover:bg-foreground/85",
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
  const pictures = attachments.files.filter((file) => file.mediaType.startsWith("image/"));

  return (
    <PromptInputHeader className="px-3 pt-3 pb-0">
      <AttachmentGroup className="w-full items-start gap-2 py-0">
        {attachments.files.map((file) => {
          const isImage = file.mediaType.startsWith("image/");
          const label = file.filename ?? "Attachment";

          if (isImage) {
            return (
              <div
                className="relative size-16 shrink-0 overflow-hidden rounded-lg border border-border/80 transition-[opacity,scale] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none starting:scale-95 starting:opacity-0"
                key={file.id}
              >
                <PictureButton
                  className="block size-full cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                  index={pictures.indexOf(file)}
                  pictures={pictures.map(({ filename = "Picture", url }) => ({
                    name: filename,
                    url,
                  }))}
                >
                  <img alt={label} className="size-full object-cover" src={file.url} />
                </PictureButton>
                <button
                  aria-label={`Remove ${label}`}
                  className="absolute top-1 right-1 flex size-5 items-center justify-center rounded-md bg-black/65 text-white ring-1 ring-white/20 outline-none hover:bg-black/80 focus-visible:ring-2 focus-visible:ring-white"
                  onClick={() => attachments.remove(file.id)}
                  onMouseDown={(event) => event.preventDefault()}
                  type="button"
                >
                  <XIcon aria-hidden="true" className="size-3.5" />
                </button>
              </div>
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
