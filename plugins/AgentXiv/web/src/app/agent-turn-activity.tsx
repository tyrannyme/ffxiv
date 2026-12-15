import { ChevronRightIcon } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

/** Holds the answer's place until its first piece is ready. */
export function AgentWorkingIndicator({ startedAt }: Readonly<{ startedAt: string }>) {
  return (
    <div>
      <p className="border-b border-border/60 pt-1 pb-2 text-sm leading-6 text-muted-foreground tabular-nums">
        <WorkedFor startedAt={startedAt} />
      </p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        <span className="shimmer motion-reduce:shimmer-none">Thinking</span>
      </p>
    </div>
  );
}

/** How long it took, and below it what is happening now. The steps open on request. */
export function AgentTurnActivity({
  children,
  className,
  finishedAt,
  isCancelled,
  isStreaming,
  startedAt,
  step,
}: Readonly<{
  children: ReactNode;
  className?: string;
  finishedAt?: string;
  isCancelled: boolean;
  isStreaming: boolean;
  startedAt: string;
  /** What it is doing now. Nothing while it writes the answer. */
  step?: string;
}>) {
  return (
    <Collapsible className={cn("w-full", className)}>
      <CollapsibleTrigger className="group/trigger flex w-full min-w-0 items-center gap-1 border-b border-border/60 pt-1 pb-2 text-left text-sm leading-6 text-muted-foreground outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
        <span className="tabular-nums">
          <WorkedFor
            finishedAt={isStreaming ? undefined : finishedAt}
            isCancelled={isCancelled}
            startedAt={startedAt}
          />
        </span>
        <ChevronRightIcon
          aria-hidden="true"
          className="size-3.5 shrink-0 group-data-panel-open/trigger:rotate-90"
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-2 flex flex-col gap-1 border-l border-border py-1 pl-3">
        {children}
      </CollapsibleContent>
      {isStreaming && step ? (
        <p aria-live="polite" className="mt-2 truncate text-sm leading-6 text-muted-foreground">
          <span className="shimmer motion-reduce:shimmer-none">{step}</span>
        </p>
      ) : null}
    </Collapsible>
  );
}

function WorkedFor({
  finishedAt,
  isCancelled = false,
  startedAt,
}: Readonly<{ finishedAt?: string; isCancelled?: boolean; startedAt: string }>) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (finishedAt) return undefined;
    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, [finishedAt]);

  const end = finishedAt ? Date.parse(finishedAt) : now;
  const seconds = Math.max(0, Math.round((end - Date.parse(startedAt)) / 1000));
  if (!finishedAt) return seconds === 0 ? "Working" : `Working for ${formatDuration(seconds)}`;
  return `${isCancelled ? "You stopped after" : "Worked for"} ${formatDuration(Math.max(1, seconds))}`;
}

function formatDuration(seconds: number) {
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return remainder === 0 ? `${minutes}m` : `${minutes}m ${remainder}s`;
}
