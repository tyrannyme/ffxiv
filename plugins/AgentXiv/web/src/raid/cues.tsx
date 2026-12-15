import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { MechanicCue } from "./types";

/**
 * Our own signs for what a mechanic does, seen from above: the boss is red, players are blue and the danger is
 * orange, as on the ground in the game. They are drawn here, so no picture has to ship or load.
 */
const DANGER = "var(--raid-cue-danger)";
const BOSS = "var(--raid-cue-boss)";
const PLAYER = "var(--raid-cue-player)";
const INK = "var(--raid-cue-ink)";

const area = { fill: DANGER, fillOpacity: 0.32, stroke: DANGER, strokeWidth: 3 } as const;
const line = {
  fill: "none",
  stroke: INK,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: 4.5,
} as const;

const Player = ({ x, y, r = 6 }: Readonly<{ x: number; y: number; r?: number }>) => (
  <circle cx={x} cy={y} fill={PLAYER} r={r} stroke={INK} strokeWidth="2.5" />
);

const Boss = ({ x = 32, y = 32, r = 8 }: Readonly<{ x?: number; y?: number; r?: number }>) => (
  <g>
    <circle cx={x} cy={y} fill={BOSS} r={r} stroke={INK} strokeWidth="2.5" />
    <circle cx={x} cy={y} fill={INK} r={r / 3.2} />
  </g>
);

/** An arrow from the middle of the picture or to it, turned around it. */
const Arrow = ({ angle, from, to }: Readonly<{ angle: number; from: number; to: number }>) => {
  const back = to > from ? -6 : 6;
  return (
    <path
      d={`M32 ${32 - from}V${32 - to}M${32 - 6} ${32 - to - back}L32 ${32 - to}L${32 + 6} ${32 - to - back}`}
      transform={`rotate(${angle} 32 32)`}
      {...line}
    />
  );
};

const CUES: Readonly<Record<MechanicCue, ReactNode>> = {
  adds: (
    <>
      <Boss r={8} x={12} y={18} />
      <Boss r={8} x={52} y={18} />
      <Boss r={8} x={32} y={53} />
      <path d="M32 19v16M24 27h16" {...line} />
    </>
  ),
  cleave: (
    <>
      <path d="M32 14L8 50Q32 66 56 50Z" strokeLinejoin="round" {...area} />
      <Boss y={14} />
    </>
  ),
  donut: (
    <>
      <path
        d="M32 4a28 28 0 1 0 0 56a28 28 0 1 0 0-56zM32 18a14 14 0 1 1 0 28a14 14 0 1 1 0-28z"
        fillRule="evenodd"
        {...area}
      />
      <Player x={32} y={32} />
    </>
  ),
  knockback: (
    <>
      <circle cx="32" cy="32" r="11" {...area} />
      {[0, 90, 180, 270].map((angle) => (
        <Arrow angle={angle} from={16} key={angle} to={28} />
      ))}
    </>
  ),
  lane: (
    <>
      <path d="M20 14H44V61H20Z" strokeLinejoin="round" {...area} />
      <path d="M32 30V50M25 43L32 50L39 43" {...line} />
      <Boss y={12} />
    </>
  ),
  "line-stack": (
    <>
      <path d="M22 14H42V61H22Z" strokeLinejoin="round" {...area} />
      <Boss y={12} />
      <Player r={5} x={32} y={32} />
      <Player r={5} x={32} y={48} />
      <path d="M4 40H15M10 34L16 40L10 46M60 40H49M54 34L48 40L54 46" {...line} />
    </>
  ),
  poison: (
    <>
      <path
        d="M32 5C32 5 12 28 12 41a20 20 0 0 0 40 0C52 28 32 5 32 5Z"
        fill="var(--raid-cue-poison)"
        fillOpacity="0.4"
        stroke="var(--raid-cue-poison)"
        strokeLinejoin="round"
        strokeWidth="3.5"
      />
      <path d="M22 42a10 10 0 0 0 8 10" {...line} />
      <circle cx="37" cy="36" fill={INK} r="3" />
      <circle cx="42" cy="46" fill={INK} r="2" />
    </>
  ),
  proximity: (
    <>
      <circle cx="18" cy="46" r="10" {...area} fillOpacity="0.85" />
      <path d="M8 27a21 21 0 0 1 29 29" {...area} fill="none" opacity="0.75" />
      <path d="M8 13a35 35 0 0 1 43 43" {...area} fill="none" opacity="0.4" />
      <path d="M36 28L52 12M41 11H53V23" {...line} />
    </>
  ),
  push: (
    <>
      <path d="M6 8V56" stroke={DANGER} strokeLinecap="round" strokeWidth="5" />
      <path d="M18 18L32 32L18 46M36 18L50 32L36 46" {...line} strokeWidth="6" />
    </>
  ),
  raidwide: (
    <>
      <circle cx="32" cy="32" r="28" {...area} />
      <circle cx="32" cy="32" r="17" {...area} fill="none" opacity="0.7" />
      <Boss />
    </>
  ),
  sequence: (
    <>
      <path d="M14 48L30 20L50 44" {...line} opacity="0.55" strokeDasharray="1 8" />
      {(
        [
          [13, 49, 1],
          [31, 16, 2],
          [51, 46, 3],
        ] as const
      ).map(([x, y, number]) => (
        <g key={number}>
          <circle cx={x} cy={y} r="11" {...area} fillOpacity="0.95" />
          <text
            fill="var(--raid-cue-on-danger)"
            fontSize="15"
            fontWeight="700"
            textAnchor="middle"
            x={x}
            y={y + 5.5}
          >
            {number}
          </text>
        </g>
      ))}
    </>
  ),
  spread: (
    <>
      {[
        [12, 12],
        [52, 12],
        [12, 52],
        [52, 52],
      ].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r="11" {...area} />
          <Player r={4.5} x={x} y={y} />
        </g>
      ))}
      {[45, 135, 225, 315].map((angle) => (
        <path
          d="M32 28V21M28.5 24L32 20.5L35.5 24"
          key={angle}
          transform={`rotate(${angle} 32 32)`}
          {...line}
          strokeWidth="3.5"
        />
      ))}
    </>
  ),
  stack: (
    <>
      <circle cx="32" cy="32" r="15" {...area} />
      <Player r={4.5} x={27} y={29} />
      <Player r={4.5} x={37} y={29} />
      <Player r={4.5} x={32} y={38} />
      {[45, 135, 225, 315].map((angle) => (
        <Arrow angle={angle} from={34} key={angle} to={21} />
      ))}
    </>
  ),
  tankbuster: (
    <>
      <path
        d="M32 18L52 24V38C52 50 43 57 32 61C21 57 12 50 12 38V24Z"
        fill={PLAYER}
        fillOpacity="0.45"
        stroke={PLAYER}
        strokeLinejoin="round"
        strokeWidth="3.5"
      />
      <path d="M32 5V42M22 32L32 43L42 32" {...line} stroke={DANGER} strokeWidth="7" />
    </>
  ),
};

export function CueSign({ className, cue }: Readonly<{ className?: string; cue?: MechanicCue }>) {
  return (
    <svg aria-hidden="true" className={cn("raid-cue shrink-0", className)} viewBox="0 0 64 64">
      {cue ? CUES[cue] : <Boss r={20} />}
    </svg>
  );
}

/** The sign of a card, with a second one in its corner. */
export function CardCues({
  cues,
  large = false,
}: Readonly<{ cues?: readonly MechanicCue[]; large?: boolean }>) {
  return (
    <span className={cn("relative block shrink-0", large ? "size-16 sm:size-[4.5rem]" : "size-9")}>
      <CueSign className="size-full" cue={cues?.[0]} />
      {cues?.[1] ? (
        <span
          className={cn(
            "raid-cue-badge absolute -right-1.5 -bottom-1.5 flex items-center justify-center p-0.5",
            large ? "size-7" : "size-5",
          )}
        >
          <CueSign className="size-full" cue={cues[1]} />
        </span>
      ) : null}
    </span>
  );
}
