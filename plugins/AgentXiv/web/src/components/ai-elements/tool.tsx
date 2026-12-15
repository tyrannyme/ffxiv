import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import type { ToolPart } from "@/lib/api";
import { CheckIcon, ChevronDownIcon, LoaderCircleIcon, XCircleIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export type ToolProps = ComponentProps<typeof Collapsible>;

export const Tool = ({ className, ...props }: ToolProps) => (
  <Collapsible className={cn("group not-prose w-full", className)} {...props} />
);

export type ToolHeaderProps = { className?: string; state: ToolPart["state"]; title: string };

const statusIcons: Record<ToolPart["state"], ReactNode> = {
  "input-available": (
    <LoaderCircleIcon className="size-4 animate-spin motion-reduce:animate-none" />
  ),
  "output-available": <CheckIcon className="size-4" />,
  "output-error": <XCircleIcon className="size-4" />,
};

export const ToolHeader = ({ className, title, state, ...props }: ToolHeaderProps) => {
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
      <span className="min-w-0 flex-1 truncate">{title}</span>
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

/** What went in or came out, for the curious. */
export function ToolData({ label, value }: Readonly<{ label: string; value: unknown }>) {
  if (value === undefined || value === null || value === "") return null;
  return (
    <div className="space-y-2">
      <h4 className="text-xs font-medium text-muted-foreground">{label}</h4>
      <pre className="max-h-72 overflow-auto rounded-md bg-muted/50 p-3 text-xs whitespace-pre-wrap">
        {typeof value === "string" ? value : JSON.stringify(value, null, 2)}
      </pre>
    </div>
  );
}
