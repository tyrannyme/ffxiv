"use client";

import { CheckIcon, ChevronRightIcon, Clock3Icon, SkullIcon } from "lucide-react";
import { useEffect, useState } from "react";

import type { DutyObjective } from "@/app/api/raid-mode/status/route";
import { GameImage } from "@/components/game-image";
import { Button } from "@/components/ui/button";
import type { DutyCatalogEntry, GuideSection, GuideTracking } from "@/lib/raid-mode/types";
import { cn } from "@/lib/utils";
import type { RaidEncounterTrackingState } from "../use-raid-encounter-tracking";
import { DutyBanner } from "./duty-banner";
import { shortEncounterName, type RaidModeView } from "./helpers";

/**
 * Compact vertical run tracker — density inspired by in-game Duty Information.
 */
export function RaidTrackingHud({
  activeEncounterId,
  bosses,
  duty,
  encountersVisible,
  onEncounterChange,
  onRevealGuide,
  onViewChange,
  objectives,
  tracking,
  trackingMode,
  timerObservedAt,
  timeRemainingSeconds,
  view,
  watching,
}: Readonly<{
  activeEncounterId?: string;
  bosses: readonly GuideSection[];
  duty: DutyCatalogEntry;
  encountersVisible: boolean;
  onEncounterChange: (encounterId: string) => void;
  onRevealGuide: () => void;
  onViewChange: (view: RaidModeView) => void;
  objectives?: readonly DutyObjective[];
  tracking?: RaidEncounterTrackingState;
  trackingMode: GuideTracking["mode"];
  timerObservedAt?: string | null;
  timeRemainingSeconds?: number | null;
  view: RaidModeView;
  watching: boolean;
}>) {
  const [revealCandidate, setRevealCandidate] = useState<GuideSection | null>(null);
  const live = Boolean(tracking?.active);
  const autoFollow = tracking ? tracking.autoFollow : watching;
  const seen = new Set(tracking?.seenEncounterIds ?? []);
  const activeId = view === "prep" ? "prep" : (activeEncounterId ?? bosses[0]?.id ?? "prep");
  const orderedIds = ["prep", ...bosses.map((boss) => boss.id)];
  const activeIndex = Math.max(0, orderedIds.indexOf(activeId));

  const trackedEncounter = bosses.find((boss) => boss.id === tracking?.currentEncounterId);
  const trackedEncounterIndex = bosses.findIndex(
    (boss) => boss.id === tracking?.currentEncounterId,
  );
  const objectiveEncounterIndex = bosses.findIndex((boss) => {
    const objectiveIndex = boss.watch?.objectiveIndex;
    return (
      typeof objectiveIndex === "number" &&
      objectives?.[objectiveIndex] !== undefined &&
      !objectives[objectiveIndex].completed
    );
  });
  const objectiveEncounter =
    objectiveEncounterIndex >= 0 ? bosses[objectiveEncounterIndex] : undefined;
  const mappedObjectives = bosses.flatMap((boss) => {
    const objectiveIndex = boss.watch?.objectiveIndex;
    const objective = typeof objectiveIndex === "number" ? objectives?.[objectiveIndex] : undefined;
    return objective ? [objective] : [];
  });
  const objectivesComplete =
    mappedObjectives.length > 0 && mappedObjectives.every((objective) => objective.completed);
  const effectiveEncounterIndex =
    objectiveEncounterIndex >= 0 ? objectiveEncounterIndex : trackedEncounterIndex;
  const trackedPhase = trackedEncounter?.watch?.phases?.find(
    (phase) => phase.id === tracking?.currentPhaseId,
  );
  const currentLabel = live
    ? tracking?.stage === "complete" || objectivesComplete
      ? "Complete"
      : (trackedPhase?.name ??
        (objectiveEncounter
          ? shortEncounterName(objectiveEncounter.name)
          : trackedEncounter
            ? shortEncounterName(trackedEncounter.name)
            : "Prep"))
    : view === "prep"
      ? "Prep"
      : shortEncounterName(bosses.find((boss) => boss.id === activeId)?.name ?? "Encounter");
  const countdownSeconds = useDutyCountdown(timeRemainingSeconds, timerObservedAt);
  const formattedTime = formatDutyTime(countdownSeconds);

  const watchLabel = live
    ? tracking?.stage === "complete"
      ? "Run complete"
      : "Watching"
    : watching
      ? "Watching"
      : "Browsing";

  return (
    <section aria-label="Run tracker" className="raid-tracker">
      <div className="raid-tracker-head">
        <DutyBanner className="mb-3 max-w-[28rem] lg:max-w-none" duty={duty} />
        <p className="raid-tracker-kicker">Duty Information</p>
        <div className="raid-tracker-title-row">
          <h2 className="min-w-0 truncate text-sm font-semibold tracking-tight" translate="no">
            {duty.name}
          </h2>
          <span
            aria-hidden={!formattedTime}
            aria-label={
              formattedTime
                ? `${Math.max(0, Math.floor(countdownSeconds ?? 0))} seconds remaining`
                : undefined
            }
            className={cn("raid-tracker-time", !formattedTime && "invisible")}
          >
            <Clock3Icon aria-hidden="true" className="size-4" />
            {formattedTime ?? "00:00"}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground">
          {watchLabel} · <span className="text-foreground">{currentLabel}</span>
        </p>
        <p
          className={cn(
            "raid-tracker-follow mt-2",
            autoFollow ? "raid-tracker-follow-on" : "raid-tracker-follow-off",
          )}
        >
          {autoFollow ? "Auto-follow on" : "Manual select"}
        </p>
      </div>

      <ol className="raid-tracker-steps">
        <li>
          <TrackerStep
            active={activeId === "prep"}
            label="Prep"
            onSelect={() => onViewChange("prep")}
            state={
              live
                ? effectiveEncounterIndex < 0 && tracking?.stage === "prep"
                  ? "active"
                  : "prior"
                : stepState(0, activeIndex)
            }
          />
        </li>
        {bosses.map((boss, index) => {
          const stepIndex = index + 1;
          const isActiveStep = activeId === boss.id;
          const objectiveIndex = boss.watch?.objectiveIndex;
          const objective =
            typeof objectiveIndex === "number" ? objectives?.[objectiveIndex] : undefined;
          const completed =
            objective?.completed ??
            (tracking?.stage === "complete" ||
              (trackedEncounterIndex >= 0 && index < trackedEncounterIndex));
          const progressState = live
            ? completed
              ? "prior"
              : index === effectiveEncounterIndex
                ? "active"
                : "upcoming"
            : stepState(stepIndex, activeIndex);
          const spoilerHidden =
            !encountersVisible &&
            !isActiveStep &&
            !seen.has(boss.id) &&
            boss.id !== tracking?.currentEncounterId;
          return (
            <li key={boss.id}>
              <TrackerStep
                active={isActiveStep}
                completed={completed}
                icon={spoilerHidden ? undefined : "/icons/raid/actors/enemy1.png"}
                label={spoilerHidden ? "???" : `Defeat ${shortEncounterName(boss.name)}`}
                onSelect={() => {
                  if (spoilerHidden) setRevealCandidate(boss);
                  else onEncounterChange(boss.id);
                }}
                spoiler={spoilerHidden}
                progress={
                  live
                    ? `${objective?.current ?? (completed ? 1 : 0)}/${objective?.required ?? 1}`
                    : undefined
                }
                state={progressState}
              />
              {trackingMode === "phased-single-boss" && boss.watch?.phases?.length ? (
                <PhaseSteps
                  currentPhaseId={tracking?.currentPhaseId}
                  encountersVisible={encountersVisible}
                  phases={boss.watch.phases}
                  seenPhaseIds={tracking?.seenPhaseIds ?? []}
                />
              ) : null}
            </li>
          );
        })}
      </ol>

      {revealCandidate ? (
        <section aria-label="Reveal encounter guide" className="raid-tracker-reveal">
          <p className="text-xs text-pretty leading-relaxed">
            You have not completed this duty on this character. Reveal its encounters and guide?
          </p>
          <div className="mt-2 flex flex-col gap-1.5">
            <Button
              onClick={() => {
                onRevealGuide();
                onEncounterChange(revealCandidate.id);
                setRevealCandidate(null);
              }}
              size="sm"
              type="button"
            >
              Reveal guide
            </Button>
            <Button
              onClick={() => setRevealCandidate(null)}
              size="sm"
              type="button"
              variant="ghost"
            >
              Keep hidden
            </Button>
          </div>
        </section>
      ) : null}
    </section>
  );
}

function PhaseSteps({
  currentPhaseId,
  encountersVisible,
  phases,
  seenPhaseIds,
}: Readonly<{
  currentPhaseId?: string | null;
  encountersVisible: boolean;
  phases: NonNullable<GuideSection["watch"]>["phases"];
  seenPhaseIds: readonly string[];
}>) {
  if (!phases?.length) return null;
  return (
    <ol aria-label="Encounter phases" className="raid-tracker-phases">
      {phases.map((phase, index) => {
        const current = phase.id === currentPhaseId;
        const seen = seenPhaseIds.includes(phase.id);
        const hidden = !encountersVisible && !current && !seen;
        return (
          <li className={cn(current && "is-current", seen && "is-seen")} key={phase.id}>
            <span className="font-mono text-[9px] tabular-nums">
              P{String(index + 1).padStart(2, "0")}
            </span>
            <span>{hidden ? "???" : phase.name}</span>
          </li>
        );
      })}
    </ol>
  );
}

function TrackerStep({
  active,
  completed = false,
  icon,
  label,
  onSelect,
  progress,
  spoiler = false,
  state,
}: Readonly<{
  active: boolean;
  completed?: boolean;
  icon?: string;
  label: string;
  onSelect: () => void;
  progress?: string;
  spoiler?: boolean;
  state: "active" | "prior" | "upcoming";
}>) {
  return (
    <button
      aria-current={active ? "step" : undefined}
      className={cn(
        "raid-tracker-step",
        `raid-tracker-step-${state}`,
        active && "is-active",
        spoiler && "raid-tracker-step-spoiler",
      )}
      onClick={onSelect}
      type="button"
    >
      <span className="raid-tracker-step-body">
        {icon ? (
          <GameImage
            alt=""
            className="size-4 object-contain opacity-90"
            fallback={<SkullIcon aria-hidden="true" className="size-4 shrink-0 p-px" />}
            height={16}
            src={icon}
            width={16}
          />
        ) : spoiler ? (
          <span className="raid-tracker-prep-mark raid-tracker-spoiler-dot" />
        ) : (
          <span className="raid-tracker-prep-mark" />
        )}
        <span className="truncate">{label}</span>
      </span>
      {progress ? (
        <span className="raid-tracker-progress font-mono tabular-nums">{progress}</span>
      ) : null}
      {completed ? (
        <CheckIcon aria-hidden="true" className="raid-tracker-check" strokeWidth={3} />
      ) : (
        <ChevronRightIcon aria-hidden="true" className="raid-tracker-chevron" strokeWidth={3} />
      )}
    </button>
  );
}

function stepState(index: number, activeIndex: number): "active" | "prior" | "upcoming" {
  if (index === activeIndex) return "active";
  if (index < activeIndex) return "prior";
  return "upcoming";
}

function useDutyCountdown(value: number | null | undefined, observedAt: string | null | undefined) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (typeof value !== "number" || !Number.isFinite(value)) return undefined;

    const interval = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(interval);
  }, [observedAt, value]);

  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  const observedAtMs = observedAt ? Date.parse(observedAt) : Number.NaN;
  const elapsedSeconds = Number.isFinite(observedAtMs) ? Math.max(0, now - observedAtMs) / 1000 : 0;
  return Math.max(0, value - elapsedSeconds);
}

function formatDutyTime(value: number | null | undefined) {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  const totalSeconds = Math.max(0, Math.floor(value));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}
