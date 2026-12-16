import { CheckIcon, ChevronRightIcon } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";

import { api } from "@/lib/api";
import { describeStep, describeUnlock, rowsOf, type Unlock, type UnlockStep } from "@/lib/unlock";
import { cn } from "@/lib/utils";
import { GamePicture } from "@/raid/game-picture";
import { FlagButton } from "./flag-button";
import { usePlaceOnCard } from "./place-link";
import { TeleportButton } from "./teleport-button";

const LOOK_MS = 15_000;
const row = "flex w-full items-center gap-3 px-4 py-2.5 text-left leading-tight";
const press =
  "outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring";
const badge =
  "grid size-6 shrink-0 place-items-center rounded-full text-sm font-semibold tabular-nums";
const quiet = "block text-sm text-muted-foreground";

export function UnlockCard({
  children,
  kind,
  id,
}: Readonly<{ children: ReactNode; kind: string; id: string }>) {
  const [unlock, setUnlock] = useState<Unlock>();
  const [problem, setProblem] = useState<string>();
  const card = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let latest = 0;
    let isInView = false;
    const look = async () => {
      const request = ++latest;
      const answer = await api<Unlock | { problem: string }>(
        "GET",
        `/api/unlock/${kind}/${id}`,
      ).catch((error: Error) => ({ problem: error.message }));
      if (request !== latest) return;
      setProblem("problem" in answer ? answer.problem : undefined);
      if (!("problem" in answer)) setUnlock(answer);
    };
    const update = () => void look();
    update();
    const observer = new IntersectionObserver(([entry]) => {
      isInView = entry?.isIntersecting ?? false;
    });
    if (card.current) observer.observe(card.current);
    const interval = window.setInterval(() => {
      if (isInView && document.visibilityState === "visible") update();
    }, LOOK_MS);
    window.addEventListener("focus", update);
    return () => {
      latest++;
      observer.disconnect();
      window.clearInterval(interval);
      window.removeEventListener("focus", update);
    };
  }, [kind, id]);

  return (
    <span
      className="my-2 block w-full overflow-hidden rounded-2xl border border-border bg-card"
      ref={card}
    >
      <span className={cn("item-card-more", unlock && "item-card-open")}>
        <span className="block min-h-0 overflow-hidden">
          <GamePicture
            className="block h-36 w-full scale-110 object-cover sm:h-40"
            src={unlock?.picture}
          />
        </span>
      </span>
      <span className="block p-4">
        <span className="block text-xl leading-tight font-bold text-balance">
          {unlock?.name ?? problem ?? children}
        </span>
        {unlock ? (
          <span className={cn(quiet, "mt-1 empty:hidden")}>{describeUnlock(unlock)}</span>
        ) : null}
      </span>
      <span className={cn("item-card-more", unlock && "item-card-open")}>
        <span className="block min-h-0 overflow-hidden">
          {unlock?.isOpen ? (
            <span className="block px-4 pb-4">You’ve already unlocked it.</span>
          ) : unlock ? (
            <>
              {unlock.needs?.map(({ title, note, isDone }) => (
                <span className={cn(row, "border-t border-border")} key={title}>
                  <span
                    className={cn(
                      badge,
                      isDone ? "bg-good/15 text-good" : "border-2 border-muted-foreground",
                    )}
                  >
                    {isDone ? <CheckIcon aria-hidden="true" className="size-4" /> : null}
                    <span className="sr-only">{isDone ? "Done" : "Still needed"}</span>
                  </span>
                  <span>
                    <b className="font-semibold">{title}</b>
                    {note ? <span className={quiet}>{note}</span> : null}
                  </span>
                </span>
              ))}
              {unlock.steps ? <Steps steps={unlock.steps} name={unlock.name} /> : null}
            </>
          ) : null}
          {unlock && problem ? (
            <span className={cn(quiet, "border-t border-border px-4 py-3")}>{problem}</span>
          ) : null}
        </span>
      </span>
    </span>
  );
}

function Steps({ name, steps }: Readonly<{ name: string; steps: UnlockStep[] }>) {
  const [expanded, setExpanded] = useState(false);
  const { rows, hidden, foldAfter } = rowsOf(steps, expanded);
  return rows.flatMap(({ key, number, step }) => [
    <Step
      key={key}
      number={number}
      step={step}
      opens={number === steps.length ? name : undefined}
    />,
    number === foldAfter ? (
      <button
        key="more"
        type="button"
        aria-expanded={expanded}
        className={cn(
          press,
          "block w-full border-t border-border py-2 ps-13 text-left text-sm underline underline-offset-3",
        )}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "Show fewer" : `and ${hidden} more`}
      </button>
    ) : null,
  ]);
}

function Step({
  number,
  step,
  opens,
}: Readonly<{ number: number; step: UnlockStep; opens?: string }>) {
  const { place, person } = step;
  const [open, setOpen] = useState(number === 1);
  const [wasFirst, setWasFirst] = useState(number === 1);
  if (wasFirst !== (number === 1)) {
    setWasFirst(number === 1);
    if (number === 1) setOpen(true);
  }
  const details = useId();
  usePlaceOnCard(open ? place : undefined);
  const who = step.kind === "person" || step.kind === "machine" ? undefined : person;
  const under = [
    step.kind === "story" ? `Next: ${step.name}` : undefined,
    step.isStarted ? "In your journal" : undefined,
    step.needs,
    !place || open ? [who, place?.zone].filter(Boolean).join(" in ") : undefined,
    opens ? `Unlocks ${opens}` : undefined,
  ].filter(Boolean);
  const title = (
    <>
      <span
        className={cn(badge, number === 1 ? "bg-primary text-primary-foreground" : "bg-secondary")}
      >
        {number}
      </span>
      <span className="min-w-0 flex-1">
        <b className="font-semibold">{describeStep(step)}</b>
        {under.length ? (
          <span className={cn(quiet, "first-letter:uppercase")}>{under.join(" · ")}</span>
        ) : null}
      </span>
    </>
  );
  return (
    <span className="block border-t border-border">
      {place ? (
        <>
          <button
            className={cn(row, press)}
            type="button"
            aria-expanded={open}
            aria-controls={details}
            onClick={() => setOpen(!open)}
          >
            {title}
            <ChevronRightIcon
              aria-hidden="true"
              className={cn("size-4 shrink-0 text-muted-foreground", open && "rotate-90")}
            />
          </button>
          {open ? (
            <span
              className="flex flex-wrap items-center gap-2 pe-4 pb-3 ps-13 text-sm"
              id={details}
            >
              {place.near === "here" ? <b>You’re here.</b> : <FlagButton place={place} />}
              {place.aetheryte && !place.near ? (
                <TeleportButton id={`${place.aetheryte}`}>Teleport</TeleportButton>
              ) : null}
            </span>
          ) : null}
        </>
      ) : (
        <span className={row}>{title}</span>
      )}
    </span>
  );
}
