import { CheckIcon, CopyIcon, FileIcon, RefreshCwIcon } from "lucide-react";
import { memo, useEffect, useState } from "react";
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
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { Message, MessageContent, MessageFooter, MessageHeader } from "@/components/ui/message";
import type { FilePart, Message as ChatMessage, MessagePart, ToolPart } from "@/lib/api";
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

function toolTitle(part: ToolPart) {
  const running = part.state === "input-available";
  const failed = part.state === "output-error";

  switch (part.toolName) {
    case "search_items":
      return running ? "Looking up items" : failed ? "Item lookup failed" : "Looked up items";
    case "web_search":
      return running ? "Searching the web" : failed ? "Search unavailable" : "Searched the web";
    default: {
      const name = humanizeIdentifier(part.toolName);
      return running ? `Running ${name}` : failed ? `${name} didn’t finish` : name;
    }
  }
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
