import { ChevronDownIcon } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import { Spinner } from "@/components/ui/spinner";

export function AgentWorkingIndicator() {
  return (
    <Marker aria-live="polite" aria-label="Agent XIV is working" className="py-1">
      <MarkerIcon>
        <Spinner aria-hidden="true" aria-label={undefined} />
      </MarkerIcon>
      <MarkerContent>Working…</MarkerContent>
    </Marker>
  );
}

export function AgentTurnActivity({
  children,
  finishedAt,
  isCancelled,
  isStreaming,
  startedAt,
}: Readonly<{
  children: ReactNode;
  finishedAt?: string;
  isCancelled: boolean;
  isStreaming: boolean;
  startedAt: string;
}>) {
  const [open, setOpen] = useState(isStreaming);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    setOpen(isStreaming);
    if (!isStreaming) return undefined;
    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, [isStreaming]);

  const end = finishedAt ? Date.parse(finishedAt) : now;
  const seconds = Math.max(0, Math.round((end - Date.parse(startedAt)) / 1000));
  const label = isCancelled
    ? `Work stopped · ${formatDuration(seconds)}`
    : `${isStreaming ? "Working" : "Work details"} · ${formatDuration(seconds)}`;

  return (
    <Collapsible className="w-full" onOpenChange={setOpen} open={open}>
      <CollapsibleTrigger className="group/trigger flex items-center gap-1.5 py-1 text-left text-sm text-muted-foreground hover:text-foreground">
        {isStreaming ? <Spinner aria-hidden="true" aria-label={undefined} /> : null}
        <span className="tabular-nums">{label}</span>
        <ChevronDownIcon
          aria-hidden="true"
          className="size-4 transition-transform group-data-panel-open/trigger:rotate-180 motion-reduce:transition-none"
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-1 flex flex-col gap-1 border-l border-border py-1 pl-3 data-closed:animate-out data-open:animate-in motion-reduce:animate-none">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}

function formatDuration(seconds: number) {
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return remainder === 0 ? `${minutes}m` : `${minutes}m ${remainder}s`;
}
