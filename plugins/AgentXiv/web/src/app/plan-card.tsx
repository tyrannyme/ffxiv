import { type KeyboardEvent, useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import {
  describeSets,
  groupsOf,
  type Plan,
  type PlanGroup,
  type PlanItem,
  readChosen,
  toggle,
} from "@/lib/plan";
import { cn } from "@/lib/utils";
import { BagsCard } from "./bags-card";
import { describeItem, ItemIcon } from "./item-name";
import { useItems } from "./use-game-names";

/** After a restart, only what the plan did is left of it. */
type Answer = Plan | { change: string; problem?: undefined } | { problem: string };
const isPlan = (answer: Answer): answer is Plan => "groups" in answer;

/**
 * What the AI would like to move, before anything does. Only the player's press starts it, and what moves is exactly
 * what is lit here. Then it becomes the card that shows the bags before and after.
 */
export function PlanCard({
  canMove,
  id,
}: Readonly<{
  /** The chat hasn't gone on since. */
  canMove: boolean;
  id: string;
}>) {
  const [plan, setPlan] = useState<Answer>();
  const [moved, setMoved] = useState<string>();
  const problem = plan?.problem;

  const look = useCallback(async () => {
    const answer = await api<Answer>("GET", `/api/inventory/plans/${id}`).catch((error: Error) => ({
      problem: error.message,
    }));
    // What was there stays when the game can't be asked again.
    setPlan((known) =>
      known && isPlan(known) && !isPlan(answer) ? { ...known, problem: answer.problem } : answer,
    );
  }, [id]);

  // A fight ends while this is on screen, so a problem is looked at again.
  useEffect(() => {
    void look();
    const onFocus = () => void look();
    window.addEventListener("focus", onFocus);
    const interval = problem && canMove ? window.setInterval(onFocus, 5_000) : undefined;
    return () => {
      window.removeEventListener("focus", onFocus);
      window.clearInterval(interval);
    };
  }, [canMove, look, problem]);

  if (!plan) return null;
  if (!isPlan(plan) && "change" in plan) return <BagsCard id={plan.change} isNew={false} />;
  if (!isPlan(plan)) return <p className="text-sm text-muted-foreground">{plan.problem}</p>;
  const change = moved ?? plan.change;
  const card = <OpenPlan canMove={canMove && !change} onMoved={setMoved} plan={plan} />;
  if (!change) return card;
  return (
    <BagsCard id={change} isNew={moved !== undefined}>
      {card}
    </BagsCard>
  );
}

export function OpenPlan({
  canMove,
  onMoved,
  plan,
}: Readonly<{ canMove: boolean; onMoved: (change: string) => void; plan: Plan }>) {
  const groups = groupsOf(plan);
  const [chosen, setChosen] = useState<ReadonlySet<string>>(
    () =>
      new Set(
        groups
          .filter(({ kind }) => kind === "goes" || kind === "makesRoom")
          .flatMap((group) => group.items.map((item) => item.id)),
      ),
  );
  const [pointed, setPointed] = useState<PlanItem>();
  const [isFull, setIsFull] = useState(false);
  const [isFolded, setIsFolded] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [problem, setProblem] = useState<string>();
  const place = `your ${plan.to.toLowerCase()}`;
  const { going, room } = readChosen(plan, chosen);
  const sets = describeSets(
    going.filter((item) => item.sets?.length),
    plan.to,
  );
  const stays = plan.groups.find((group) => group.kind === "stays")?.count ?? 0;

  useEffect(() => {
    if (!isFull) return undefined;
    const timeout = window.setTimeout(() => setIsFull(false), 2_500);
    return () => window.clearTimeout(timeout);
  }, [isFull]);

  if (isFolded || !canMove)
    return (
      <p className="flex min-h-9 items-center gap-2 text-sm text-muted-foreground">
        Everything stayed where it was.
        {canMove ? (
          <Button onClick={() => setIsFolded(false)} size="sm" type="button" variant="ghost">
            Look again
          </Button>
        ) : null}
      </p>
    );

  const press = (item: PlanItem) => {
    setPointed(item);
    const next = toggle(plan, chosen, item.id);
    setIsFull(!next);
    if (next) setChosen(next);
  };
  const move = () => {
    setIsBusy(true);
    setProblem(undefined);
    void api<{ change?: string; problem?: string }>(
      "POST",
      `/api/inventory/plans/${plan.id}/move`,
      {
        items: [...chosen],
      },
    )
      .catch((error: Error) => ({ change: undefined, problem: error.message }))
      .then((answer) => {
        if (answer.change) onMoved(answer.change);
        else {
          setProblem(answer.problem);
          setIsBusy(false);
        }
        return undefined;
      });
  };
  const trouble = problem ?? plan.problem;

  return (
    <div
      className="my-2 flex w-full flex-col gap-5 rounded-2xl border border-border bg-card p-4"
      onPointerLeave={() => setPointed(undefined)}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <p className="text-xl leading-tight font-bold tabular-nums">
          {going.length === 0 ? "Nothing" : going.length} for {place}
        </p>
        <p
          className={cn(
            "text-sm text-muted-foreground tabular-nums",
            isFull && "font-medium text-warn",
          )}
          role="status"
        >
          {isFull
            ? "No room. Leave one of the others where it is first."
            : room === 0
              ? "Then it’s full"
              : `Room for ${room} more`}
        </p>
      </div>
      {groups.map((group) => (
        <Group
          chosen={chosen}
          group={group}
          isDisabled={isBusy}
          key={group.kind}
          onPoint={setPointed}
          onPress={press}
          pointed={pointed}
        />
      ))}
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-t border-border pt-4">
        {/* What is in here changes with the pointer, and nothing may move away from under it. */}
        <div className="h-24 min-w-64 flex-1 text-sm text-muted-foreground">
          {pointed ? (
            <Pointed isGoing={chosen.has(pointed.id)} item={pointed} />
          ) : (
            <>
              {sets ? (
                <p className="mb-1.5 text-pretty text-foreground">
                  <SetMark className="me-2 inline-block align-[0.05em]" />
                  {sets}
                </p>
              ) : null}
              <p>Press one to change where it goes.</p>
              {stays > 0 ? <p>The other {stays} stay, you need them.</p> : null}
            </>
          )}
        </div>
        <div className="flex flex-col items-end gap-2">
          {trouble ? <p className="text-sm text-warn">{trouble}</p> : null}
          <div className="flex gap-2">
            <Button
              disabled={isBusy}
              onClick={() => setIsFolded(true)}
              type="button"
              variant="ghost"
            >
              Leave everything
            </Button>
            <Button
              disabled={isBusy || chosen.size === 0 || !!plan.problem}
              onClick={move}
              type="button"
            >
              {isBusy ? `Moving ${chosen.size}` : `Move ${chosen.size}`}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

const HEADINGS = {
  makesRoom: "To your bags, to make room",
  noRoom: "No room for these",
  unsure: "Not sure, so they stay",
} as const;

function Group({
  chosen,
  group: { items, kind },
  isDisabled,
  onPoint,
  onPress,
  pointed,
}: Readonly<{
  chosen: ReadonlySet<string>;
  group: PlanGroup;
  isDisabled: boolean;
  onPoint: (item: PlanItem) => void;
  onPress: (item: PlanItem) => void;
  pointed?: PlanItem;
}>) {
  // One stop for Tab in each group, and the arrows go from one to the next.
  const [stop, setStop] = useState(0);
  const walk = (event: KeyboardEvent<HTMLElement>) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = event.currentTarget.querySelectorAll("button")[stop + step];
    next?.focus();
  };
  return (
    <section>
      {kind === "goes" ? null : (
        <h3 className="mb-2 text-sm font-medium text-muted-foreground">{HEADINGS[kind]}</h3>
      )}
      <div className="flex flex-wrap gap-1.5" onKeyDown={walk} role="presentation">
        {items.map((item, index) => {
          const isGoing = chosen.has(item.id);
          return (
            <button
              aria-label={[item.name, item.reason].filter(Boolean).join(". ")}
              aria-pressed={isGoing}
              className={cn(
                "plan-item relative size-12 rounded-[18%] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                item === pointed && "outline-2 outline-offset-2 outline-ring",
              )}
              disabled={isDisabled}
              key={item.id}
              onClick={() => onPress(item)}
              onFocus={() => {
                setStop(index);
                onPoint(item);
              }}
              onPointerEnter={() => onPoint(item)}
              tabIndex={index === stop ? 0 : -1}
              type="button"
            >
              <ItemIcon className="size-full" picture={item.picture} />
              {item.sets?.length ? <SetMark className="absolute -top-1 -right-1" /> : null}
            </button>
          );
        })}
      </div>
    </section>
  );
}

/** A gear set won't find it. */
function SetMark({ className }: Readonly<{ className: string }>) {
  return (
    <span
      aria-hidden="true"
      className={cn("size-3 rounded-full bg-warn ring-2 ring-card", className)}
    />
  );
}

function Pointed({ isGoing, item }: Readonly<{ isGoing: boolean; item: PlanItem }>) {
  const known = useItems()?.find(item.name);
  const about = describeItem({ itemLevel: item.itemLevel, kind: known?.kind });
  return (
    <>
      <p className="leading-tight">
        <b className="text-base font-semibold text-foreground">{item.name}</b>
        {item.hq ? " High quality" : null}
        {item.amount && item.amount > 1 ? ` ×${item.amount}` : null}
      </p>
      <p className="tabular-nums">
        {about}
        {isGoing && item.sets?.length ? (
          <span className="text-warn"> In your set {item.sets.join(", ")}</span>
        ) : null}
      </p>
      {item.reason ? <p className="line-clamp-2 text-foreground">{item.reason}.</p> : null}
      {item.detail ? <p className="line-clamp-2 text-xs">{item.detail}</p> : null}
    </>
  );
}
