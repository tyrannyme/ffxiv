import { DownloadIcon, RefreshCwIcon } from "lucide-react";
import { Fragment, memo, type ReactNode, useEffect, useState } from "react";

import { MessageResponse } from "@/components/ai-elements/message";
import { Tool, ToolContent, ToolData, ToolHeader } from "@/components/ai-elements/tool";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { Message, MessageContent, MessageFooter } from "@/components/ui/message";
import type { Message as ChatMessage, MessagePart, Source, ToolPart } from "@/lib/api";
import { finishedLength, useFinishedText } from "@/lib/finished-text";
import { removeAppLinks } from "@/lib/places";
import { cn } from "@/lib/utils";
import { AgentTurnActivity, AgentWorkingIndicator } from "./agent-turn-activity";
import { BagsCard } from "./bags-card";
import { PictureButton } from "./picture-viewer";
import { PlacesInAnswer } from "./place-link";
import { PlanCard } from "./plan-card";
import { useAgentName } from "./use-agent-name";
import { AnswerContext } from "./answer-context";
import { CopyButton, MessageTime, UserMessage } from "./user-message";

type AgentMessageProps = Readonly<{
  canRegenerate: boolean;
  message: ChatMessage;
  /** Sends what the player chose. Only the last message can still be answered. */
  onAnswer?: (choice: string) => void;
  onRegenerate: () => void;
}>;

export const AgentMessage = memo(function AgentMessage(props: AgentMessageProps) {
  return props.message.role === "user" ? (
    <UserMessage message={props.message} />
  ) : (
    <AnswerContext value={props.onAnswer}>
      <AnswerMessage {...props} />
    </AnswerContext>
  );
});

function AnswerMessage({ canRegenerate, message, onAnswer, onRegenerate }: AgentMessageProps) {
  const name = useAgentName();
  const isStreaming = message.state === "running";
  // The player was here when it was written.
  const [wasStreaming] = useState(isStreaming);
  const answerIndex = findAnswer(message.parts, isStreaming);
  const beforeQuestion = findTextBeforeQuestion(message.parts);
  const isWork = (part: MessagePart, index: number) =>
    index !== beforeQuestion && isActivityPart(part, index, answerIndex);
  const isCancelled = message.state === "stopped";
  const activityParts = compactActivityParts(message.parts.filter(isWork));
  const answer = message.parts[answerIndex];
  const copyText = answer?.type === "text" ? answer.text : undefined;
  const lastPart = message.parts.at(-1);
  // The player reads on from the last thing it said, so what it does next stands below that.
  const isLookingFurther = answerIndex < message.parts.length - 1;

  return (
    <Message align="start">
      <MessageContent>
        <h2 className={cn("text-sm font-semibold", !name && "sr-only")}>{name ?? "Agent XIV"}</h2>
        <BubbleGroup>
          {activityParts.length > 0 ? (
            <AgentTurnActivity
              className={cn(isStreaming && answerIndex >= 0 && isLookingFurther && "order-last")}
              finishedAt={message.finishedAt}
              isCancelled={isCancelled}
              isStreaming={isStreaming}
              startedAt={message.createdAt}
              step={lastPart && lastPart.type !== "text" ? describeStep(lastPart) : undefined}
            >
              {activityParts.map((part, index) => (
                <AgentMessagePart inActivity key={partKey(part, index)} part={part} />
              ))}
            </AgentTurnActivity>
          ) : isStreaming && answerIndex < 0 ? (
            <AgentWorkingIndicator startedAt={message.createdAt} />
          ) : null}
          {message.parts.map((part) =>
            part.type === "dynamic-tool" && part.picture ? (
              <GamePicture key={part.toolCallId} url={part.picture} />
            ) : null,
          )}
          {message.parts.map((part, index) =>
            index !== answerIndex && index !== beforeQuestion ? null : (
              <AgentMessagePart
                inActivity={false}
                key={partKey(part, index)}
                isComplete={!isStreaming || index < message.parts.length - 1}
                part={part}
                placeholder={
                  activityParts.length === 0 ? (
                    <AgentWorkingIndicator startedAt={message.createdAt} />
                  ) : null
                }
              />
            ),
          )}
          {onAnswer && !isStreaming
            ? message.parts.map((part) =>
                part.type === "dynamic-tool" && part.state === "output-available" ? (
                  <Choices choices={readChoices(part)} key={part.toolCallId} onAnswer={onAnswer} />
                ) : null,
              )
            : null}
          {isStreaming
            ? null
            : message.parts.map((part) => {
                const { change, plan } = part.type === "dynamic-tool" ? readFacts(part) : {};
                if (change) return <BagsCard id={change} isNew={wasStreaming} key={change} />;
                return plan ? <PlanCard canMove={!!onAnswer} id={plan} key={plan} /> : null;
              })}
          {message.sources && !isStreaming && copyText ? (
            <Sources sources={message.sources} />
          ) : null}
          {isCancelled && !copyText && activityParts.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              You stopped it before it got a word out.
            </p>
          ) : null}
        </BubbleGroup>
        {!isStreaming && (copyText || canRegenerate) ? (
          <MessageFooter className="gap-1 opacity-0 transition-opacity duration-200 group-hover/message:opacity-100 focus-within:opacity-100 motion-reduce:transition-none pointer-coarse:opacity-100">
            {copyText ? <CopyButton text={removeAppLinks(copyText)} /> : null}
            {canRegenerate ? (
              <Button
                aria-label="Answer again"
                onClick={onRegenerate}
                size="icon-xs"
                type="button"
                variant="ghost"
              >
                <RefreshCwIcon aria-hidden="true" />
              </Button>
            ) : null}
            <MessageTime date={message.finishedAt ?? message.createdAt} />
          </MessageFooter>
        ) : null}
        {isCancelled && copyText && activityParts.length === 0 ? (
          <MessageFooter>
            <Marker>
              <MarkerContent>Stopped</MarkerContent>
            </Marker>
          </MessageFooter>
        ) : null}
      </MessageContent>
    </Message>
  );
}

const SITES: Readonly<Record<string, string>> = {
  "ffxiv.consolegameswiki.com": "Console Games Wiki",
  "garlandtools.org": "Garland Tools",
  "universalis.app": "Universalis",
};

/** Where the answer comes from, for whoever wants to check it. One link for each site. */
function Sources({ sources }: Readonly<{ sources: readonly Source[] }>) {
  const sites = new Map<string, Source>();
  for (const source of sources) {
    const host = new URL(source.url).hostname.replace(/^www\./, "");
    const name = host.endsWith(".finalfantasyxiv.com") ? "The Lodestone" : (SITES[host] ?? host);
    if (!sites.has(name)) sites.set(name, source);
  }
  return (
    <p className="text-xs text-muted-foreground">
      From{" "}
      {[...sites].map(([name, source], index) => (
        <Fragment key={name}>
          {index > 0 ? ", " : null}
          <a
            className="underline decoration-border underline-offset-4 hover:text-foreground"
            href={source.url}
            rel="noreferrer"
            target="_blank"
            title={source.title || undefined}
          >
            {name}
          </a>
        </Fragment>
      ))}
    </p>
  );
}

function AgentMessagePart({
  inActivity,
  isComplete = true,
  part,
  placeholder,
}: Readonly<{
  inActivity: boolean;
  isComplete?: boolean;
  part: MessagePart;
  /** Stands here until the first piece of the answer is ready. */
  placeholder?: ReactNode;
}>) {
  switch (part.type) {
    case "text": {
      if (inActivity) {
        return (
          <MessageResponse
            className="text-muted-foreground"
            mode="static"
            parseIncompleteMarkdown={false}
          >
            {part.text}
          </MessageResponse>
        );
      }
      return <Answer isComplete={isComplete} placeholder={placeholder} text={part.text} />;
    }
    case "reasoning":
      return <ReasoningSummary text={part.text} />;
    case "file":
      // Only the player sends files.
      return null;
    case "dynamic-tool":
      return (
        <Tool>
          <ToolHeader className="py-0.5" state={part.state} title={toolTitle(part)} />
          <ToolContent>
            <ToolData label="Asked for" value={part.input} />
            <ToolData label="Result" value={part.errorText ?? part.output} />
          </ToolContent>
        </Tool>
      );
  }
  return part satisfies never;
}

/**
 * The answer arrives in finished pieces that fade in once. Nothing fades that was already there when the page or the
 * chat opened.
 */
function Answer({
  isComplete,
  placeholder,
  text,
}: Readonly<{ isComplete: boolean; placeholder: ReactNode; text: string }>) {
  const shown = useFinishedText(text, isComplete);
  // Changing the mode at the end would build every block again.
  const [mode] = useState<"static" | "streaming">(isComplete ? "static" : "streaming");
  const [fades, setFades] = useState(!isComplete && !shown);

  useEffect(() => {
    if (mode === "static") return undefined;
    const timeout = window.setTimeout(() => setFades(true), 100);
    return () => window.clearTimeout(timeout);
  }, [mode]);

  if (!shown.trim()) return placeholder;

  return (
    <Bubble align="start" className="w-full" variant="ghost">
      <BubbleContent className={cn("w-full", fades && "answer-pieces")}>
        <PlacesInAnswer>
          <MessageResponse mode={mode} parseIncompleteMarkdown={false}>
            {shown}
          </MessageResponse>
        </PlacesInAnswer>
      </BubbleContent>
    </Bubble>
  );
}

/** The last text with something to show. Until then, the player keeps reading the one before it. */
function findAnswer(parts: readonly MessagePart[], isStreaming: boolean) {
  const last = parts.findLastIndex((part) => part.type === "text");
  const part = parts[last];
  if (!isStreaming || last < parts.length - 1 || part?.type !== "text") return last;
  if (finishedLength(part.text) > 0) return last;
  const previous = parts.findLastIndex((other, index) => other.type === "text" && index < last);
  return previous < 0 ? last : previous;
}

/** What it said before it asked the player something is part of the answer. */
function findTextBeforeQuestion(parts: readonly MessagePart[]) {
  const question = parts.findLastIndex(isQuestion);
  return parts.findLastIndex((part, index) => part.type === "text" && index < question);
}

/** Everything before the answer is on the way to it. */
function isActivityPart(part: MessagePart, index: number, answerIndex: number) {
  if (part.type === "text") return index < answerIndex;
  return part.type !== "file" && !isQuestion(part);
}

/** The step in a few plain words, for the line above the answer. */
function describeStep(part: MessagePart) {
  if (part.type === "dynamic-tool") return toolTitle(part);
  return part.type === "reasoning" ? reasoningStage(part.text) : undefined;
}

const QUESTION_TOOL = "ask_question";
const isQuestion = (part: MessagePart) =>
  part.type === "dynamic-tool" && part.toolName === QUESTION_TOOL;
type Choice = { label: string; about?: string };

/** `Game/QuestionTool.cs` checks them, but the model wrote them. */
function readChoices({ input, toolName }: ToolPart): readonly Choice[] {
  const choices = (input as { choices?: unknown } | undefined)?.choices;
  if (toolName !== QUESTION_TOOL || !Array.isArray(choices)) return [];
  return (choices as Partial<Choice>[]).flatMap(({ about, label }) =>
    typeof label === "string" && label.trim()
      ? [{ about: typeof about === "string" ? about.trim() : undefined, label: label.trim() }]
      : [],
  );
}

/** The answers that the player can press. They can still write another. */
function Choices({
  choices,
  onAnswer,
}: Readonly<{ choices: readonly Choice[]; onAnswer: (choice: string) => void }>) {
  if (choices.length === 0) return null;
  return (
    <div className="flex w-full max-w-xl flex-col gap-1.5">
      {choices.map(({ about, label }) => (
        <button
          className="flex flex-col rounded-lg border border-border bg-card px-3 py-2 text-left outline-none hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px"
          key={label}
          onClick={() => onAnswer(label)}
          type="button"
        >
          <span className="text-sm font-medium">{label}</span>
          {about ? <span className="text-sm text-muted-foreground">{about}</span> : null}
        </button>
      ))}
    </div>
  );
}

/** The ID of what it changed in the player's bags, or of what it would like to change. */
function readFacts({ output }: ToolPart): { change?: string; plan?: string } {
  const { facts } = (output ?? {}) as { facts?: { change?: unknown; plan?: unknown } };
  return { change: readId(facts?.change), plan: readId(facts?.plan) };
}

const readId = (value: unknown) => (typeof value === "string" ? value : undefined);

/** What a tool is doing, and what it has done. */
const TOOL_TITLES: Readonly<Record<string, readonly [running: string, done: string]>> = {
  find_crafts: ["Looking for something to craft", "Looked for something to craft"],
  ingame_achievement: ["Checking achievements", "Checked achievements"],
  ingame_equip_items: ["Putting gear on", "Put gear on"],
  ingame_closest: ["Looking for what you’re close to", "Looked for what you’re close to"],
  ingame_emote: ["Using an emote", "Emotes"],
  ingame_find_duties: ["Looking through the Duty Finder", "Looked through the Duty Finder"],
  ingame_gearset: ["Checking gearsets", "Gearsets"],
  ingame_get_aetherytes: ["Checking aetherytes", "Checked aetherytes"],
  ingame_get_appearance: ["Looking at their outfit", "Looked at their outfit"],
  ingame_get_chat: ["Reading the game’s chat", "Read the game’s chat"],
  ingame_get_currency: ["Counting your money", "Counted your money"],
  ingame_get_duty: ["Checking the duty", "Checked the duty"],
  ingame_get_equipment: ["Looking at your gear", "Looked at your gear"],
  ingame_get_events: ["Checking what happened", "Checked what happened"],
  ingame_get_examine: ["Looking at their gear", "Looked at their gear"],
  ingame_get_fates: ["Looking for FATEs", "Looked for FATEs"],
  ingame_get_inventory: ["Looking through your bags", "Looked through your bags"],
  ingame_get_nearby: ["Looking around you", "Looked around you"],
  ingame_get_open_tasks: ["Checking what you have left", "Checked what you have left"],
  ingame_get_party: ["Looking at your party", "Looked at your party"],
  ingame_get_party_finder: ["Looking through Party Finder", "Looked through Party Finder"],
  ingame_get_player: ["Looking at your character", "Looked at your character"],
  ingame_get_raid_mode: ["Watching the fight", "Watched the fight"],
  ingame_get_situation: ["Checking where you are", "Checked where you are"],
  ingame_get_targets: ["Looking at your target", "Looked at your target"],
  ingame_get_world: ["Checking time and weather", "Checked time and weather"],
  ingame_interact: ["Interacting", "Interacted"],
  ingame_map_flag: ["Using your map", "Used your map"],
  ingame_note_items: ["Remembering that", "Remembered that"],
  ingame_organize_items: ["Moving items", "Moved items"],
  ingame_plan_armoury: ["Checking what you still need", "Checked what you still need"],
  ingame_put_items_back: ["Putting it back", "Put it back"],
  ingame_quest: ["Checking your quests", "Checked your quests"],
  ingame_goals: ["Looking at your goals", "Looked at your goals"],
  ingame_look_at_clothes: ["Going through your wardrobe", "Went through your wardrobe"],
  ingame_make_outfit: ["Putting an outfit together", "Put an outfit together"],
  ingame_screenshot: ["Looking at your game", "Looked at your game"],
  ingame_social: ["Checking your friends", "Checked your friends"],
  ingame_target: ["Changing your target", "Changed your target"],
  ingame_unlocks: ["Checking your unlocks", "Checked your unlocks"],
  plan_craft: ["Planning the craft", "Planned the craft"],
  plan_unlock: ["Finding out how to unlock it", "Found out how to unlock it"],
  read_story: ["Reading your journal", "Read your journal"],
  read_diary: ["Reading your diary", "Read your diary"],
  set_my_name: ["Learning its new name", "Got a name from you"],
  search_items: ["Looking up items", "Looked up items"],
  get_catch_times: ["Finding out when to catch it", "Found out when to catch it"],
  get_schedule: ["Checking the clock", "Checked the clock"],
  find_upgrade: ["Looking for better gear", "Looked for better gear"],
  get_item_sources: ["Finding out how to get it", "Found out how to get it"],
  get_rotation_guide: ["Reading how to play the job", "Read how to play the job"],
  make_rotation: ["Drawing the rotation", "Drew the rotation"],
  get_raid_guide: ["Reading the raid guide", "Read the raid guide"],
  get_market_prices: ["Checking market prices", "Checked market prices"],
  tell_me_when: ["Setting a reminder", "Took care of your reminders"],
  web_search: ["Searching the web", "Searched the web"],
};

function toolTitle({ state, toolName }: ToolPart) {
  const name = humanizeIdentifier(toolName.replace(/^ingame_(get_)?/u, ""));
  const [running, done] = TOOL_TITLES[toolName] ?? [name, name];
  if (state === "input-available") return running;
  return state === "output-error" ? `${running}: that didn’t work` : done;
}

function ReasoningSummary({ text }: Readonly<{ text: string }>) {
  const summary = reasoningStage(text);
  if (!summary) return null;

  return (
    <div className="flex min-w-0 items-start gap-2 py-0.5 text-sm text-muted-foreground">
      <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center">
        <span className="size-1 rounded-full bg-current opacity-60" />
      </span>
      <p className="min-w-0 break-words leading-5">{summary}</p>
    </div>
  );
}

function reasoningStage(text: string) {
  const summaries = text
    .replace(/\*{4}/gu, "**\n**")
    .split(/\n+/u)
    .map((summary) =>
      summary
        .trim()
        .replace(/^\*\*(.+)\*\*$/u, "$1")
        .trim(),
    )
    .filter(Boolean);

  const summary = summaries.at(-1);
  if (!summary) return undefined;

  const normalized = summary.toLowerCase();
  if (/fallback/u.test(normalized)) return "Preparing a text fallback";
  if (/schema|root (?:component|element)|(?:component|element) structure/u.test(normalized)) {
    return "Preparing the visual answer";
  }
  if (/icon.*search|search.*icon|icon label/u.test(normalized)) return "Finding matching icons";
  if (/refin|clarif|verif|fact|effect|usage detail/u.test(normalized)) {
    return "Checking the details";
  }
  return summary;
}

function compactActivityParts(parts: readonly MessagePart[]) {
  const compacted: MessagePart[] = [];

  for (const part of parts) {
    const previous = compacted.at(-1);
    if (part.type === "reasoning" && previous?.type === "reasoning") {
      compacted[compacted.length - 1] = part;
    } else {
      compacted.push(part);
    }
  }

  return compacted;
}

function humanizeIdentifier(identifier: string) {
  const initialisms: Record<string, string> = {
    api: "API",
    bis: "BiS",
    ffxiv: "FFXIV",
    id: "ID",
    pvp: "PvP",
    ui: "UI",
    url: "URL",
  };

  return identifier
    .split(/[-_\s]+/u)
    .filter(Boolean)
    .map((word) => initialisms[word.toLowerCase()] ?? titleCaseWord(word))
    .join(" ");
}

function titleCaseWord(word: string) {
  const normalized = word.toLowerCase();
  return `${normalized.charAt(0).toUpperCase()}${normalized.slice(1)}`;
}

/** What the agent photographed in the game, for the player to see and keep. */
function GamePicture({ url }: Readonly<{ url: string }>) {
  return (
    <figure className="group/picture relative w-full max-w-xl overflow-hidden rounded-xl border border-border/70">
      <PictureButton
        className="block w-full cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        pictures={[{ name: "Your game just now", url }]}
      >
        <img alt="Your game just now" className="aspect-video w-full object-cover" src={url} />
      </PictureButton>
      <Button
        aria-label="Save picture"
        className="absolute right-2 bottom-2 bg-background/80 backdrop-blur-sm"
        nativeButton={false}
        render={<a download={`agent-xiv-${url.split("/").at(-1)}`} href={url} />}
        size="sm"
        variant="outline"
      >
        <DownloadIcon data-icon="inline-start" />
        Save
      </Button>
    </figure>
  );
}

function partKey(part: MessagePart, index: number): string {
  return part.type === "dynamic-tool" ? part.toolCallId : `${part.type}:${index}`;
}
