import {
  ArrowLeftIcon,
  ChevronRightIcon,
  PanelLeftIcon,
  ShieldQuestionIcon,
  SwordsIcon,
} from "lucide-react";
import { type ReactNode, useCallback, useEffect, useMemo, useState } from "react";

import { buttonVariants, Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { navigate, useSearch } from "@/lib/router";
import { APP_NAME } from "@/lib/app-name";
import { cn } from "@/lib/utils";
import { guideSections } from "./authoring";
import { DutyClearConfetti } from "./confetti";
import { DutyPanel } from "./duty-panel";
import { FightSurface, PrepSurface } from "./fight";
import { useCleared, useDuties, useGuide, useNow } from "./game";
import { GamePicture } from "./game-picture";
import { describePlayer, jobIcon, roleOf } from "./helpers";
import { readProgress } from "./progress";
import "./raid.css";
import { RunTracker } from "./run-tracker";
import { useSeenDuties } from "./spoilers";
import { useRun } from "./tracking";

/** Without a boss it's the page to read before the run. */
const raidHref = (duty: number, boss?: string) =>
  `/?mode=raid&duty=${duty}${boss ? `&boss=${boss}` : ""}`;

const OPENED_RUN_KEY = "agent-xiv:raid-opened-run";

export function RaidModeButton() {
  return (
    <a
      className={cn(buttonVariants({ size: "sm" }), "raid-mode-trigger min-h-11 md:min-h-7")}
      href="/?mode=raid"
    >
      <span
        aria-hidden="true"
        className="raid-mode-trigger-corner raid-mode-trigger-corner-start"
      />
      <img alt="" className="size-5" height={20} src="/icons/threads/raid.png" width={20} />
      <span className="raid-mode-trigger-label">Raid Mode</span>
      <ChevronRightIcon aria-hidden="true" className="max-sm:hidden" data-icon="inline-end" />
      <span aria-hidden="true" className="raid-mode-trigger-corner raid-mode-trigger-corner-end" />
    </a>
  );
}

export function RaidMode({ chatHref }: Readonly<{ chatHref: string }>) {
  const search = useSearch();
  const [panelOpen, setPanelOpen] = useState(false);
  const duties = useDuties();
  const { asked, now } = useNow();
  const { reveal, seen } = useSeenDuties(now?.character, useCleared(now?.character));

  const find = (id: number | undefined) => duties?.find((duty) => duty.cfcId === id);
  const live = find(now?.duty?.contentFinderConditionId);
  const duty = find(Number(search.get("duty"))) ?? live;
  const here = duty && duty === live ? now : undefined;
  const revealed = Boolean(duty && seen.includes(duty.cfcId));
  const visible = revealed || Boolean(here);
  const guide = useGuide(visible ? duty?.cfcId : undefined);
  const bosses = guide ? guideSections(guide, "boss") : [];
  const boss = bosses.find((candidate) => candidate.id === search.get("boss"));
  const dutyId = duty?.cfcId;

  const openBoss = useCallback(
    (id: string) => {
      if (dutyId) navigate(raidHref(dutyId, id), { replace: true });
    },
    [dutyId],
  );
  const run = useRun(here ? guide : undefined, here, openBoss);
  const progress = useMemo(
    () => (guide && here?.duty ? readProgress(guide, here.duty, run) : undefined),
    [guide, here, run],
  );

  // A new run opens its duty once. After that the player decides what to look at.
  const runId = now?.duty?.runId;
  const liveId = live?.cfcId;
  useEffect(() => {
    if (!liveId || !runId || sessionStorage.getItem(OPENED_RUN_KEY) === runId) return;
    sessionStorage.setItem(OPENED_RUN_KEY, runId);
    navigate(raidHref(liveId), { replace: true });
  }, [liveId, runId]);

  // Back from the chat in the middle of a run: where the run is.
  const currentBoss = search.has("duty") ? undefined : bosses[progress?.current ?? -1]?.id;
  useEffect(() => {
    if (currentBoss) openBoss(currentBoss);
  }, [currentBoss, openBoss]);

  useEffect(() => {
    document.title = duty && visible ? `${duty.name} · ${APP_NAME}` : `Raid Mode · ${APP_NAME}`;
  }, [duty, visible]);

  const isHidden = (id: string) =>
    !revealed && !progress?.bosses[bosses.findIndex((candidate) => candidate.id === id)]?.reached;
  const revealDuty = () => {
    if (duty) reveal(duty.cfcId);
  };

  const panel = (
    <DutyPanel
      activeId={dutyId}
      chatHref={chatHref}
      duties={duties ?? []}
      live={live}
      onSelect={(id) => {
        navigate(raidHref(id));
        setPanelOpen(false);
      }}
      seen={seen}
    />
  );

  return (
    <div className="flex h-dvh min-h-0 overflow-hidden bg-background text-foreground">
      <aside
        aria-label="Duties"
        className="hidden w-64 shrink-0 flex-col border-r border-border bg-sidebar text-sidebar-foreground md:flex"
      >
        {panel}
      </aside>
      <Sheet onOpenChange={setPanelOpen} open={panelOpen}>
        <SheetContent className="w-[min(20rem,88vw)] gap-0 overscroll-contain p-0" side="left">
          <SheetHeader className="sr-only">
            <SheetTitle>Duties</SheetTitle>
            <SheetDescription>Choose a duty to read about.</SheetDescription>
          </SheetHeader>
          {panel}
        </SheetContent>
      </Sheet>

      <main className="raid-hud flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <DutyClearConfetti
          cleared={progress?.done === true}
          runKey={here?.duty ? `${here.character}:${here.duty.runId}` : undefined}
        />
        <header className="raid-hud-chrome flex h-12 shrink-0 items-center justify-between gap-3 px-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <Button
              aria-label="Open duties"
              className="-ms-2 size-11 md:hidden"
              onClick={() => setPanelOpen(true)}
              size="icon-sm"
              type="button"
              variant="ghost"
            >
              <PanelLeftIcon aria-hidden="true" />
            </Button>
            <GamePicture
              className="size-8 shrink-0 object-contain"
              fallback={<img alt="" className="size-7 shrink-0" src="/icons/threads/raid.png" />}
              src={jobIcon(now)}
            />
            <div className="min-w-0">
              <h1 className="truncate text-sm font-medium tracking-tight">
                {duty ? (visible ? duty.name : "???") : "Raid Mode"}
              </h1>
              <p className="truncate text-xs text-muted-foreground">
                {asked ? describePlayer(now) : " "}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {here ? <span className="raid-hud-status raid-hud-status-live">Live</span> : null}
            <a
              className={cn(
                buttonVariants({ size: "sm", variant: "ghost" }),
                "min-h-11 md:min-h-7",
              )}
              href={chatHref}
            >
              <ArrowLeftIcon aria-hidden="true" data-icon="inline-start" />
              Chat
            </a>
          </div>
        </header>

        {!duties || !asked ? null : !duty ? (
          <Notice
            action={
              <Button className="md:hidden" onClick={() => setPanelOpen(true)} type="button">
                Choose a duty
              </Button>
            }
            icon={<SwordsIcon aria-hidden="true" />}
            title={now?.duty ? `No guide for ${now.duty.name} yet` : "Pick a duty"}
          >
            {now?.duty
              ? "Every other duty in the list has one."
              : "Or leave this page open. When you enter a duty, its guide opens here and follows your run."}
          </Notice>
        ) : !visible ? (
          <Notice
            action={
              <Button className="min-h-11 md:min-h-8" onClick={revealDuty} type="button">
                Show it
              </Button>
            }
            icon={<ShieldQuestionIcon aria-hidden="true" />}
            title="You haven’t cleared this duty"
          >
            Its guide gives away the name, the bosses and what they do.
          </Notice>
        ) : guide ? (
          <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
            <div className="shrink-0 px-3 pt-2 sm:px-5 lg:w-[18rem] lg:overflow-y-auto lg:border-e lg:border-border lg:px-3 lg:py-3">
              <RunTracker
                bossId={boss?.id}
                duty={duty}
                guide={guide}
                isHidden={isHidden}
                key={duty.cfcId}
                now={here}
                onOpenBoss={openBoss}
                onOpenPrep={() => navigate(raidHref(duty.cfcId), { replace: true })}
                onReveal={revealDuty}
                progress={progress}
              />
            </div>
            <div className="flex min-h-0 min-w-0 flex-1 flex-col">
              {boss ? (
                <FightSurface boss={boss} key={boss.id} role={roleOf(now)} />
              ) : (
                <PrepSurface
                  guide={guide}
                  isHidden={isHidden}
                  key={duty.cfcId}
                  onOpenBoss={openBoss}
                  onReveal={revealDuty}
                  role={roleOf(now)}
                />
              )}
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}

function Notice({
  action,
  children,
  icon,
  title,
}: Readonly<{ action: ReactNode; children: ReactNode; icon: ReactNode; title: string }>) {
  return (
    <section className="mx-auto flex min-h-0 w-full max-w-lg flex-1 px-4 pb-8 sm:px-6">
      <Empty className="gap-5 p-0 text-center">
        <EmptyHeader>
          <EmptyMedia variant="icon">{icon}</EmptyMedia>
          <EmptyTitle className="text-2xl text-balance">{title}</EmptyTitle>
          <EmptyDescription className="max-w-md text-pretty">{children}</EmptyDescription>
        </EmptyHeader>
        {action}
      </Empty>
    </section>
  );
}
