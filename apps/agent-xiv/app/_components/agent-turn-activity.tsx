"use client";

import { ChevronDownIcon } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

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
  durationSeconds,
  isCancelled = false,
  isStreaming,
  requiresAction,
  startedAt,
}: Readonly<{
  children: ReactNode;
  durationSeconds?: number;
  isCancelled?: boolean;
  isStreaming: boolean;
  requiresAction: boolean;
  startedAt?: number;
}>) {
  const [open, setOpen] = useState(isStreaming || requiresAction);
  const startRef = useRef(startedAt ?? Date.now());
  const [elapsedSeconds, setElapsedSeconds] = useState(
    () => durationSeconds ?? Math.max(0, Math.round((Date.now() - startRef.current) / 1000)),
  );

  useEffect(() => {
    if (startedAt !== undefined) startRef.current = startedAt;
  }, [startedAt]);

  useEffect(() => {
    if (isStreaming || requiresAction) {
      setOpen(true);
      return;
    }
    setOpen(false);
  }, [isStreaming, requiresAction]);

  useEffect(() => {
    if (!isStreaming) {
      if (durationSeconds !== undefined) setElapsedSeconds(durationSeconds);
      return undefined;
    }

    const updateElapsed = () => {
      setElapsedSeconds(Math.max(0, Math.round((Date.now() - startRef.current) / 1000)));
    };
    updateElapsed();
    const interval = window.setInterval(updateElapsed, 1000);
    return () => window.clearInterval(interval);
  }, [durationSeconds, isStreaming]);

  const label = isCancelled
    ? `Work stopped · ${formatDuration(elapsedSeconds)}`
    : `${isStreaming ? "Working" : "Work details"} · ${formatDuration(elapsedSeconds)}`;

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
