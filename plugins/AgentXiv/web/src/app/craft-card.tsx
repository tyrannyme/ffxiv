import { ChevronRightIcon, MinusIcon, PlusIcon } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import {
  type Craft,
  craftAddress,
  type CraftChoices,
  type CraftLine,
  describeMoney,
  stepsOf,
} from "@/lib/craft";
import { cn } from "@/lib/utils";
import { FlagButton } from "./flag-button";
import { ItemIcon, ItemName } from "./item-name";
import { usePlaceOnCard } from "./place-link";
import { TeleportButton } from "./teleport-button";

const MOST = 999;
/** The player gathers and buys while this stands on their other screen. */
const LOOK_MS = 15_000;
const number = new Intl.NumberFormat();

/** What the player set on each card, for when they come back to the chat. */
const remembered = new Map<string, { amount: number; choices: CraftChoices }>();

/**
 * What it takes to make an item, and what is still missing. The numbers come from the game, its files and the market,
 * never from the AI, whose words (`children`) only stand here until those have arrived.
 */
export function CraftCard({
  amount: asked,
  children,
  id,
}: Readonly<{ amount: number; children: ReactNode; id: string }>) {
  const key = `${id}/${asked}`;
  const [{ amount, choices }, setWish] = useState(
    () => remembered.get(key) ?? { amount: asked, choices: {} },
  );
  const [craft, setCraft] = useState<Craft>();
  const [problem, setProblem] = useState<string>();
  const card = useRef<HTMLSpanElement>(null);
  const address = craftAddress(id, amount, choices);

  useEffect(() => {
    remembered.set(key, { amount, choices });
  }, [amount, choices, key]);

  useEffect(() => {
    let stopped = false;
    let isInView = false;
    const look = async () => {
      const answer = await api<Craft | { problem: string }>("GET", address).catch(
        (error: Error) => ({ problem: error.message }),
      );
      if (stopped) return;
      // What was there stays when the game can't be asked again.
      setProblem("problem" in answer ? answer.problem : undefined);
      if (!("problem" in answer)) setCraft(answer);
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
      stopped = true;
      observer.disconnect();
      window.clearInterval(interval);
      window.removeEventListener("focus", update);
    };
  }, [address]);

  const has = craft?.lines.filter((line) => line.how === "have") ?? [];
  return (
    <span
      className="my-2 block w-full overflow-hidden rounded-2xl border border-border bg-card"
      ref={card}
    >
      <span className="flex flex-wrap items-center gap-3 p-4">
        <ItemIcon className="size-14" picture={craft?.picture} />
        <span className="min-w-28 flex-1">
          <span className="block text-xl leading-tight font-bold text-balance">
            {craft?.name ?? children}
          </span>
          <span className="mt-1 block text-sm text-muted-foreground">
            {craft ? `${craft.job} ${craft.level}` : (problem ?? " ")}
            {craft?.blocked ? <b className="font-semibold text-warn"> {craft.blocked}.</b> : null}
          </span>
        </span>
        {craft ? (
          <AmountField
            amount={amount}
            onChange={(next) => setWish((wish) => ({ ...wish, amount: next }))}
          />
        ) : null}
      </span>

      <span className={cn("item-card-more", craft && "item-card-open")}>
        <span className="block min-h-0 overflow-hidden">
          {craft ? (
            <>
              <span className="block px-4 pb-4 text-pretty tabular-nums">
                {describeMoney(craft)}
              </span>
              {/* One list, so a row that moves to another step stays open and keeps the focus. */}
              <span className="block pb-2 empty:hidden">
                {stepsOf(craft.lines).flatMap(({ lines, title }) => [
                  <b
                    className="mt-2 block border-t border-border px-4 pt-3 pb-1 text-sm font-medium text-muted-foreground first:mt-0"
                    key={title}
                  >
                    {title}
                  </b>,
                  ...lines.map((line) => (
                    <Line
                      key={line.id}
                      line={line}
                      onChoose={(way) =>
                        setWish((wish) => ({
                          ...wish,
                          choices: { ...wish.choices, [line.id]: way },
                        }))
                      }
                    />
                  )),
                ])}
              </span>
              {has.length > 0 ? (
                <span className="block border-t border-border px-4 pt-3 pb-4">
                  <b className="block text-sm font-medium text-muted-foreground">You have</b>
                  <span className="item-row text-sm">
                    {has.map((line) => (
                      <ItemName id={`${line.id}`} key={line.id}>
                        {line.name}{" "}
                        <span className="text-muted-foreground tabular-nums">
                          {number.format(line.have + (line.saddlebag ?? 0))}/
                          {number.format(line.need)}
                        </span>
                      </ItemName>
                    ))}
                  </span>
                </span>
              ) : null}
              {(problem ?? craft.note) ? (
                <span className="block px-4 pb-4 text-sm text-muted-foreground">
                  {problem ?? craft.note}
                </span>
              ) : null}
            </>
          ) : null}
        </span>
      </span>
    </span>
  );
}

function AmountField({
  amount,
  onChange,
}: Readonly<{ amount: number; onChange: (amount: number) => void }>) {
  const [draft, setDraft] = useState<string>();
  const set = (next: number) => {
    setDraft(undefined);
    onChange(Math.min(MOST, Math.max(1, next || 1)));
  };
  return (
    <span className="flex items-center gap-1">
      <Button
        aria-label="One less"
        disabled={amount <= 1}
        onClick={() => set(amount - 1)}
        size="icon-sm"
        type="button"
        variant="ghost"
      >
        <MinusIcon aria-hidden="true" />
      </Button>
      <input
        aria-label="How many"
        className="h-8 w-12 rounded-lg border border-input bg-transparent text-center font-semibold tabular-nums outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        inputMode="numeric"
        maxLength={3}
        onBlur={() => {
          if (draft !== undefined) set(Number(draft));
        }}
        onChange={({ target }) => setDraft(target.value.replace(/\D/gu, ""))}
        onFocus={({ target }) => target.select()}
        onKeyDown={({ key }) => {
          if (key === "Enter" && draft !== undefined) set(Number(draft));
        }}
        value={draft ?? amount}
      />
      <Button
        aria-label="One more"
        disabled={amount >= MOST}
        onClick={() => set(amount + 1)}
        size="icon-sm"
        type="button"
        variant="ghost"
      >
        <PlusIcon aria-hidden="true" />
      </Button>
    </span>
  );
}

/** One thing that is missing. Pressing it shows the other ways to get it. */
function Line({
  line,
  onChoose,
}: Readonly<{ line: CraftLine; onChoose: (way: "buy" | "craft") => void }>) {
  const [isOpen, setIsOpen] = useState(false);
  const details = useId();
  usePlaceOnCard(isOpen ? line.place : undefined);
  const under = [
    line.how === "merchant" && line.by
      ? `${line.by}${line.place ? ` in ${line.place.zone}` : ""}`
      : undefined,
    line.how === "gather" ? line.gather : undefined,
    line.how === "craft" ? line.crafter : undefined,
    line.for ? `For ${line.for}` : undefined,
  ].filter(Boolean);
  return (
    <span className="block px-2">
      <button
        aria-controls={details}
        aria-expanded={isOpen}
        className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
        onClick={() => setIsOpen(!isOpen)}
        type="button"
      >
        <ItemIcon className="size-8" picture={line.picture} />
        <b className="min-w-8 shrink-0 text-right text-lg tabular-nums">
          {number.format(line.missing)}
        </b>
        <span className="min-w-0 flex-1 leading-tight">
          {line.name}
          {under.length > 0 ? (
            <span className="block text-sm text-muted-foreground">{under.join(". ")}</span>
          ) : null}
        </span>
        {line.cost ? (
          <span className="shrink-0 tabular-nums">
            {number.format(line.cost)}
            <span className="text-sm text-muted-foreground max-sm:sr-only">
              {line.how === "craft" ? " in parts" : " gil"}
            </span>
          </span>
        ) : null}
        <ChevronRightIcon
          aria-hidden="true"
          className={cn("size-4 shrink-0 text-muted-foreground", isOpen && "rotate-90")}
        />
      </button>
      {isOpen ? (
        <span className="mb-2 block ps-2 pe-2 text-sm sm:ps-23" id={details}>
          <Details line={line} onChoose={onChoose} />
        </span>
      ) : null}
    </span>
  );
}

function Details({
  line: {
    blocked,
    buy,
    canCraft,
    craft,
    crafter,
    elsewhere,
    gather,
    have,
    how,
    id,
    missing,
    need,
    place,
    saddlebag,
  },
  onChoose,
}: Readonly<{ line: CraftLine; onChoose: (way: "buy" | "craft") => void }>) {
  const stored = saddlebag ? `, ${number.format(saddlebag)} of them in your saddlebag` : "";
  const ways = [
    { cost: buy, label: "Buy", way: "buy" },
    { cost: craft, label: "Craft", way: "craft" },
  ] as const;
  return (
    <span className="grid grid-cols-[minmax(0,1fr)] justify-items-start gap-2.5 py-1">
      <span className="block text-pretty text-muted-foreground tabular-nums">
        {have + (saddlebag ?? 0) > 0
          ? `You have ${number.format(have + (saddlebag ?? 0))} of ${number.format(need)}${stored}. `
          : null}
        {elsewhere ? `Not counted: ${elsewhere}. ` : null}
        {buy !== undefined && missing > 1 && how !== "craft"
          ? `About ${number.format(Math.round(buy / missing))} each. `
          : null}
        {blocked ? `${blocked}. ` : null}
        {gather && how !== "gather" ? `Or gather it as ${gather}.` : null}
      </span>
      {canCraft && buy !== undefined ? (
        <span aria-label="How to get it" className="flex rounded-lg bg-muted p-0.5" role="group">
          {ways.map(({ cost, label, way }) => {
            const isChosen = (how === "craft") === (way === "craft");
            return (
              <button
                aria-label={way === "craft" && crafter ? `Craft it as ${crafter}` : "Buy it"}
                aria-pressed={isChosen}
                className={cn(
                  "rounded-md px-3 py-1 tabular-nums outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  isChosen
                    ? "bg-card font-medium shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
                key={`${id}${way}`}
                onClick={() => onChoose(way)}
                type="button"
              >
                {label}
                {cost === undefined ? null : ` ${number.format(cost)}`}
              </button>
            );
          })}
        </span>
      ) : null}
      {place ? (
        <span className="flex max-w-full flex-wrap items-center gap-2">
          {place.near === "here" ? <b>You’re here.</b> : <FlagButton place={place} />}
          {place.aetheryte && !place.near ? (
            <TeleportButton id={`${place.aetheryte}`}>Teleport</TeleportButton>
          ) : null}
        </span>
      ) : null}
    </span>
  );
}
