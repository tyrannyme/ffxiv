import { CheckIcon, FlagIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import type { Place } from "./place-map";

/** Puts the flag on the map in the game, when the player presses it. */
export function FlagButton({ place }: Readonly<{ place: Place }>) {
  const [isSet, setIsSet] = useState(false);
  const [problem, setProblem] = useState<string>();

  useEffect(() => {
    if (!isSet) return undefined;
    const timeout = window.setTimeout(() => setIsSet(false), 4_000);
    return () => window.clearTimeout(timeout);
  }, [isSet]);

  const put = async () => {
    const { x, y, zone } = place;
    try {
      const answer = await api<{ problem?: string }>("POST", "/api/flag", { x, y, zone });
      setProblem(answer.problem);
      setIsSet(!answer.problem);
    } catch (error) {
      setProblem((error as Error).message);
    }
  };

  return (
    <span className="inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1">
      <Button
        className="h-10 gap-2 rounded-xl px-3.5 text-base"
        onClick={put}
        // The keyboard stays with the composer, as with the teleport button.
        onMouseDown={(event) => event.preventDefault()}
        type="button"
      >
        {isSet ? <CheckIcon aria-hidden="true" /> : <FlagIcon aria-hidden="true" />}
        {isSet ? "It’s on your map" : "Put a flag on my map"}
      </Button>
      <span className="text-sm text-muted-foreground empty:absolute" role="status">
        {problem}
      </span>
    </span>
  );
}
