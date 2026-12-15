import { CheckIcon, ChevronRightIcon, Clock3Icon } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { guideSections } from "./authoring";
import { CueSign } from "./cues";
import type { Now } from "./game";
import { GamePicture } from "./game-picture";
import type { Progress } from "./progress";
import { RevealQuestion } from "./reveal-question";
import type { DutyCatalogEntry, EncounterGuide, EncounterPhase } from "./types";

const NONE: readonly string[] = [];

/** The bosses in order, like the duty list in the game. Follows the run while the player is in this duty. */
export function RunTracker({
  bossId,
  duty,
  guide,
  isHidden,
  now,
  onOpenBoss,
  onOpenPrep,
  onReveal,
  progress,
}: Readonly<{
  /** The boss on screen. Without one it's the page to read before the run. */
  bossId?: string;
  duty: DutyCatalogEntry;
  guide: EncounterGuide;
  isHidden: (bossId: string) => boolean;
  /** Only while the player is in this duty. */
  now?: Now;
  onOpenBoss: (bossId: string) => void;
  onOpenPrep: () => void;
  onReveal: () => void;
  progress?: Progress;
}>) {
  const [asking, setAsking] = useState<string>();
  const bosses = guideSections(guide, "boss");
  const shown = bosses.findIndex((boss) => boss.id === bossId);
  return (
    <section aria-label="Run" className="raid-tracker">
      <div className="raid-tracker-head">
        <GamePicture
          className="mb-3 aspect-[47/15] w-full max-w-[28rem] rounded-md border border-border object-cover opacity-90 saturate-[.9] max-lg:hidden"
          src={`/game/duty/${duty.cfcId}.png`}
        />
        <div className="raid-tracker-title-row">
          <h2 className="min-w-0 truncate text-sm font-semibold tracking-tight" translate="no">
            {duty.name}
          </h2>
          {now?.duty ? <TimeLeft at={now.at} seconds={now.duty.timeRemainingSeconds} /> : null}
        </div>
        <p className={cn("raid-tracker-follow mt-2", now && "raid-tracker-follow-on")}>
          {progress?.done ? "Cleared" : now ? "Following your run" : "Not in this duty"}
        </p>
      </div>

      <ol className="raid-tracker-steps">
        <li>
          <Step
            active={!bossId}
            label="Before you start"
            onSelect={onOpenPrep}
            state={bossId ? "prior" : "active"}
          />
        </li>
        {bosses.map((boss, index) => {
          const hidden = isHidden(boss.id);
          const at = progress?.bosses[index];
          const phases = boss.watch?.phases ?? [];
          return (
            <li key={boss.id}>
              <Step
                active={index === shown}
                done={at?.done}
                hidden={hidden}
                isBoss
                label={hidden ? "???" : boss.name}
                onSelect={() => (hidden ? setAsking(boss.id) : onOpenBoss(boss.id))}
                progress={
                  at?.objective?.required && at.objective.required > 1
                    ? `${at.objective.current ?? 0}/${at.objective.required}`
                    : undefined
                }
                state={
                  at
                    ? stepState(index, at.done ? Infinity : progress.current)
                    : stepState(index, shown)
                }
              />
              {phases.length > 1 ? (
                <Phases hidden={hidden} phases={phases} seen={progress?.phaseIds ?? NONE} />
              ) : null}
            </li>
          );
        })}
      </ol>

      {asking ? (
        <RevealQuestion
          onKeep={() => setAsking(undefined)}
          onReveal={() => {
            onReveal();
            onOpenBoss(asking);
            setAsking(undefined);
          }}
        />
      ) : null}
    </section>
  );
}

type StepState = "active" | "prior" | "upcoming";
const stepState = (index: number, current: number): StepState =>
  index === current ? "active" : index < current ? "prior" : "upcoming";

function Phases({
  hidden,
  phases,
  seen,
}: Readonly<{ hidden: boolean; phases: readonly EncounterPhase[]; seen: readonly string[] }>) {
  return (
    <ol aria-label="Phases" className="raid-tracker-phases">
      {phases.map((phase, index) => (
        <li
          className={cn(
            seen.includes(phase.id) && "is-seen",
            seen.at(-1) === phase.id && "is-current",
          )}
          key={phase.id}
        >
          <span className="font-mono tabular-nums">{index + 1}</span>
          <span>{hidden ? "???" : phase.name}</span>
        </li>
      ))}
    </ol>
  );
}

function Step({
  active,
  done = false,
  hidden = false,
  isBoss = false,
  label,
  onSelect,
  progress,
  state,
}: Readonly<{
  active: boolean;
  done?: boolean;
  hidden?: boolean;
  isBoss?: boolean;
  label: string;
  onSelect: () => void;
  progress?: string;
  state: StepState;
}>) {
  return (
    <button
      aria-current={active ? "step" : undefined}
      className={cn(
        "raid-tracker-step",
        `raid-tracker-step-${state}`,
        active && "is-active",
        hidden && "raid-tracker-step-spoiler",
      )}
      onClick={onSelect}
      type="button"
    >
      <span className="raid-tracker-step-body">
        {isBoss && !hidden ? (
          <CueSign className="size-4" />
        ) : (
          <span className="flex size-4 shrink-0 items-center justify-center">
            <span className={cn("raid-tracker-prep-mark", hidden && "raid-tracker-spoiler-dot")} />
          </span>
        )}
        <span className="truncate">{label}</span>
      </span>
      {progress ? (
        <span className="raid-tracker-progress font-mono tabular-nums">{progress}</span>
      ) : null}
      {done ? (
        <CheckIcon aria-label="Done" className="raid-tracker-check" strokeWidth={3} />
      ) : (
        <ChevronRightIcon aria-hidden="true" className="raid-tracker-chevron" strokeWidth={3} />
      )}
    </button>
  );
}

/** The time left in the duty. The game is asked about once a second, and this counts in between. */
function TimeLeft({ at, seconds }: Readonly<{ at: number; seconds: number | null }>) {
  const [time, setTime] = useState(Date.now);
  useEffect(() => {
    const interval = window.setInterval(() => setTime(Date.now()), 250);
    return () => window.clearInterval(interval);
  }, []);
  if (seconds === null) return null;
  const left = Math.max(0, Math.floor(seconds - Math.max(0, time - at) / 1000));
  return (
    <span className="raid-tracker-time">
      <Clock3Icon aria-label="Time left" className="size-4" />
      {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
    </span>
  );
}
