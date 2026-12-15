"use client";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { GameImage } from "@/components/game-image";
import { cn } from "@/lib/utils";
import type { DynamicToolUIPart, ToolUIPart } from "ai";
import {
  CheckIcon,
  ChevronDownIcon,
  CircleIcon,
  ClockIcon,
  LoaderCircleIcon,
  XCircleIcon,
} from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { isValidElement } from "react";

import { CodeBlock } from "./code-block";

export type ToolProps = ComponentProps<typeof Collapsible>;

export const Tool = ({ className, ...props }: ToolProps) => (
  <Collapsible className={cn("group not-prose w-full", className)} {...props} />
);

export type ToolPart = ToolUIPart | DynamicToolUIPart;

export type ToolHeaderProps = {
  title?: string;
  className?: string;
} & (
  | { type: ToolUIPart["type"]; state: ToolUIPart["state"]; toolName?: never }
  | {
      type: DynamicToolUIPart["type"];
      state: DynamicToolUIPart["state"];
      toolName: string;
    }
);

const statusIcons: Record<ToolPart["state"], ReactNode> = {
  "approval-requested": <ClockIcon className="size-4" />,
  "approval-responded": <CheckIcon className="size-4" />,
  "input-available": (
    <LoaderCircleIcon className="size-4 animate-spin motion-reduce:animate-none" />
  ),
  "input-streaming": <CircleIcon className="size-4" />,
  "output-available": <CheckIcon className="size-4" />,
  "output-denied": <XCircleIcon className="size-4" />,
  "output-error": <XCircleIcon className="size-4" />,
};

export const ToolHeader = ({
  className,
  title,
  type,
  state,
  toolName,
  ...props
}: ToolHeaderProps) => {
  const derivedName = type === "dynamic-tool" ? toolName : type.split("-").slice(1).join("-");

  return (
    <CollapsibleTrigger
      className={cn(
        "group/trigger flex w-full min-w-0 items-center gap-2 py-1 text-left text-sm text-muted-foreground transition-colors hover:text-foreground",
        className,
      )}
      {...props}
    >
      <span className="shrink-0" aria-hidden="true">
        {statusIcons[state]}
      </span>
      <span className="min-w-0 flex-1 truncate">{title ?? derivedName}</span>
      <ChevronDownIcon className="size-4 shrink-0 transition-transform group-data-panel-open/trigger:rotate-180" />
    </CollapsibleTrigger>
  );
};

export type ToolContentProps = ComponentProps<typeof CollapsibleContent>;

export const ToolContent = ({ className, ...props }: ToolContentProps) => (
  <CollapsibleContent
    className={cn(
      "data-closed:fade-out-0 data-closed:slide-out-to-top-1 data-open:slide-in-from-top-1 space-y-4 py-2 pl-6 text-popover-foreground outline-none data-closed:animate-out data-open:animate-in motion-reduce:animate-none",
      className,
    )}
    {...props}
  />
);

export type ToolInputProps = ComponentProps<"div"> & {
  input: ToolPart["input"];
};

export const ToolInput = ({ className, input, ...props }: ToolInputProps) => (
  <div className={cn("space-y-2 overflow-hidden", className)} {...props}>
    <h4 className="font-medium text-muted-foreground text-xs uppercase tracking-wide">
      Parameters
    </h4>
    <div className="rounded-md bg-muted/50">
      <CodeBlock code={JSON.stringify(input, null, 2)} language="json" />
    </div>
  </div>
);

export type ToolOutputProps = ComponentProps<"div"> & {
  output: ToolPart["output"];
  errorText: ToolPart["errorText"];
};

export const ToolOutput = ({ className, output, errorText, ...props }: ToolOutputProps) => {
  if (!(output || errorText)) {
    return null;
  }

  const imageUrl =
    typeof output === "object" &&
    output !== null &&
    !isValidElement(output) &&
    "imageUrl" in output &&
    typeof (output as { imageUrl?: unknown }).imageUrl === "string"
      ? (output as { imageUrl: string }).imageUrl
      : null;

  let Output = <div>{output as ReactNode}</div>;

  if (typeof output === "object" && !isValidElement(output)) {
    Output = <CodeBlock code={JSON.stringify(output, null, 2)} language="json" />;
  } else if (typeof output === "string") {
    Output = <CodeBlock code={output} language="json" />;
  }

  return (
    <div className={cn("space-y-2", className)} {...props}>
      <h4 className="font-medium text-muted-foreground text-xs uppercase tracking-wide">Details</h4>
      {imageUrl ? (
        <GameImage
          alt="In-game screenshot"
          className="h-auto max-h-[28rem] w-auto max-w-full rounded-md border border-border object-contain"
          fallback={
            <p className="text-sm text-muted-foreground">This screenshot is no longer stored.</p>
          }
          height={1080}
          src={imageUrl}
          unoptimized
          width={1920}
        />
      ) : null}
      <div
        className={cn(
          "overflow-x-auto rounded-md text-xs [&_table]:w-full",
          "bg-muted/50 text-foreground",
        )}
      >
        {errorText && <div>{errorText}</div>}
        {Output}
      </div>
    </div>
  );
};
