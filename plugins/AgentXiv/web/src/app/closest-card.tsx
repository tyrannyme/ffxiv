import { CheckIcon, ChevronRightIcon } from "lucide-react";
import { type ReactNode, useId, useState } from "react";

import { describePart, type Find, groupFinds } from "@/lib/closest";
import { cn } from "@/lib/utils";
import { Bar, PinGoalButton } from "./goals";
import { ItemIcon } from "./item-name";
import { PlaceButtons } from "./place-buttons";
import { useLiveCard } from "./use-live-card";

const quiet = "block text-sm text-muted-foreground";

/** What the player nearly has, nearest first. A row opens to where to get it, and its target makes it a goal. */
export function ClosestCard({ children, id }: Readonly<{ children: ReactNode; id: string }>) {
  const { card, data, problem } = useLiveCard("closest", id);
  return (
    <span
      className="my-2 block w-full overflow-hidden rounded-2xl border border-border bg-card"
      ref={card}
    >
      {data ? null : (
        <span className="block p-4">
          <span className="block text-xl leading-tight font-bold text-balance">{children}</span>
          <span className={cn(quiet, "mt-1 empty:hidden")}>{problem}</span>
        </span>
      )}
      <span className={cn("item-card-more", data && "item-card-open")}>
        <span className="block min-h-0 overflow-hidden">
          {groupFinds(data?.found ?? []).map(({ finds, label }) => (
            <span className="block border-border pb-1.5 not-first:border-t" key={label}>
              <span className="block px-4 pt-3.5 pb-1 text-sm font-semibold">{label}</span>
              {finds.map((find) => (
                <Row find={find} key={find.id} />
              ))}
            </span>
          ))}
          {data && problem ? (
            <span className={cn(quiet, "border-t border-border px-4 py-3")}>{problem}</span>
          ) : null}
        </span>
      </span>
    </span>
  );
}

function Row({ find }: Readonly<{ find: Find }>) {
  const [isOpen, setIsOpen] = useState(false);
  const details = useId();
  const { by, first, from, gives, isDone, isReady, name, parts = [], percent, pin, place } = find;
  const hasMore = !isDone && !!place;
  // With the whole price there, only what comes first is left to say.
  const isShort = !isDone && !isReady && percent !== undefined && percent < 100;
  return (
    <span className="block">
      <span className="flex items-center pr-3">
        <button
          aria-controls={details}
          aria-expanded={hasMore ? isOpen : undefined}
          className="flex min-w-0 flex-1 items-center gap-3 py-2.5 pr-2 pl-4 text-left leading-tight outline-none enabled:hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          disabled={!hasMore}
          onClick={() => setIsOpen(!isOpen)}
          type="button"
        >
          <ItemIcon className="size-12 shrink-0 self-start" picture={find.picture} />
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline gap-2">
              <b className="font-semibold text-pretty">{name}</b>
              {isShort ? (
                <span className="ms-auto text-sm text-muted-foreground tabular-nums">
                  {percent}%
                </span>
              ) : null}
            </span>
            {isShort ? <Bar className="my-1" percent={percent} /> : null}
            {isDone ? (
              <span className={cn(quiet, "mt-0.5 flex items-center gap-1.5")}>
                <CheckIcon aria-hidden="true" className="size-4 text-good" />
                It’s yours
              </span>
            ) : (
              <>
                {find.what ? <span className={cn(quiet, "text-pretty")}>{find.what}</span> : null}
                <span className="mt-0.5 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground tabular-nums empty:hidden">
                  {from ? <span>Your {from}</span> : null}
                  {parts.map((part) => (
                    <span className="flex items-center gap-1.5" key={part.name ?? find.id}>
                      {part.picture ? (
                        <ItemIcon className="size-5 shrink-0" picture={part.picture} />
                      ) : null}
                      {describePart(part)}
                    </span>
                  ))}
                </span>
                {gives ? <span className="mt-0.5 block text-sm">Gives {gives}</span> : null}
                {first ? (
                  <span className="mt-0.5 block text-sm font-medium">First: {first}</span>
                ) : null}
              </>
            )}
          </span>
          {hasMore ? (
            <ChevronRightIcon
              aria-hidden="true"
              className={cn("size-4 shrink-0 text-muted-foreground", isOpen && "rotate-90")}
            />
          ) : null}
        </button>
        {isDone ? null : (
          <span className="flex">
            <PinGoalButton name={name} what={pin} />
          </span>
        )}
      </span>
      <span className="block px-4 pt-1 pb-3 pl-19" hidden={!isOpen} id={details}>
        {isOpen && place ? (
          <>
            <span className="mb-2 block text-sm">
              {by ? <b className="font-semibold">{by}</b> : null}
              {by ? ", " : ""}
              {place.zone}, X {place.x}, Y {place.y}
            </span>
            <span className="flex flex-wrap items-center gap-2">
              <PlaceButtons place={place} />
            </span>
          </>
        ) : null}
      </span>
    </span>
  );
}
