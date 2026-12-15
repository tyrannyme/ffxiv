import { Button } from "@/components/ui/button";
import type { Spot } from "@/lib/places";
import { MapFlag } from "./map-flag";
import { useMapFlag } from "./use-map-flag";

/** Puts the flag on the map in the game, when the player presses it. */
export function FlagButton({ place }: Readonly<{ place: Spot }>) {
  const { isSet, problem, put } = useMapFlag(place);
  return (
    <span className="inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1">
      <Button
        className="h-10 gap-2 rounded-xl px-3.5 text-base"
        onClick={put}
        // The keyboard stays with the composer, as with the teleport button.
        onMouseDown={(event) => event.preventDefault()}
        type="button"
      >
        <MapFlag isSet={isSet} />
        {isSet ? "It’s on your map" : "Put a flag on my map"}
      </Button>
      <span className="text-sm text-muted-foreground empty:absolute" role="status">
        {problem}
      </span>
    </span>
  );
}
