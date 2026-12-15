import {
  BowArrowIcon,
  CircleIcon,
  CrosshairIcon,
  HeartPulseIcon,
  type LucideIcon,
  ShieldIcon,
  SkullIcon,
  SquareIcon,
  SwordIcon,
  TriangleIcon,
  UserIcon,
  WandIcon,
  XIcon,
} from "lucide-react";

import { GameImage } from "@/components/game-image";
import { ACTOR_ASSETS, jobActorAsset, MARKER_ASSETS } from "@/lib/raid-mode/assets";
import type {
  ArenaActor,
  ArenaArrow,
  ArenaCallout,
  ArenaMarker,
  ArenaZone,
  EncounterVisual,
  RaidActorToken,
  RaidMarkerToken,
} from "@/lib/raid-mode/types";
import { cn } from "@/lib/utils";

/** Stand-ins for pictures that have not been downloaded. */
const ACTOR_FALLBACKS: Readonly<Record<RaidActorToken, LucideIcon>> = {
  add: SkullIcon,
  boss: SkullIcon,
  caster: WandIcon,
  healer: HeartPulseIcon,
  melee: SwordIcon,
  player: UserIcon,
  ranged: BowArrowIcon,
  tank: ShieldIcon,
  turret: CrosshairIcon,
};

const MARKER_FALLBACKS: Readonly<Partial<Record<RaidMarkerToken, LucideIcon>>> = {
  shape_circle: CircleIcon,
  shape_cross: XIcon,
  shape_square: SquareIcon,
  shape_triangle: TriangleIcon,
};

export function RaidModeDiagram({
  playerJob,
  visual,
}: Readonly<{ playerJob?: string; visual: EncounterVisual }>) {
  const aspect = visual.aspect ?? (visual.bounds === "square" ? 1 : 0.8);

  return (
    <figure className="flex min-w-0 flex-col gap-2">
      <div
        aria-hidden="true"
        className={cn("raid-arena", visual.bounds === "square" && "raid-arena-square")}
        style={arenaStyle(aspect)}
      >
        <div className="raid-arena-grid" />
        {(visual.zones ?? []).map((zone) => (
          <ArenaZoneLayer key={zone.id} zone={zone} />
        ))}
        {(visual.arrows ?? []).map((arrow) => (
          <ArenaArrowLayer key={arrow.id} arrow={arrow} />
        ))}
        {(visual.markers ?? []).map((marker) => (
          <ArenaMarkerLayer key={marker.id} marker={marker} />
        ))}
        {(visual.actors ?? []).map((actor) => (
          <ArenaActorLayer key={actor.id} actor={actor} playerJob={playerJob} />
        ))}
        {(visual.callouts ?? []).map((callout) => (
          <ArenaCalloutLayer key={callout.id} callout={callout} />
        ))}
      </div>
      <figcaption className="text-pretty text-xs text-muted-foreground">
        {visual.caption}
      </figcaption>
    </figure>
  );
}

function ArenaZoneLayer({ zone }: Readonly<{ zone: ArenaZone }>) {
  return (
    <div
      className={cn(
        "raid-arena-zone",
        `raid-arena-zone-${zone.kind}`,
        zone.pattern && `raid-arena-pattern-${zone.pattern}`,
      )}
      style={boxStyle(zone)}
    >
      {zone.label ? <span className="raid-arena-zone-label">{zone.label}</span> : null}
    </div>
  );
}

function ArenaActorLayer({
  actor,
  playerJob,
}: Readonly<{ actor: ArenaActor; playerJob?: string }>) {
  const src = actor.token === "player" ? jobActorAsset(playerJob) : ACTOR_ASSETS[actor.token];
  return (
    <span
      className={cn("raid-arena-actor", actor.fake && "raid-arena-actor-fake")}
      style={pointStyle(actor.x, actor.y)}
    >
      <GameImage
        alt=""
        className="size-full object-contain"
        fallback={<ActorFallback playerJob={playerJob} token={actor.token} />}
        height={40}
        src={src}
        width={40}
      />
      {actor.label ? <span className="raid-arena-actor-label">{actor.label}</span> : null}
    </span>
  );
}

function ActorFallback({
  playerJob,
  token,
}: Readonly<{ playerJob?: string; token: RaidActorToken }>) {
  const Icon = ACTOR_FALLBACKS[token];
  return (
    <span className="flex size-full items-center justify-center text-[0.625rem] font-medium">
      {token === "player" && playerJob ? playerJob : <Icon className="size-3/5" />}
    </span>
  );
}

function ArenaMarkerLayer({ marker }: Readonly<{ marker: ArenaMarker }>) {
  return (
    <span className="raid-arena-marker" style={pointStyle(marker.x, marker.y)}>
      <GameImage
        alt=""
        className="size-full object-contain"
        fallback={<MarkerFallback marker={marker.marker} />}
        height={28}
        src={MARKER_ASSETS[marker.marker]}
        width={28}
      />
    </span>
  );
}

/** Waymarks and numbered signs are known by their letter or number. */
function MarkerFallback({ marker }: Readonly<{ marker: RaidMarkerToken }>) {
  const sign = /(\d|_[a-d])$/.exec(marker)?.[0].replace("_", "").toUpperCase();
  const Icon = MARKER_FALLBACKS[marker] ?? CrosshairIcon;
  return (
    <span className="flex size-full items-center justify-center text-sm font-semibold">
      {sign ?? <Icon className="size-4/5" />}
    </span>
  );
}

function ArenaCalloutLayer({ callout }: Readonly<{ callout: ArenaCallout }>) {
  return (
    <span className="raid-arena-callout" style={pointStyle(callout.x, callout.y)}>
      {callout.text}
    </span>
  );
}

function ArenaArrowLayer({ arrow }: Readonly<{ arrow: ArenaArrow }>) {
  return (
    <span
      className={cn(
        "raid-arena-arrow",
        `raid-arena-arrow-${arrow.facing}`,
        arrow.tone && `raid-arena-arrow-${arrow.tone}`,
      )}
      style={pointStyle(arrow.x, arrow.y)}
    />
  );
}

function boxStyle(zone: Pick<ArenaZone, "x" | "y" | "w" | "h" | "rotate">) {
  return {
    left: `${zone.x}%`,
    top: `${zone.y}%`,
    width: `${zone.w}%`,
    height: `${zone.h}%`,
    transform: zone.rotate ? `rotate(${zone.rotate}deg)` : undefined,
  } as const;
}

function pointStyle(x: number, y: number) {
  return {
    left: `${x}%`,
    top: `${y}%`,
  } as const;
}

function arenaStyle(aspect: number) {
  return { aspectRatio: String(aspect) } as const;
}
