import { type ReactNode, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import {
  describeDuty,
  describeQueue,
  describeSettings,
  type Duty,
  type DutyQueue,
  formatWait,
} from "@/lib/duty";
import { cn } from "@/lib/utils";
import { GamePicture } from "@/raid/game-picture";
import { useLiveCard } from "./use-live-card";

/** The picture on the game's own Duty Finder, and the one it has for a roulette. */
const FINDER_ICON = "/game/icon/46.png";
const ROULETTE_ICON = "/game/icon/61807.png";
/** As the teleport button: the game's picture says that it does something in the game. */
const IN_GAME = "h-10 gap-2.5 rounded-xl pr-3.5 pl-1.5 text-base";
const quiet = "block text-sm text-muted-foreground";

const isWaiting = ({ queue }: Duty) => queue !== undefined;

/**
 * Something to queue for, which the AI chose. The game says whether the player can go, and how the queue is doing. Only the
 * player's press joins or leaves a queue or opens the Duty Finder: nothing else on the page may send the POST. Commence is in the game.
 */
export function DutyCard({ children, id }: Readonly<{ children: ReactNode; id: string }>) {
  const { card, data: duty, look, problem } = useLiveCard("duty", id, isWaiting);
  const main = duty?.roulette ?? (duty?.duties?.length === 1 ? duty.duties[0] : undefined);

  return (
    <span
      className="my-2 block w-full overflow-hidden rounded-2xl border border-border bg-card"
      ref={card}
    >
      <span className={cn("item-card-more", main && "item-card-open")}>
        <span className="block min-h-0 overflow-hidden">
          <GamePicture
            className="block h-36 w-full scale-110 object-cover sm:h-40"
            src={main?.picture}
          />
        </span>
      </span>
      <span className="block p-4">
        <span className="block text-xl leading-tight font-bold text-balance">
          {main?.name ?? children}
        </span>
        <span className={cn(quiet, "mt-1 empty:hidden")}>
          {duty ? <About duty={duty} /> : problem}
        </span>
      </span>
      <span className={cn("item-card-more", duty && "item-card-open")}>
        <span className="block min-h-0 overflow-hidden">
          {duty ? (
            <>
              {main ? null : <Several duties={duty.duties} />}
              {duty.queue ? <Queue queue={duty.queue} /> : null}
              <Buttons duty={duty} id={id} look={look} />
              {problem ? (
                <span className={cn(quiet, "border-t border-border px-4 py-3")}>{problem}</span>
              ) : null}
            </>
          ) : null}
        </span>
      </span>
    </span>
  );
}

function About({ duty: { duties, roulette } }: Readonly<{ duty: Duty }>) {
  if (roulette)
    return (
      <>
        {describeDuty({ ...roulette, kind: "Roulette" })}
        {roulette.hasBonus === undefined ? null : (
          <span className={cn("block", roulette.hasBonus && "font-medium text-foreground")}>
            {roulette.hasBonus ? "Today’s bonus is still yours" : "You’ve had today’s bonus"}
          </span>
        )}
      </>
    );
  if (duties?.length !== 1) return "Whichever is ready first";
  const [duty] = duties;
  return (
    <>
      {describeDuty(duty)}
      {duty.isNew ? (
        <span className="block font-medium text-foreground">You haven’t cleared it yet</span>
      ) : null}
    </>
  );
}

function Several({ duties }: Pick<Duty, "duties">) {
  return duties?.map((duty) => (
    <span className="flex items-center gap-3 border-t border-border px-4 py-2.5" key={duty.picture}>
      <span className="block h-12 w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
        <GamePicture className="block size-full scale-120 object-cover" src={duty.picture} />
      </span>
      <span className="min-w-0 leading-tight">
        <b className="block font-semibold">{duty.name}</b>
        <span className={cn(quiet, "mt-0.5")}>{describeDuty(duty)}</span>
      </span>
    </span>
  ));
}

function Queue({ queue }: Readonly<{ queue: DutyQueue }>) {
  const { average, found, isThis, position, step, waitedSeconds } = queue;
  const isReady = step === "ready";
  const facts = [
    position && `${position} in line`,
    ...(found ?? []),
    average && `usually ${average}`,
  ].filter(Boolean);
  return (
    <span
      className={cn(
        "flex items-center gap-4 border-t border-border px-4 py-3",
        isReady && "bg-good/15",
      )}
    >
      <span className="min-w-0 flex-1 leading-tight">
        <b className="block font-semibold" role="status">
          {describeQueue(queue)}
        </b>
        {isThis && facts.length > 0 ? (
          <span className="mt-1 flex flex-wrap gap-x-3 text-sm text-muted-foreground">
            {facts.map((fact) => (
              <span className="first-letter:uppercase" key={fact}>
                {fact}
              </span>
            ))}
          </span>
        ) : null}
      </span>
      {waitedSeconds === undefined || isReady ? null : <Clock seconds={waitedSeconds} />}
    </span>
  );
}

/** Counts on by itself between two looks at the game. */
function Clock({ seconds }: Readonly<{ seconds: number }>) {
  const [now, setNow] = useState(0);
  const [known, setKnown] = useState({ at: 0, seconds });
  if (known.seconds !== seconds) setKnown({ at: now, seconds });

  useEffect(() => {
    const interval = window.setInterval(() => setNow((ticks) => ticks + 1), 1_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <b className="text-2xl leading-none font-bold tabular-nums">
      {formatWait(known.seconds + now - known.at)}
    </b>
  );
}

function Buttons({
  duty,
  id,
  look,
}: Readonly<{ duty: Duty; id: string; look: () => Promise<void> }>) {
  const [isBusy, setIsBusy] = useState(false);
  const [problem, setProblem] = useState<string>();
  const { duties, job, queue, roulette, settings } = duty;

  const press = async (what: "join" | "leave" | "open") => {
    setIsBusy(true);
    const result = await api<{ done?: true; problem?: string }>(
      "POST",
      `/api/duty/${id}/${what}`,
    ).catch((error: Error) => ({ problem: error.message }));
    await look();
    setProblem(result.problem);
    setIsBusy(false);
  };
  const button = (what: "join" | "leave" | "open") => ({
    disabled: isBusy,
    onClick: () => void press(what),
    // The keyboard stays with the composer, so a space typed after a click can't press this again.
    onMouseDown: (event: { preventDefault(): void }) => event.preventDefault(),
    type: "button" as const,
  });

  // A reason of the game's own goes away when it does. What came back from a press stays until the next one.
  const trouble = queue ? undefined : (duty.problem ?? problem);
  return (
    <span className="flex flex-wrap items-center gap-2 border-t border-border p-4">
      <span className="mb-1 block w-full text-sm empty:hidden">
        {trouble ? (
          <span className="block font-medium" role="status">
            {trouble}
          </span>
        ) : job && !queue ? (
          <span className="block text-muted-foreground">
            You’d go as {job.name}, level {job.level}.
          </span>
        ) : null}
        {queue ? null : (
          <span className="block font-medium empty:hidden">{describeSettings(settings)}</span>
        )}
      </span>
      {queue ? null : (
        <Button {...button("join")} className={IN_GAME} disabled={isBusy || !!duty.problem}>
          <GamePicture
            className={cn("size-7 rounded-md", duty.problem && "grayscale")}
            src={roulette ? ROULETTE_ICON : duties?.[0]?.icon}
          />
          Join the queue
        </Button>
      )}
      <Button {...button("open")} className={IN_GAME} variant="secondary">
        <GamePicture className="size-7 rounded-md" src={FINDER_ICON} />
        Open Duty Finder
      </Button>
      {/* Not where Join was, so that a second press on that one doesn't take them out again. */}
      {queue && queue.step !== "ready" && queue.step !== "accepted" ? (
        <Button
          {...button("leave")}
          className="h-10 rounded-xl px-3.5 text-base sm:ml-auto"
          variant="ghost"
        >
          Leave the queue
        </Button>
      ) : null}
    </span>
  );
}
