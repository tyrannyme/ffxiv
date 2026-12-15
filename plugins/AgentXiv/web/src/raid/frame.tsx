import {
  BookOpenIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ListIcon,
  MessageSquareIcon,
  Undo2Icon,
} from "lucide-react";
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useEffectEvent,
  useMemo,
  useState,
} from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { Now } from "./game";
import { GamePicture } from "./game-picture";
import { jobIcon, roleLabel } from "./helpers";
import type { EncounterGuide } from "./types";
import "./frame.css";
import type { Mechanic } from "./glance";
import type { Fight } from "./use-fight";

const AWAKE_MS = 4_000;

/** What is around every page: the buttons that get out of the way, the keys, and the words for a screen reader. */
export function Frame({
  chatHref,
  children,
  fight,
  onDuties,
  onForget,
  panel,
}: Readonly<{
  chatHref: string;
  children: ReactNode;
  fight?: Fight;
  onDuties: () => void;
  /** Deletes the guide. Only the ones that the AI wrote here can go. */
  onForget?: () => void;
  /** The duties, when there is room for them beside the page. */
  panel?: ReactNode;
}>) {
  const [awakeAt, setAwakeAt] = useState(0);
  const [sources, setSources] = useState(false);
  const quiet = fight?.stage === "fight";
  useEffect(() => {
    if (!awakeAt) return undefined;
    const timer = window.setTimeout(() => setAwakeAt(0), AWAKE_MS);
    return () => window.clearTimeout(timer);
  }, [awakeAt]);
  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target instanceof Element && event.target.closest("input,[role=dialog]")) return;
    if (!fight || fight.stage === "cleared" || fight.hidden) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      if (fight.stage === "before") fight.show(fight.main.id);
      else fight.step(event.key === "ArrowRight" ? 1 : -1);
    } else if (event.key === "Escape") fight.leave?.();
  });
  useEffect(() => {
    const listen = (event: KeyboardEvent) => onKey(event);
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, []);

  return (
    <div
      className={cn("rd", panel && "rd-with-panel")}
      data-awake={awakeAt > 0 || undefined}
      data-hot={(quiet && fight.hot) || undefined}
      data-stage={fight?.stage ?? "none"}
      onPointerDown={() => setAwakeAt(Date.now())}
      onPointerMove={() => setAwakeAt(Date.now())}
    >
      {panel ? (
        <aside aria-label="Duties" className="rd-panel">
          {panel}
        </aside>
      ) : null}
      {children}
      <nav aria-label="Raid Mode" className="rd-corner">
        {fight?.leave ? (
          <button onClick={fight.leave} type="button">
            <Undo2Icon aria-hidden="true" />
            {fight.now?.duty ? "Back to the run" : "Back to the start"}
          </button>
        ) : null}
        <button className={cn(panel && "md:hidden!")} onClick={onDuties} type="button">
          <ListIcon aria-hidden="true" />
          Duties
        </button>
        {fight ? (
          <button onClick={() => setSources(true)} type="button">
            <BookOpenIcon aria-hidden="true" />
            Sources
          </button>
        ) : null}
        <a className={cn(panel && "md:hidden!")} href={chatHref}>
          <MessageSquareIcon aria-hidden="true" />
          Chat
        </a>
      </nav>
      {fight ? (
        <>
          <p aria-live="assertive" className="sr-only">
            {quiet && fight.hot ? `${fight.main.see ?? ""} ${fight.main.do}` : ""}
          </p>
          <Sheet onOpenChange={setSources} open={sources}>
            <SheetContent className="w-[min(30rem,92vw)] overflow-y-auto overscroll-contain p-5">
              <Sources
                guide={fight.guide}
                mechanics={fight.mechanics}
                name={fight.bossName}
                onForget={onForget}
              />
            </SheetContent>
          </Sheet>
        </>
      ) : null}
    </div>
  );
}

const formatDay = (day: string) =>
  new Date(`${day}T00:00`).toLocaleDateString(undefined, { dateStyle: "long" });

function Sources({
  guide,
  mechanics,
  name,
  onForget,
}: Readonly<{
  guide: EncounterGuide;
  mechanics: readonly Mechanic[];
  name: string;
  onForget?: () => void;
}>) {
  const [isSure, setIsSure] = useState(false);
  const details = new Map(
    guide.sections.flatMap((section) => section.cards).map((card) => [card.id, card]),
  );
  return (
    <>
      <SheetHeader className="p-0">
        <SheetTitle className="text-xl">Where this comes from</SheetTitle>
        <SheetDescription className="text-base text-pretty">
          {guide.origin === "generated"
            ? "An AI wrote this guide from the pages below."
            : "A player wrote this guide."}
          {guide.checkedOn
            ? ` It was checked on ${formatDay(guide.checkedOn)}.`
            : " Nobody has checked it yet, so some of it can be wrong."}
        </SheetDescription>
      </SheetHeader>
      <ul className="flex flex-col">
        {guide.sources.map((source) => (
          <li key={source.id}>
            <a
              className="flex min-h-11 items-center text-base underline decoration-border underline-offset-4 hover:decoration-foreground"
              href={source.url}
              rel="noreferrer"
              target="_blank"
            >
              {source.title}
            </a>
          </li>
        ))}
      </ul>
      <h3 className="text-xl font-semibold">Everything about {name}</h3>
      {mechanics.map((mechanic) => (
        <section className="text-base text-pretty" key={mechanic.id}>
          <h4 className="font-semibold">{mechanic.name}</h4>
          <p>{details.get(mechanic.id)?.see}</p>
          <p className="text-muted-foreground">{details.get(mechanic.id)?.detail}</p>
          {mechanic.unsure ? <p className="rd-unsure">Found on one page only.</p> : null}
        </section>
      ))}
      {onForget ? (
        <Button
          className="self-start"
          onBlur={() => setIsSure(false)}
          onClick={isSure ? onForget : () => setIsSure(true)}
          type="button"
          variant="destructive"
        >
          {isSure ? "Press again to delete it for good" : "Delete this guide"}
        </Button>
      ) : null}
    </>
  );
}

/** When the cast began and how long it is, for the animations that show it. */
export function useCastStyle(cast: Fight["cast"]) {
  const key = cast?.key;
  const startedAt = cast?.startedAt ?? 0;
  const total = cast?.total ?? 0;
  return useMemo(
    () =>
      key
        ? ({
            "--cast-time": `${total}ms`,
            "--cast-since": `${Math.round(startedAt - Date.now())}ms`,
          } as CSSProperties)
        : undefined,
    [key, startedAt, total],
  );
}

export function briefTitle(fight: Fight) {
  return fight.worded && fight.brief.kills
    ? fight.brief.main.length > 1
      ? "What gets people killed"
      : "What gets you killed"
    : "Watch for this first";
}

/** "You're the tank", with the icon of the job. */
export function RoleLine({ fight }: Readonly<{ fight: Fight }>) {
  if (!fight.role) return null;
  return (
    <span className="rd-role">
      <GamePicture className="rd-job" src={jobIcon(fight.now)} />
      {fight.role === "tank" || fight.role === "healer"
        ? `You’re the ${fight.role}`
        : `You’re ${roleLabel(fight.role).toLowerCase()}`}
    </span>
  );
}

/**
 * Back and forth through the mechanics. Nothing can be seen coming in many fights, so this stays in reach whenever
 * no cast has the screen.
 */
export function Flip({ fight }: Readonly<{ fight: Fight }>) {
  if (fight.mechanics.length < 2 || fight.hot) return null;
  return (
    <span className="rd-flip">
      <button aria-label="The one before" onClick={() => fight.step(-1)} type="button">
        <ChevronLeftIcon aria-hidden="true" />
      </button>
      <button aria-label="The next one" onClick={() => fight.step(1)} type="button">
        <ChevronRightIcon aria-hidden="true" />
      </button>
    </span>
  );
}

/** The bosses of a dungeon. One boss needs no list. */
export function Bosses({ fight }: Readonly<{ fight: Fight }>) {
  if (fight.bosses.length < 2) return null;
  return (
    <ol aria-label="Bosses" className="rd-bosses">
      {fight.bosses.map((boss, index) => (
        <li key={boss.id}>
          <button
            aria-current={index === fight.bossIndex ? "step" : undefined}
            onClick={() => fight.openBoss(boss.id)}
            type="button"
          >
            {boss.hidden ? `Boss ${index + 1}` : boss.name}
            {boss.count && !boss.done ? <span>{boss.count}</span> : null}
            {boss.done ? <CheckIcon aria-label="Done" /> : null}
          </button>
        </li>
      ))}
    </ol>
  );
}

export function WalkThrough({ fight }: Readonly<{ fight: Fight }>) {
  const count = fight.mechanics.length;
  return (
    <button className="rd-walk" onClick={() => fight.show(fight.mechanics[0].id)} type="button">
      {count === 1 ? "See it full size" : `Go through all ${count}`}
    </button>
  );
}

/** In minutes, because a clock that ticks pulls the eye away from the rest. */
export function TimeLeft({ now }: Readonly<{ now?: Now }>) {
  const seconds = now?.duty?.timeRemainingSeconds;
  if (seconds === undefined || seconds === null) return null;
  return <span className="rd-time">{Math.ceil(seconds / 60)} min left</span>;
}
