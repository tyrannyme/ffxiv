import { type ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { startChat } from "@/app/new-chat";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { APP_NAME } from "@/lib/app-name";
import { navigate, useSearch } from "@/lib/router";
import { guideSections } from "./authoring";
import { DutyClearConfetti } from "./confetti";
import { DutyPanel } from "./duty-panel";
import { Frame } from "./frame";
import { deleteGuide, useCleared, useDuties, useGuide, useNow } from "./game";
import { GamePicture } from "./game-picture";
import { roleOf } from "./helpers";
import { readProgress } from "./progress";
import "./raid.css";
import { Sign } from "./sign";
import { useSeenDuties } from "./spoilers";
import { useRun } from "./tracking";
import { useFight } from "./use-fight";

/** Without a boss it's the page to read before the run. */
const raidHref = (duty: number, boss?: string) =>
  `/?mode=raid&duty=${duty}${boss ? `&boss=${boss}` : ""}`;

export const RAID_ICON = "/game/icon/61802.png";
const OPENED_RUN_KEY = "agent-xiv:raid-opened-run";

const showError = (error: unknown) =>
  void toast.error(error instanceof Error ? error.message : "That didn’t work. Try again.");

export function RaidMode({ chatHref }: Readonly<{ chatHref: string }>) {
  const search = useSearch();
  const [panelOpen, setPanelOpen] = useState(false);
  const { duties, failed, reload } = useDuties();
  const { asked, now } = useNow();
  const { isKnown, reveal, seen } = useSeenDuties(now?.character, useCleared(now?.character));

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
  const forget = () => {
    if (!duty) return;
    deleteGuide(duty.cfcId)
      .then(() => {
        reload();
        navigate("/?mode=raid", { replace: true });
        return undefined;
      })
      .catch(showError);
  };

  const panel = (
    <DutyPanel
      activeId={dutyId}
      chatHref={chatHref}
      duties={duties ?? []}
      isKnown={isKnown}
      live={live}
      onSelect={(id) => {
        navigate(raidHref(id));
        setPanelOpen(false);
      }}
      seen={seen}
    />
  );
  const around = { chatHref, onDuties: () => setPanelOpen(true) };

  return (
    <>
      <Sheet onOpenChange={setPanelOpen} open={panelOpen}>
        <SheetContent className="w-[min(20rem,88vw)] gap-0 overscroll-contain p-0" side="left">
          <SheetHeader className="sr-only">
            <SheetTitle>Duties</SheetTitle>
            <SheetDescription>Choose a duty to read about.</SheetDescription>
          </SheetHeader>
          {panel}
        </SheetContent>
      </Sheet>
      <DutyClearConfetti
        cleared={progress?.done === true}
        runKey={here?.duty ? `${here.character}:${here.duty.runId}` : undefined}
      />

      {!duties && failed ? (
        <Frame {...around}>
          <Plain title="Agent XIV isn’t running.">
            Start the game, and this page goes on by itself.
          </Plain>
        </Frame>
      ) : !duties || !asked || (visible && !guide) ? (
        <div className="rd" />
      ) : guide && duty ? (
        <Fighting
          {...around}
          bossId={boss?.id}
          duty={duty}
          guide={guide}
          isHidden={isHidden}
          key={duty.cfcId}
          now={here}
          onForget={guide.id.startsWith("written-") ? forget : undefined}
          onOpenBoss={openBoss}
          onReveal={revealDuty}
          progress={progress}
          role={roleOf(now)}
        />
      ) : duty ? (
        <Frame {...around}>
          <Plain
            action={
              <button onClick={revealDuty} type="button">
                Show it
              </button>
            }
            title="You haven’t cleared this one."
          >
            The guide gives away its name, its bosses and what they do.
          </Plain>
        </Frame>
      ) : now?.duty ? (
        <Frame {...around}>
          <Plain
            action={<AskForGuide key={now.duty.contentFinderConditionId} name={now.duty.name} />}
            title={`No guide for ${now.duty.name} yet.`}
          >
            The AI can look for one on the web and write it down for you. It stays on your computer.
          </Plain>
        </Frame>
      ) : (
        <Frame {...around} panel={panel}>
          <Plain
            action={
              <button className="md:hidden" onClick={() => setPanelOpen(true)} type="button">
                Choose a duty
              </button>
            }
            title="Ready when you are."
          >
            Leave this page open. When you enter a duty, it tells you what matters and follows the
            fight.
          </Plain>
        </Frame>
      )}
    </>
  );
}

function Fighting({
  chatHref,
  onDuties,
  onForget,
  onReveal,
  ...about
}: Readonly<
  Parameters<typeof useFight>[0] & {
    chatHref: string;
    onDuties: () => void;
    onForget?: () => void;
    onReveal: () => void;
  }
>) {
  const fight = useFight(about);
  const picture = fight.duty.cfcId;
  return (
    <Frame chatHref={chatHref} fight={fight} onDuties={onDuties} onForget={onForget}>
      {fight.stage === "cleared" ? (
        <Plain picture={picture} title="Cleared.">
          That was {fight.duty.name}. This page waits for your next duty.
        </Plain>
      ) : fight.hidden && fight.stage === "before" ? (
        <Plain
          action={
            <button onClick={onReveal} type="button">
              Show me now
            </button>
          }
          picture={picture}
          title={
            fight.bossIndex > 0 ? "The next boss is a surprise." : "You haven’t cleared this one."
          }
        >
          This page stays quiet about it until you pull. Then it tells you what to do.
        </Plain>
      ) : (
        <Sign fight={fight} />
      )}
    </Frame>
  );
}

function AskForGuide({ name }: Readonly<{ name: string }>) {
  const [isAsking, setIsAsking] = useState(false);
  const ask = async () => {
    setIsAsking(true);
    try {
      await startChat(`Write a Raid Mode guide for ${name}.`);
    } catch (error) {
      setIsAsking(false);
      showError(error);
    }
  };
  return (
    <button disabled={isAsking} onClick={() => void ask()} type="button">
      Ask for a guide
    </button>
  );
}

/** When there is no fight to show: no duty, no guide, or one that would give something away. */
function Plain({
  action,
  children,
  picture,
  title,
}: Readonly<{ action?: ReactNode; children: ReactNode; picture?: number; title: string }>) {
  return (
    <main className="rd-plain">
      {picture ? (
        <GamePicture className="rd-plain-picture" src={`/game/duty/${picture}.png`} />
      ) : null}
      <h1>{title}</h1>
      <p>{children}</p>
      {action}
    </main>
  );
}
