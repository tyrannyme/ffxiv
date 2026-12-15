import {
  ArrowUpIcon,
  CheckIcon,
  CornerUpRightIcon,
  ListPlusIcon,
  type LucideIcon,
  PlayIcon,
  SquareIcon,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const STOPPING_MS = 10_000;
const GUARD_MS = 500;

/**
 * Stop is "pending" until the answer has ended. After that the button has "landed" for a moment, in which a
 * second press on Stop can't hit what took its place.
 */
export function useStop(isBusy: boolean, onStop: () => void) {
  const [phase, setPhase] = useState<"pending" | "landed">();
  if (phase === "pending" && !isBusy) setPhase("landed");
  else if (phase === "landed" && isBusy) setPhase(undefined);

  useEffect(() => {
    if (!phase) return undefined;
    const timeout = window.setTimeout(
      () => setPhase(undefined),
      phase === "pending" ? STOPPING_MS : GUARD_MS,
    );
    return () => window.clearTimeout(timeout);
  }, [phase]);

  const stop = useCallback(() => {
    setPhase("pending");
    onStop();
  }, [onStop]);
  return { hasLanded: phase === "landed", isStopping: phase === "pending", stop };
}

/** Ctrl shows on the button what it would do. */
function useModifier() {
  const [isHeld, setIsHeld] = useState(false);
  useEffect(() => {
    const read = (event: KeyboardEvent) => setIsHeld(event.ctrlKey || event.metaKey);
    const release = () => setIsHeld(false);
    window.addEventListener("keydown", read);
    window.addEventListener("keyup", read);
    window.addEventListener("blur", release);
    return () => {
      window.removeEventListener("keydown", read);
      window.removeEventListener("keyup", read);
      window.removeEventListener("blur", release);
    };
  }, []);
  return isHeld;
}

type Action = { icon: LucideIcon; label: string; run: (waits: boolean) => void };

/** One button: it sends what was typed, stops the answer when nothing was, or goes on with what waits. */
export function SendButton({
  canSend,
  hasMessage,
  isBusy,
  isEditing,
  onResume,
  onSend,
  stopping: { hasLanded, isStopping, stop },
}: Readonly<{
  canSend: boolean;
  hasMessage: boolean;
  isBusy: boolean;
  isEditing: boolean;
  /** Set when messages wait and nothing is being answered. */
  onResume?: () => void;
  onSend: (waits: boolean) => void;
  stopping: ReturnType<typeof useStop>;
}>) {
  const waits = useModifier();
  const stops = (isBusy && !hasMessage && !isEditing) || isStopping;

  const action: Action = stops
    ? { icon: SquareIcon, label: isStopping ? "Stopping" : "Stop", run: stop }
    : isEditing
      ? { icon: CheckIcon, label: "Save the change", run: onSend }
      : onResume && !hasMessage
        ? { icon: PlayIcon, label: "Send what waits", run: onResume }
        : !isBusy
          ? { icon: ArrowUpIcon, label: "Send", run: onSend }
          : waits
            ? { icon: ListPlusIcon, label: "Ask after this answer", run: onSend }
            : { icon: CornerUpRightIcon, label: "Change its course", run: onSend };
  const { icon: Icon, label, run } = action;

  return (
    <Tooltip>
      <TooltipTrigger
        delay={0}
        render={
          <Button
            aria-label={label}
            className={cn(
              "size-9 rounded-full transition-[background-color,scale] hover:scale-105 motion-reduce:hover:scale-100 [&_svg]:size-5!",
              stops &&
                "bg-foreground text-background hover:bg-foreground/85 [&_svg]:size-3.5! [&_svg]:fill-current",
            )}
            disabled={isStopping || (!stops && !(canSend && (hasMessage || onResume)))}
            onClick={(event) => {
              if (!hasLanded) run(event.ctrlKey || event.metaKey);
            }}
            onPointerDown={(event) => event.preventDefault()}
            size="icon"
            type="button"
          />
        }
      >
        <Icon aria-hidden="true" />
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
