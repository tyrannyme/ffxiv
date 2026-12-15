import {
  createContext,
  type MouseEvent,
  type ReactNode,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { api } from "@/lib/api";
import {
  isSameSpot,
  keepCoordinatesTogether,
  readPlaceName,
  removeCoordinates,
  type Spot,
} from "@/lib/places";
import { cn } from "@/lib/utils";
import { MapPin } from "./map-pin";
import { PlaceMap } from "./place-map";
import { useMapPin } from "./use-map-pin";

type ZoneMap = { picture?: string; size?: number };
const maps = new Map<string, Promise<ZoneMap>>();

function findMap(zone: string) {
  let map = maps.get(zone);
  if (!map) {
    map = api<ZoneMap>("GET", `/api/map?zone=${encodeURIComponent(zone)}`).catch(() => ({}));
    maps.set(zone, map);
  }
  return map;
}

type Shown = { add: (spot: Spot) => () => void; spots: readonly Spot[] };
const ShownOnCards = createContext<Shown | undefined>(undefined);

/** Around one answer, so that a place with a card isn't offered a second time in the words. */
export function PlacesInAnswer({ children }: Readonly<{ children: ReactNode }>) {
  const [spots, setSpots] = useState<readonly Spot[]>([]);
  const shown = useMemo<Shown>(
    () => ({
      add: (spot) => {
        setSpots((known) => [...known, spot]);
        return () => setSpots((known) => known.filter((one) => one !== spot));
      },
      spots,
    }),
    [spots],
  );
  return <ShownOnCards value={shown}>{children}</ShownOnCards>;
}

/** Says that a card in this answer has a button for this place. */
export function usePlaceOnCard(spot: Spot | undefined) {
  const add = useContext(ShownOnCards)?.add;
  const key = spot && `${spot.zone}/${spot.x}/${spot.y}`;
  const latest = useRef(spot);
  latest.current = spot;
  useEffect(() => (key && latest.current ? add?.(latest.current) : undefined), [add, key]);
}

/** A place in a sentence. A press puts the pin there, and pointing at it shows where that is. */
export function PlaceLink({ children, spot }: Readonly<{ children: ReactNode; spot: Spot }>) {
  const { isSet, problem, put } = useMapPin(spot);
  const isOnCard = useContext(ShownOnCards)?.spots.some((one) => isSameSpot(one, spot)) ?? false;
  const [isOpen, setIsOpen] = useState(false);
  const [map, setMap] = useState<ZoneMap>();
  const byTouch = useRef(false);
  const coordinates = `X ${spot.x}, Y ${spot.y}`;

  useEffect(() => {
    let stopped = false;
    void findMap(spot.zone).then((found) => {
      if (!stopped) setMap(found);
      return undefined;
    });
    return () => {
      stopped = true;
    };
  }, [spot.zone]);

  // A finger can't point, so what a press showed goes away by itself.
  useEffect(() => {
    if (!isOpen || !byTouch.current) return undefined;
    const timeout = window.setTimeout(() => setIsOpen(false), 5_000);
    return () => window.clearTimeout(timeout);
  }, [isOpen]);

  const words = takeCoordinatesOut(children, spot.zone);
  if (isOnCard) return words;

  const press = () => {
    setIsOpen(true);
    void put();
  };
  return (
    <Tooltip
      onOpenChange={(open, { reason }) => {
        // The press is what it has news about.
        if (open || reason !== "trigger-press") setIsOpen(open);
      }}
      open={isOpen}
    >
      <TooltipTrigger
        closeDelay={120}
        delay={300}
        render={
          <span
            aria-label={`${readText(words)}, ${coordinates}. ${isSet ? "It’s on your map" : "Put a pin on the map"}`}
            className={"place-link"}
            onClick={press}
            onKeyDown={(event) => {
              if (event.key !== "Enter" && event.key !== " ") return;
              event.preventDefault();
              press();
            }}
            onMouseDown={(event: MouseEvent) => event.preventDefault()}
            onPointerDown={(event) => {
              byTouch.current = event.pointerType === "touch";
            }}
            onPointerEnter={() => {
              if (map?.picture) new Image().src = map.picture;
            }}
            role="button"
            tabIndex={0}
          />
        }
      >
        <MapPin isSet={isSet} />
        {words}
      </TooltipTrigger>
      <TooltipContent className="place-tip" sideOffset={6}>
        {map?.picture ? (
          <PlaceMap
            className="relative block h-28 w-60 overflow-hidden rounded-md bg-muted"
            isSet={isSet}
            place={{ ...spot, ...map }}
          />
        ) : null}
        <span className="block max-w-60 px-1 pt-1.5 pb-0.5" role="status">
          <span className={cn("block text-sm font-semibold", problem && "text-warn")}>
            {problem ?? (isSet ? "It’s on your map" : "Put a pin on the map")}
          </span>
          <span className="block text-xs text-muted-foreground tabular-nums">
            {spot.zone}, {coordinates}
          </span>
        </span>
      </TooltipContent>
    </Tooltip>
  );
}

function readText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return `${node}`;
  if (Array.isArray(node)) return node.map(readText).join("");
  if (node && typeof node === "object" && "props" in node)
    return readText((node.props as { children?: ReactNode }).children);
  return "";
}

/** The coordinates stand in the tooltip, so the sentence only needs them when nothing else tells the place apart. */
function takeCoordinatesOut(children: ReactNode, zone: string): ReactNode {
  const name = readPlaceName(readText(children), zone);
  if (typeof children === "string") return name ?? keepCoordinatesTogether(children);
  if (!Array.isArray(children)) return children;
  const change = name === undefined ? keepCoordinatesTogether : removeCoordinates;
  return children.map((child: ReactNode) => (typeof child === "string" ? change(child) : child));
}
