import { cn } from "@/lib/utils";

/** The pin for a place. It drops when it is set. */
export function MapPin({ className, isSet }: Readonly<{ className?: string; isSet: boolean }>) {
  return (
    <svg
      aria-hidden="true"
      className={cn("map-pin", isSet && "map-pin-set", className)}
      viewBox="0 0 16 16"
    >
      <path d="M8 15.2C5 11.7 3 9 3 6.3a5 5 0 0 1 10 0c0 2.7-2 5.4-5 8.9Z" />
      <circle cx="8" cy="6.3" r="1.9" />
    </svg>
  );
}
