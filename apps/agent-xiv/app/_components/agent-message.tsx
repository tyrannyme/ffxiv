"use client";

import type { EveDynamicToolPart, EveMessage, EveMessagePart } from "eve/react";
import { CheckIcon, CopyIcon, FileIcon, ImageIcon, RefreshCwIcon } from "lucide-react";
import { type ComponentProps, memo, useEffect, useState } from "react";
import { toast } from "sonner";

import { MessageAction, MessageActions, MessageResponse } from "@/components/ai-elements/message";
import { GameImage } from "@/components/game-image";
import { FfxivIcon } from "@/components/generative-ui/ffxiv-icon";
import {
  Tool,
  ToolContent,
  ToolHeader,
  ToolInput,
  ToolOutput,
} from "@/components/ai-elements/tool";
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
import { GenerativeUi } from "@/components/generative-ui/renderer";
import { presentUiOutputSchema } from "@/lib/generative-ui/catalog";
import {
  isInlineFfxivIconUrl,
  parseInlineFfxivIconUrl,
  stripInlineFfxivIconMarkdown,
} from "@/lib/ffxiv-icons/inline-markdown";
import { cn } from "@/lib/utils";
import { defaultUrlTransform, type Components, type UrlTransform } from "streamdown";
import {
  type AgentInputResponse,
  AuthorizationPrompt,
  InputRequestActions,
} from "./agent-message-actions";
import { AgentTurnActivity } from "./agent-turn-activity";

type EveFilePart = Extract<EveMessagePart, { type: "file" }>;

export const AgentMessage = memo(function AgentMessage({
  canRespond,
  canRegenerate,
  durationSeconds,
  isCancelled = false,
  isStreaming,
  message,
  onInputResponses,
  onRegenerate,
  pinnedInputRequestId,
  showSendingStatus,
  startedAt,
}: Readonly<{
  canRespond: boolean;
  canRegenerate: boolean;
  durationSeconds?: number;
  isCancelled?: boolean;
  isStreaming: boolean;
  message: EveMessage;
  onInputResponses: (responses: readonly AgentInputResponse[]) => void | Promise<void>;
  onRegenerate: () => void;
  pinnedInputRequestId?: string;
  showSendingStatus: boolean;
  startedAt?: number;
}>) {
  const lastTextIndex = message.parts.reduce(
    (last, part, index) => (part.type === "text" ? index : last),
    -1,
  );
  const isUser = message.role === "user";
  const activityParts = isUser
    ? []
    : compactActivityParts(
        message.parts.filter((part, index) => isActivityPart(part, index, lastTextIndex)),
      );
  const requiresAction = activityParts.some(partRequiresAction);
  const finalTextPart = lastTextIndex < 0 ? undefined : message.parts[lastTextIndex];
  const copyText =
    finalTextPart?.type === "text" ? stripInlineFfxivIconMarkdown(finalTextPart.text) : undefined;

  return (
    <Message align={isUser ? "end" : "start"}>
      <MessageContent>
        <MessageHeader>{isUser ? "You" : "Agent XIV"}</MessageHeader>
        <BubbleGroup>
          {activityParts.length > 0 ? (
            <AgentTurnActivity
              durationSeconds={durationSeconds}
              isCancelled={isCancelled}
              isStreaming={isStreaming}
              requiresAction={requiresAction}
              startedAt={startedAt}
            >
              {activityParts.map((part, index) => (
                <AgentMessagePart
                  canRespond={canRespond}
                  inActivity
                  isUser={false}
                  key={partKey(part, index)}
                  onInputResponses={onInputResponses}
                  part={part}
                  pinnedInputRequestId={pinnedInputRequestId}
                  showCaret={false}
                />
              ))}
            </AgentTurnActivity>
          ) : null}
          {message.parts.map((part, index) =>
            (!isUser && isActivityPart(part, index, lastTextIndex)) ||
            isSupersededGeneratedUi(message.parts, part, index) ? null : (
              <AgentMessagePart
                canRespond={canRespond}
                inActivity={false}
                isUser={isUser}
                key={partKey(part, index)}
                onInputResponses={onInputResponses}
                part={part}
                pinnedInputRequestId={pinnedInputRequestId}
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
        {message.metadata?.optimistic && showSendingStatus ? (
          <MessageFooter>
            <Marker>
              <MarkerContent>Sending…</MarkerContent>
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
  canRespond,
  inActivity,
  isUser,
  onInputResponses,
  part,
  pinnedInputRequestId,
  showCaret,
}: Readonly<{
  canRespond: boolean;
  inActivity: boolean;
  isUser: boolean;
  onInputResponses: (responses: readonly AgentInputResponse[]) => void | Promise<void>;
  part: EveMessagePart;
  pinnedInputRequestId?: string;
  showCaret: boolean;
}>) {
  switch (part.type) {
    case "step-start":
      return null;
    case "text": {
      if (inActivity) {
        return (
          <MessageResponse
            className="text-muted-foreground"
            components={assistantMarkdownComponents}
            mode="static"
            parseIncompleteMarkdown={false}
            urlTransform={assistantMarkdownUrlTransform}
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
                components={assistantMarkdownComponents}
                isAnimating={showCaret}
                mode={showCaret ? "streaming" : "static"}
                parseIncompleteMarkdown={showCaret}
                urlTransform={assistantMarkdownUrlTransform}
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
    case "authorization":
      return <AuthorizationPrompt part={part} />;
    case "dynamic-tool": {
      const generatedUi = readGeneratedUi(part);
      if (generatedUi) return <GenerativeUi spec={generatedUi.spec} />;

      const isQuestionTool =
        part.toolName === "ask_question" || part.toolMetadata?.eve?.inputRequest !== undefined;
      const isPinnedInputRequest = part.toolCallId === pinnedInputRequestId;
      return (
        <Tool
          defaultOpen={
            !isPinnedInputRequest &&
            (part.state === "approval-requested" || part.state === "approval-responded")
          }
        >
          <ToolHeader
            className="py-0.5"
            state={part.state}
            title={toolTitle(part)}
            toolName={part.toolName}
            type="dynamic-tool"
          />
          {isPinnedInputRequest ? null : (
            <ToolContent>
              {isQuestionTool ? null : <ToolInput input={part.input} />}
              <InputRequestActions
                canRespond={canRespond}
                onInputResponses={onInputResponses}
                part={part}
              />
              <ToolOutput errorText={part.errorText} output={part.output} />
            </ToolContent>
          )}
        </Tool>
      );
    }
  }

  return null;
}

const assistantMarkdownComponents: Components = {
  img: AssistantMarkdownImage,
};

const assistantMarkdownUrlTransform: UrlTransform = (url, key, node) => {
  if (key === "src" && isInlineFfxivIconUrl(url)) {
    return parseInlineFfxivIconUrl(url) ? url : null;
  }
  return defaultUrlTransform(url, key, node);
};

function AssistantMarkdownImage({
  alt,
  node: _node,
  src,
  ...props
}: ComponentProps<"img"> & { node?: unknown }) {
  const [failed, setFailed] = useState(false);
  const assetId = typeof src === "string" ? parseInlineFfxivIconUrl(src) : undefined;
  if (assetId) {
    return (
      <FfxivIcon
        alt=""
        assetId={assetId}
        className="mx-0.5 inline-block align-[-0.2em]"
        size="tiny"
      />
    );
  }

  // A picture can be gone, for example a screenshot that was cleaned up. Show its text then.
  if (failed) return alt ? <em className="text-muted-foreground">{alt}</em> : null;
  // The size of a Markdown image is unknown, which next/image does not allow.
  // oxlint-disable-next-line next/no-img-element
  return <img {...props} alt={alt ?? ""} onError={() => setFailed(true)} src={src} />;
}

function isActivityPart(part: EveMessagePart, index: number, lastTextIndex: number) {
  if (part.type === "dynamic-tool" && readGeneratedUi(part)) return false;
  return (
    part.type === "reasoning" ||
    part.type === "dynamic-tool" ||
    part.type === "authorization" ||
    (part.type === "text" && index !== lastTextIndex)
  );
}

function partRequiresAction(part: EveMessagePart) {
  if (part.type === "authorization") return part.state === "required";
  if (part.type !== "dynamic-tool") return false;
  return (
    part.state === "approval-requested" ||
    (part.toolMetadata?.eve?.inputRequest !== undefined &&
      part.toolMetadata.eve.inputResponse === undefined)
  );
}

function toolTitle(part: EveDynamicToolPart) {
  const running = part.state === "input-streaming" || part.state === "input-available";
  const failed = part.state === "output-error";

  switch (part.toolName) {
    case "load_skill": {
      const skill = readInputString(part.input, "skill");
      const skillName = skill ? humanizeIdentifier(skill) : "Skill";
      return running
        ? `Loading ${skillName}`
        : failed
          ? `Couldn’t load ${skillName}`
          : `Loaded ${skillName}`;
    }
    case "search_ffxiv_icons": {
      const labels = readQueryLabels(part.input);
      const subject = labels.length > 0 ? ` for ${formatLabelList(labels)}` : "";
      return running
        ? `Searching FFXIV Icons${subject}`
        : failed
          ? "FFXIV icon search failed"
          : `Searched FFXIV Icons${subject}`;
    }
    case "web_search":
      return running ? "Searching the web" : failed ? "Search unavailable" : "Searched the web";
    case "web_fetch":
      return running ? "Opening page" : failed ? "Couldn’t open page" : "Opened page";
    case "get_ffxiv_news":
      return running
        ? "Checking FFXIV news"
        : failed
          ? "News source unavailable"
          : "Checked FFXIV news";
    case "ingame_screenshot":
      return running ? "Capturing screenshot" : failed ? "Screenshot failed" : "Screenshot";
    case "ingame_unlocks":
      return running ? "Checking unlocks" : failed ? "Unlocks lookup failed" : "Unlock catalog";
    case "ingame_get_party":
      return running ? "Reading party" : failed ? "Party lookup failed" : "Party";
    case "ingame_get_duty":
      return running ? "Checking duty" : failed ? "Duty lookup failed" : "Duty";
    case "ingame_get_fates":
      return running ? "Reading FATEs" : failed ? "FATE lookup failed" : "FATEs";
    case "ingame_get_chat":
      return running ? "Reading chat" : failed ? "Chat lookup failed" : "Chat";
    case "ingame_get_world":
      return running ? "Reading world state" : failed ? "World state failed" : "World / weather";
    case "agent":
      return running
        ? "Delegating task"
        : failed
          ? "Delegated task didn’t finish"
          : "Delegated task";
    case "present_ui":
      return running
        ? "Preparing visual answer"
        : failed
          ? "Visual answer unavailable"
          : "Prepared visual answer";
    case "check_ui":
      return running
        ? "Checking interface"
        : failed
          ? "Interface draft needs changes"
          : "Checked interface";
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

function compactActivityParts(parts: readonly EveMessagePart[]) {
  const compacted: EveMessagePart[] = [];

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

function readInputString(input: unknown, key: string) {
  if (!isRecord(input)) return undefined;
  const value = input[key];
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function readQueryLabels(input: unknown) {
  if (!isRecord(input) || !Array.isArray(input.queries)) return [];
  return input.queries.flatMap((query) => {
    if (!isRecord(query) || typeof query.label !== "string") return [];
    const label = query.label.trim();
    return label ? [label] : [];
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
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

function formatLabelList(labels: readonly string[]) {
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} & ${labels[1]}`;
  if (labels.length === 3) return `${labels[0]}, ${labels[1]} & ${labels[2]}`;
  return `${labels.slice(0, 3).join(", ")} & ${labels.length - 3} more`;
}

function readGeneratedUi(part: EveDynamicToolPart) {
  if (part.toolName !== "present_ui" || part.state !== "output-available") return undefined;
  const parsed = presentUiOutputSchema.safeParse(part.output);
  return parsed.success ? parsed.data : undefined;
}

function isSupersededGeneratedUi(
  parts: readonly EveMessagePart[],
  part: EveMessagePart,
  index: number,
) {
  if (part.type !== "dynamic-tool") return false;
  if (!readGeneratedUi(part)) return false;

  // A later successful presentation is the model's revision. Durable retries and repairs may
  // use a different call id or summary, but a chat answer should still contain one final surface.
  return parts.slice(index + 1).some((candidate) => {
    if (candidate.type !== "dynamic-tool") return false;
    return readGeneratedUi(candidate) !== undefined;
  });
}

function AttachmentPart({ part }: Readonly<{ part: EveFilePart }>) {
  const label = part.filename ?? "Attachment";
  const isImage = part.mediaType.startsWith("image/") && part.url;

  const content = (
    <Attachment>
      <AttachmentMedia variant={isImage ? "image" : "icon"}>
        {isImage ? (
          <GameImage
            alt={label}
            fallback={<ImageIcon aria-hidden="true" />}
            height={40}
            src={part.url}
            unoptimized
            width={40}
          />
        ) : (
          <FileIcon aria-hidden="true" />
        )}
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>{label}</AttachmentTitle>
        <AttachmentDescription>
          {[part.mediaType, formatBytes(part.size)].filter(Boolean).join(" · ")}
        </AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  );

  return part.url ? (
    <a aria-label={`Open ${label}`} href={part.url} rel="noreferrer" target="_blank">
      {content}
    </a>
  ) : (
    content
  );
}

function formatBytes(size: number | undefined): string | undefined {
  if (size === undefined) return undefined;
  const formatter = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 });
  if (size < 1024) return `${formatter.format(size)} B`;
  if (size < 1024 * 1024) return `${formatter.format(size / 1024)} KB`;
  return `${formatter.format(size / (1024 * 1024))} MB`;
}

function partKey(part: EveMessagePart, index: number): string {
  if (part.type === "authorization") {
    return `authorization:${part.turnId}:${part.stepIndex}:${part.name}`;
  }
  if (part.type === "dynamic-tool") return part.toolCallId;
  return `${part.type}:${index}`;
}
