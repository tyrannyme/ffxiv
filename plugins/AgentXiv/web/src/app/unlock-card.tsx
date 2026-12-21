import { CheckIcon, ChevronRightIcon } from "lucide-react";
import { Children, type ReactNode, useId, useState } from "react";

import {
  describeLeft,
  describeNext,
  describeStep,
  describeUnlock,
  rowsOf,
  type Unlock,
  type UnlockStep,
} from "@/lib/unlock";
import { cn } from "@/lib/utils";
import { GamePicture } from "@/raid/game-picture";
import { PinGoalButton } from "./goals";
import { PlaceButtons } from "./place-buttons";
import { usePlaceOnCard } from "./place-link";
import { useLiveCard } from "./use-live-card";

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
  const { card, data: unlock, problem } = useLiveCard("unlock", `${kind}/${id}`);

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
      <span className="flex gap-3 p-4">
        <span className="min-w-0 flex-1">
          <span className="block text-xl leading-tight font-bold text-balance">
            {unlock?.name ?? problem ?? children}
          </span>
          {unlock ? (
            <span className={cn(quiet, "mt-1 empty:hidden")}>{describeUnlock(unlock)}</span>
          ) : null}
        </span>
        {unlock && !unlock.isOpen ? (
          <PinGoalButton name={unlock.name} what={{ unlock: `${kind}/${id}` }} />
        ) : null}
      </span>
      <span className={cn("item-card-more", unlock && "item-card-open")}>
        <span className="block min-h-0 overflow-hidden">
          {unlock?.isOpen ? (
            <span className="block px-4 pb-4">You’ve already unlocked it.</span>
          ) : unlock ? (
            <Plan unlock={unlock} />
          ) : null}
          {unlock && problem ? (
            <span className={cn(quiet, "border-t border-border px-4 py-3")}>{problem}</span>
          ) : null}
        </span>
      </span>
    </span>
  );
}

/** Several things to unlock, one row each. The AI says why, and the game says how far it is and what comes next. */
export function UnlocksCard({ children, ids }: Readonly<{ children: ReactNode; ids: string[] }>) {
  const words = Children.toArray(children);
  return (
    <span className="my-2 block w-full overflow-hidden rounded-2xl border border-border bg-card">
      {ids.map((id, index) => (
        <Pick id={id} key={id}>
          {typeof words[index] === "object" ? (
            words[index]
          ) : (
            <span className="listed-title">{words}</span>
          )}
        </Pick>
      ))}
    </span>
  );
}

function Pick({ children, id }: Readonly<{ children: ReactNode; id: string }>) {
  const { card, data: unlock, problem } = useLiveCard("unlock", id);
  const [open, setOpen] = useState(false);
  const details = useId();
  const next = unlock && !unlock.isOpen ? describeNext(unlock) : undefined;
  const left = unlock && !unlock.isOpen ? describeLeft(unlock) : undefined;
  return (
    <span className="block border-border not-first:border-t" ref={card}>
      <button
        aria-controls={details}
        aria-expanded={open}
        className={cn(
          press,
          "grid w-full grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-x-3.5 p-3.5 text-left leading-tight sm:grid-cols-[4.5rem_minmax(0,1fr)_auto_auto]",
        )}
        disabled={!next}
        onClick={() => setOpen(!open)}
        type="button"
      >
        <span className="block size-16 overflow-hidden rounded-xl bg-muted sm:size-18">
          <GamePicture className="block size-full scale-120 object-cover" src={unlock?.picture} />
        </span>
        <span className="min-w-0">
          <span className="pick-words block">{children}</span>
          {/* The row keeps its height when this arrives. */}
          <span className="mt-1.5 block min-h-9 text-sm text-muted-foreground">
            {next ? (
              <>
                <span className="block">
                  {next.label}: <b className="font-semibold text-foreground">{next.name}</b>
                </span>
                <span className="block first-letter:uppercase empty:hidden">{next.note}</span>
              </>
            ) : (
              (problem ?? (unlock ? "You’ve already unlocked it." : null))
            )}
          </span>
        </span>
        {left ? (
          <span className="min-w-14 text-center">
            <b className="block text-2xl leading-none font-bold tabular-nums">{left.count}</b>
            <span className="text-xs text-muted-foreground">{left.label}</span>
          </span>
        ) : unlock?.isOpen ? (
          <span className={cn(badge, "bg-good/15 text-good")}>
            <CheckIcon aria-hidden="true" className="size-4" />
          </span>
        ) : null}
        {next ? (
          <ChevronRightIcon
            aria-hidden="true"
            className={cn(
              "hidden size-4 shrink-0 text-muted-foreground sm:block",
              open && "rotate-90",
            )}
          />
        ) : null}
      </button>
      <span className="block" hidden={!open} id={details}>
        {open && unlock ? <Plan unlock={unlock} /> : null}
      </span>
    </span>
  );
}

/** What it takes, and every step in order. */
function Plan({ unlock }: Readonly<{ unlock: Unlock }>) {
  return (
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
      opens={number === steps.length && step.name !== name ? name : undefined}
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
              <PlaceButtons place={place} />
            </span>
          ) : null}
        </>
      ) : (
        <span className={row}>{title}</span>
      )}
    </span>
  );
}
