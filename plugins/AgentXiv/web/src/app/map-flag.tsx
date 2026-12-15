import { cn } from "@/lib/utils";

/** The flag from the game's own map. It drops when it is set. */
export function MapFlag({ className, isSet }: Readonly<{ className?: string; isSet: boolean }>) {
  return (
    <img
      alt=""
      className={cn("map-flag", isSet && "map-flag-set", className)}
      draggable={false}
      src="/game/icon/60561.png"
    />
  );
}
