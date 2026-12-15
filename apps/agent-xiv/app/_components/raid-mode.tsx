"use client";

import { ArrowLeftIcon, PanelLeftIcon, ShieldQuestionIcon, SparklesIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

import type { RaidModeStatusResponse } from "@/app/api/raid-mode/status/route";
import { GameImage } from "@/components/game-image";
import { buttonVariants, Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { guideSections } from "@/lib/raid-mode/authoring";
import { jobActorAsset } from "@/lib/raid-mode/assets";
import type { DutyCatalogEntry, EncounterGuide, PlayerRole } from "@/lib/raid-mode/types";
import { cn } from "@/lib/utils";
import { FightSurface, PrepSurface } from "./raid-mode/fight-surface";
import { DutyClearConfetti } from "./raid-mode/duty-clear-confetti";
import { DutyBanner } from "./raid-mode/duty-banner";
import {
  connectionLabel,
  playerMeta,
  RAID_BACK_TRANSITION,
  roleForJob,
  supportedJob,
  type RaidModeView,
} from "./raid-mode/helpers";
import { RaidTrackingHud } from "./raid-mode/tracking-hud";
import type { RaidEncounterTrackingState } from "./use-raid-encounter-tracking";

export function RaidMode({
  activeEncounterId,
  chatHref,
  duty,
  guide,
  guideRevealed,
  liveDuty,
  onEncounterChange,
  onOpenDuties,
  onRevealDuty,
  onViewChange,
  status,
  tracking,
  view,
  visible,
}: Readonly<{
  activeEncounterId?: string;
  chatHref: string;
  duty: DutyCatalogEntry;
  guide?: EncounterGuide;
  guideRevealed: boolean;
  liveDuty?: DutyCatalogEntry;
  onEncounterChange: (encounterId: string) => void;
  onOpenDuties: () => void;
  onRevealDuty: () => void;
  onViewChange: (view: RaidModeView) => void;
  status?: RaidModeStatusResponse;
  tracking?: RaidEncounterTrackingState;
  view: RaidModeView;
  visible: boolean;
}>) {
  const playerRole = roleForJob(status?.job);
  const playerJob = supportedJob(status?.job);
  const selectedIsLive = liveDuty?.id === duty.id;
  const connection = connectionLabel({ selectedIsLive, status });
  const liveObjectives = selectedIsLive ? status?.liveDuty?.objectives : undefined;
  const mappedObjectives = guide
    ? guideSections(guide, "boss").flatMap((boss) => {
        const objectiveIndex = boss.watch?.objectiveIndex;
        const objective =
          typeof objectiveIndex === "number" ? liveObjectives?.[objectiveIndex] : undefined;
        return objective ? [objective] : [];
      })
    : [];
  const objectivesCleared =
    mappedObjectives.length > 0 && mappedObjectives.every((objective) => objective.completed);
  const dutyCleared = selectedIsLive && (status?.liveDuty?.completed === true || objectivesCleared);
  const clearRunKey = status?.liveDuty?.runId
    ? `${status.characterKey ?? "character"}:${status.liveDuty.runId}`
    : undefined;
  const contentKey = [
    duty.id,
    visible ? "visible" : "hidden",
    guide ? view : "unavailable",
    view === "fight" ? activeEncounterId : undefined,
  ]
    .filter(Boolean)
    .join(":");

  return (
    <main className="raid-hud flex h-full min-h-0 flex-col overflow-hidden" id="main-content">
      <DutyClearConfetti cleared={dutyCleared} runKey={clearRunKey} />
      <ViewTransition default="none" name="app-main-header" share="raid-header-morph">
        <header className="raid-hud-chrome flex h-12 shrink-0 items-center justify-between gap-3 px-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <Button
              aria-label="Open duties"
              className="-ms-2 size-11 md:hidden"
              onClick={onOpenDuties}
              size="icon-sm"
              type="button"
              variant="ghost"
            >
              <PanelLeftIcon aria-hidden="true" />
            </Button>
            <GameImage
              alt=""
              className="size-8 shrink-0 object-contain"
              fallback={
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center text-xs font-medium"
                >
                  {playerJob}
                </span>
              }
              height={32}
              priority
              src={playerJob ? jobActorAsset(playerJob) : "/icons/threads/raid.png"}
              width={32}
            />
            <div className="min-w-0">
              <h1 className="truncate text-sm font-medium tracking-tight">
                {visible ? duty.name : "???"}
              </h1>
              <p className="truncate text-xs text-muted-foreground">
                {visible ? playerMeta(status, playerRole) : "Undiscovered duty"}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span
              className={cn(
                "raid-hud-status",
                selectedIsLive && "raid-hud-status-live",
                connection === "Offline" && "raid-hud-status-offline",
              )}
            >
              {connection}
            </span>
            <Link
              className={cn(
                buttonVariants({ size: "sm", variant: "ghost" }),
                "min-h-11 md:min-h-7",
              )}
              href={chatHref}
              transitionTypes={RAID_BACK_TRANSITION}
            >
              <ArrowLeftIcon aria-hidden="true" data-icon="inline-start" />
              Exit
            </Link>
          </div>
        </header>
      </ViewTransition>

      <ViewTransition
        default="none"
        enter="raid-content-swap"
        key={contentKey}
        name="raid-content"
        share="raid-content-swap"
      >
        {!visible ? (
          <UndiscoveredDuty onReveal={onRevealDuty} />
        ) : guide ? (
          <GuideHud
            activeEncounterId={activeEncounterId}
            duty={duty}
            guide={guide}
            guideRevealed={guideRevealed}
            onEncounterChange={onEncounterChange}
            onRevealGuide={onRevealDuty}
            onViewChange={onViewChange}
            playerJob={playerJob}
            playerRole={playerRole}
            tracking={tracking}
            timerObservedAt={selectedIsLive ? status?.liveDuty?.observedAt : null}
            timeRemainingSeconds={selectedIsLive ? status?.liveDuty?.timeRemainingSeconds : null}
            objectives={selectedIsLive ? status?.liveDuty?.objectives : undefined}
            view={view}
            watching={selectedIsLive}
          />
        ) : (
          <UnavailableGuide duty={duty} />
        )}
      </ViewTransition>
    </main>
  );
}

function GuideHud({
  activeEncounterId,
  duty,
  guide,
  guideRevealed,
  onEncounterChange,
  onRevealGuide,
  onViewChange,
  objectives,
  playerJob,
  playerRole,
  tracking,
  timerObservedAt,
  timeRemainingSeconds,
  view,
  watching,
}: Readonly<{
  activeEncounterId?: string;
  duty: DutyCatalogEntry;
  guide: EncounterGuide;
  guideRevealed: boolean;
  onEncounterChange: (encounterId: string) => void;
  onRevealGuide: () => void;
  onViewChange: (view: RaidModeView) => void;
  objectives?: NonNullable<RaidModeStatusResponse["liveDuty"]>["objectives"];
  playerJob?: string;
  playerRole?: PlayerRole;
  tracking?: RaidEncounterTrackingState;
  timerObservedAt?: string | null;
  timeRemainingSeconds?: number | null;
  view: RaidModeView;
  watching: boolean;
}>) {
  const bosses = guideSections(guide, "boss");
  const activeEncounter =
    bosses.find((encounter) => encounter.id === activeEncounterId) ?? bosses[0];

  return (
    <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
      <div className="shrink-0 px-3 pt-2 sm:px-5 lg:w-[18rem] lg:overflow-y-auto lg:border-e lg:border-border lg:px-3 lg:py-3">
        <RaidTrackingHud
          activeEncounterId={activeEncounter?.id}
          bosses={bosses}
          duty={duty}
          encountersVisible={guideRevealed}
          onEncounterChange={onEncounterChange}
          onRevealGuide={onRevealGuide}
          onViewChange={onViewChange}
          objectives={objectives}
          tracking={tracking}
          trackingMode={guide.tracking?.mode ?? "sequence"}
          timerObservedAt={timerObservedAt}
          timeRemainingSeconds={timeRemainingSeconds}
          view={view}
          watching={watching}
        />
      </div>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        {view === "prep" ? (
          <PrepSurface
            guide={guide}
            encountersVisible={guideRevealed}
            onRevealGuide={onRevealGuide}
            onSelectBoss={onEncounterChange}
            playerRole={playerRole}
            tracking={tracking}
          />
        ) : activeEncounter ? (
          <FightSurface encounter={activeEncounter} playerJob={playerJob} playerRole={playerRole} />
        ) : null}
      </div>
    </div>
  );
}

function UndiscoveredDuty({ onReveal }: Readonly<{ onReveal: () => void }>) {
  return (
    <section className="raid-undiscovered mx-auto flex min-h-0 w-full max-w-lg flex-1 px-4 pb-8 sm:px-6">
      <Empty className="gap-5 p-0 text-center">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <ShieldQuestionIcon aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle className="text-balance text-2xl">This duty is undiscovered</EmptyTitle>
          <EmptyDescription className="max-w-md text-pretty">
            Viewing it may reveal names, bosses, and mechanics you have not encountered in game. Are
            you sure you want to view it?
          </EmptyDescription>
        </EmptyHeader>
        <Button className="min-h-11 md:min-h-8" onClick={onReveal} type="button">
          <SparklesIcon aria-hidden="true" data-icon="inline-start" />
          Reveal duty
        </Button>
      </Empty>
    </section>
  );
}

function UnavailableGuide({ duty }: Readonly<{ duty: DutyCatalogEntry }>) {
  return (
    <section className="mx-auto flex min-h-0 w-full max-w-lg flex-1 px-4 pb-8 sm:px-6">
      <Empty className="gap-5 p-0 text-center">
        <DutyBanner className="max-w-md" duty={duty} />
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Image alt="" height={32} src="/icons/threads/raid.png" width={32} />
          </EmptyMedia>
          <EmptyTitle className="text-balance text-2xl">No guide for {duty.name}</EmptyTitle>
          <EmptyDescription className="max-w-md text-pretty">
            This duty is available for manual selection, but it does not have a reviewed guide yet.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </section>
  );
}
