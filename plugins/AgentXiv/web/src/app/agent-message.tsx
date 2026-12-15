import { CheckIcon, CopyIcon, DownloadIcon, FileIcon, RefreshCwIcon } from "lucide-react";
import { Fragment, memo, useEffect, useState } from "react";
import { toast } from "sonner";

import { MessageAction, MessageActions, MessageResponse } from "@/components/ai-elements/message";
import { Tool, ToolContent, ToolData, ToolHeader } from "@/components/ai-elements/tool";
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { Message, MessageContent, MessageFooter, MessageHeader } from "@/components/ui/message";
import type { FilePart, Message as ChatMessage, MessagePart, Source, ToolPart } from "@/lib/api";
import { cn } from "@/lib/utils";
import { AgentTurnActivity } from "./agent-turn-activity";

export const AgentMessage = memo(function AgentMessage({
  canRegenerate,
  message,
  onRegenerate,
}: Readonly<{
  canRegenerate: boolean;
  message: ChatMessage;
  onRegenerate: () => void;
}>) {
  const lastTextIndex = message.parts.findLastIndex((part) => part.type === "text");
  const isUser = message.role === "user";
  const isStreaming = message.state === "running";
  const isCancelled = message.state === "stopped";
  const activityParts = isUser
    ? []
    : compactActivityParts(
        message.parts.filter((part, index) => isActivityPart(part, index, lastTextIndex)),
      );
  const finalTextPart = message.parts[lastTextIndex];
  const copyText = finalTextPart?.type === "text" ? finalTextPart.text : undefined;

  return (
    <Message align={isUser ? "end" : "start"}>
      <MessageContent>
        <MessageHeader>{isUser ? "You" : "Agent XIV"}</MessageHeader>
        <BubbleGroup>
          {activityParts.length > 0 ? (
            <AgentTurnActivity
              finishedAt={message.finishedAt}
              isCancelled={isCancelled}
              isStreaming={isStreaming}
              startedAt={message.createdAt}
            >
              {activityParts.map((part, index) => (
                <AgentMessagePart
                  inActivity
                  isUser={false}
                  key={partKey(part, index)}
                  part={part}
                  showCaret={false}
                />
              ))}
            </AgentTurnActivity>
          ) : null}
          {message.parts.map((part) =>
            part.type === "dynamic-tool" && part.picture ? (
              <GamePicture key={part.toolCallId} url={part.picture} />
            ) : null,
          )}
          {message.parts.map((part, index) =>
            !isUser && isActivityPart(part, index, lastTextIndex) ? null : (
              <AgentMessagePart
                inActivity={false}
                isUser={isUser}
                key={partKey(part, index)}
                part={part}
                showCaret={isStreaming && !isUser && index === lastTextIndex}
              />
            ),
          )}
          {message.sources && !isStreaming && copyText ? (
            <Sources sources={message.sources} />
          ) : null}
          {!isUser && isCancelled && !copyText && activityParts.length === 0 ? (
            <p className="text-sm text-muted-foreground">Stopped before a reply was written.</p>
          ) : null}
        </BubbleGroup>
        {!isUser && !isStreaming && (copyText || canRegenerate) ? (
          <MessageFooter className="opacity-60 transition-opacity motion-reduce:transition-none sm:opacity-0 sm:group-hover/message:opacity-100 sm:group-focus-within/message:opacity-100">
            <MessageActions>
              {copyText ? <CopyMessageAction text={copyText} /> : null}
              {canRegenerate ? (
                <MessageAction label="Regenerate response" onClick={onRegenerate}>
                  <RefreshCwIcon aria-hidden="true" />
                </MessageAction>
              ) : null}
            </MessageActions>
          </MessageFooter>
        ) : null}
        {!isUser && isCancelled && !isStreaming ? (
          <MessageFooter>
            <Marker>
              <MarkerContent>Stopped</MarkerContent>
            </Marker>
          </MessageFooter>
        ) : null}
      </MessageContent>
    </Message>
  );
});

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

function CopyMessageAction({ text }: Readonly<{ text: string }>) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timeout = window.setTimeout(() => setCopied(false), 1_500);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      toast.error("Couldn’t copy this message.");
    }
  };

  return (
    <MessageAction label={copied ? "Copied" : "Copy message"} onClick={copy}>
      {copied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
    </MessageAction>
  );
}

function AgentMessagePart({
  inActivity,
  isUser,
  part,
  showCaret,
}: Readonly<{
  inActivity: boolean;
  isUser: boolean;
  part: MessagePart;
  showCaret: boolean;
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
      const keepOnOneLine = isUser && part.text.length <= 24 && !part.text.includes("\n");
      return (
        <Bubble
          align={isUser ? "end" : "start"}
          className={cn(keepOnOneLine && "w-auto max-w-none")}
          variant={isUser ? "default" : "ghost"}
        >
          <BubbleContent className={cn(keepOnOneLine && "w-max max-w-none")}>
            {isUser ? (
              <p className={cn("whitespace-pre-wrap", keepOnOneLine && "whitespace-nowrap")}>
                {part.text}
              </p>
            ) : (
              <MessageResponse
                caret="block"
                isAnimating={showCaret}
                mode={showCaret ? "streaming" : "static"}
                parseIncompleteMarkdown={showCaret}
              >
                {part.text}
              </MessageResponse>
            )}
          </BubbleContent>
        </Bubble>
      );
    }
    case "reasoning":
      return <ReasoningSummary text={part.text} />;
    case "file":
      return <AttachmentPart part={part} />;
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

/** Everything before the last text is on the way to the answer. */
function isActivityPart(part: MessagePart, index: number, lastTextIndex: number) {
  return part.type !== "file" && (part.type !== "text" || index !== lastTextIndex);
}

/** What a tool is doing, and what it has done. */
const TOOL_TITLES: Readonly<Record<string, readonly [running: string, done: string]>> = {
  ingame_achievement: ["Checking achievements", "Checked achievements"],
  ingame_emote: ["Using an emote", "Emotes"],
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
  ingame_get_inventory: ["Looking in your bags", "Looked in your bags"],
  ingame_get_nearby: ["Looking around you", "Looked around you"],
  ingame_get_open_tasks: ["Checking what you have left", "Checked what you have left"],
  ingame_get_party: ["Looking at your party", "Looked at your party"],
  ingame_get_player: ["Looking at your character", "Looked at your character"],
  ingame_get_raid_mode: ["Watching the fight", "Watched the fight"],
  ingame_get_situation: ["Checking where you are", "Checked where you are"],
  ingame_get_targets: ["Looking at your target", "Looked at your target"],
  ingame_get_world: ["Checking time and weather", "Checked time and weather"],
  ingame_interact: ["Interacting", "Interacted"],
  ingame_map_flag: ["Using your map", "Used your map"],
  ingame_navigate: ["Finding the way", "Walking"],
  ingame_quest: ["Checking your quests", "Checked your quests"],
  ingame_screenshot: ["Looking at your game", "Looked at your game"],
  ingame_social: ["Checking your friends", "Checked your friends"],
  ingame_target: ["Changing your target", "Changed your target"],
  ingame_travel: ["Starting to travel", "Started to travel"],
  ingame_unlocks: ["Checking your unlocks", "Checked your unlocks"],
  search_items: ["Looking up items", "Looked up items"],
  get_catch_times: ["Finding out when to catch it", "Found out when to catch it"],
  get_schedule: ["Checking the clock", "Checked the clock"],
  get_item_sources: ["Finding out how to get it", "Found out how to get it"],
  get_raid_guide: ["Reading the raid guide", "Read the raid guide"],
  get_market_prices: ["Checking market prices", "Checked market prices"],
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
      <a href={url} rel="noreferrer" target="_blank">
        <img alt="Your game just now" className="aspect-video w-full object-cover" src={url} />
      </a>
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

function AttachmentPart({ part }: Readonly<{ part: FilePart }>) {
  const label = part.filename;
  const isImage = part.mediaType.startsWith("image/");

  return (
    <a aria-label={`Open ${label}`} href={part.url} rel="noreferrer" target="_blank">
      <Attachment>
        <AttachmentMedia variant={isImage ? "image" : "icon"}>
          {isImage ? (
            <img alt={label} height={40} src={part.url} width={40} />
          ) : (
            <FileIcon aria-hidden="true" />
          )}
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>{label}</AttachmentTitle>
          <AttachmentDescription>
            {part.mediaType} · {formatBytes(part.size)}
          </AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </a>
  );
}

function formatBytes(size: number) {
  const formatter = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 });
  if (size < 1024) return `${formatter.format(size)} B`;
  if (size < 1024 * 1024) return `${formatter.format(size / 1024)} KB`;
  return `${formatter.format(size / (1024 * 1024))} MB`;
}

function partKey(part: MessagePart, index: number): string {
  return part.type === "dynamic-tool" ? part.toolCallId : `${part.type}:${index}`;
}
