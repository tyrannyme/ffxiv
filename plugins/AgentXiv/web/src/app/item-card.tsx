import { type ReactNode, useEffect, useState } from "react";

import { api } from "@/lib/api";
import { cn } from "@/lib/utils";
import { GamePicture } from "@/raid/game-picture";
import { PinGoalButton } from "./goals";
import { FlagButton } from "./flag-button";
import { usePlaceOnCard } from "./place-link";
import { type Place, PlaceMap } from "./place-map";
import { TeleportButton } from "./teleport-button";

type Cost = { name: string; picture?: string; amount: number; have?: number };
type Way = {
  how: "exchange" | "gil" | "craft" | "gather" | "duty" | "quest" | "market" | "other";
  costs?: Cost[];
  /** How many the player gets for it, when it's more than one. */
  gives?: number;
  /** The person, the duty, the quest, or the job and level that make it. */
  by?: string;
  place?: Place;
};
type Item = {
  name?: string;
  picture?: string;
  kind?: string;
  itemLevel?: number;
  /** What the player wears where this one would go. */
  yours?: { name: string; itemLevel: number };
  /** The best one first. */
  ways?: Way[];
  /** What is missing on the card, and why. */
  note?: string;
  problem?: string;
};

const number = new Intl.NumberFormat();
const list = new Intl.ListFormat("en", { type: "disjunction" });

/**
 * An item, what it costs and where it is. Everything on it comes from the game's data and not from the AI, whose words
 * (`children`) only stand here until that has arrived.
 */
export function ItemCard({ children, id }: Readonly<{ children: ReactNode; id: string }>) {
  const [item, setItem] = useState<Item>();

  useEffect(() => {
    let stopped = false;
    const look = () =>
      void api<Item>("GET", `/api/item/${id}`)
        .catch((error: Error): Item => ({ problem: error.message }))
        .then((answer) => {
          // What was there stays when the game can't be asked again.
          if (!stopped) setItem((known) => (known?.name && answer.problem ? known : answer));
          return undefined;
        });
    look();
    // What the player has changes while they are in the game.
    window.addEventListener("focus", look);
    return () => {
      stopped = true;
      window.removeEventListener("focus", look);
    };
  }, [id]);

  const [way, ...rest] = item?.ways ?? [];
  usePlaceOnCard(way?.place);
  if (item?.problem) return <strong>{children}</strong>;
  // One of each kind says enough.
  const others = rest
    .filter((one) => one.how !== way?.how && rest.find((other) => other.how === one.how) === one)
    .slice(0, 3);
  const place = way?.place;
  const gain = item?.itemLevel && item.yours ? item.itemLevel - item.yours.itemLevel : 0;
  return (
    <span className="my-2 block w-full overflow-hidden rounded-2xl border border-border bg-card">
      <span className="flex items-center gap-4 p-4">
        <span className="size-14 shrink-0 rounded-lg bg-muted">
          <GamePicture className="size-14 rounded-lg" src={item?.picture} />
        </span>
        <span className="min-w-0">
          <span className="block text-xl leading-tight font-bold text-balance">
            {item?.name ?? children}
          </span>
          <span className="mt-1 block text-sm text-muted-foreground">
            {item?.itemLevel ? (
              <>
                Item level <b className="text-foreground">{item.itemLevel}</b>
                {gain > 0 ? <b className="text-good"> +{gain}</b> : null}
              </>
            ) : (
              (item?.kind ?? " ")
            )}
            {gain > 0 ? ` over your ${item?.yours?.name}` : null}
          </span>
        </span>
        {item?.name && way ? (
          <span className="ms-auto -me-1 self-start">
            <PinGoalButton name={item.name} what={{ item: Number(id) }} />
          </span>
        ) : null}
      </span>

      <span className={cn("item-card-more", way && "item-card-open")}>
        <span className="block min-h-0 overflow-hidden">
          {way ? (
            <span className="grid gap-4 px-4 pb-4">
              <span
                className={cn("grid gap-4", place?.picture && "sm:grid-cols-[minmax(0,1fr)_16rem]")}
              >
                <span className="flex min-w-0 flex-col gap-2.5">
                  <Costs costs={way.costs ?? []} isWide={!place} />
                  <span className="block text-sm text-pretty text-muted-foreground">
                    {way.gives ? `For ${number.format(way.gives)} of them. ` : null}
                    <Where way={way} />
                    {isRecipe(way.costs) && way.costs.every((cost) => missingOf(cost) === 0)
                      ? " You have everything for it."
                      : null}
                  </span>
                </span>
                {place ? (
                  <PlaceMap
                    className="relative block h-40 overflow-hidden rounded-xl bg-muted"
                    place={place}
                  />
                ) : null}
              </span>
              {place ? (
                <span className="flex flex-wrap items-center gap-2">
                  {place.near === "here" ? (
                    <b className="text-sm">You’re here.</b>
                  ) : (
                    <FlagButton place={place} />
                  )}
                  {place.aetheryte && !place.near ? (
                    <TeleportButton id={`${place.aetheryte}`}>Teleport</TeleportButton>
                  ) : null}
                </span>
              ) : null}
              {others.length > 0 ? (
                <span className="block text-sm text-pretty text-muted-foreground">
                  You can also {list.format(others.map(describeWay))}.
                </span>
              ) : null}
            </span>
          ) : null}
        </span>
      </span>
      {item?.note ? (
        <span className="block px-4 pb-4 text-sm text-muted-foreground">{item.note}</span>
      ) : null}
    </span>
  );
}

/** How many more the player needs, when the game could be asked. */
function missingOf({ amount, have }: Cost) {
  return have === undefined ? undefined : Math.max(0, amount - have);
}

/** A recipe is long, so it only says what is missing. A price says both. */
function isRecipe(costs: Cost[] | undefined): costs is Cost[] {
  return (costs?.length ?? 0) > 3;
}

function Costs({ costs, isWide }: Readonly<{ costs: Cost[]; isWide: boolean }>) {
  const digits = Math.max(0, ...costs.map((cost) => number.format(cost.amount).length));
  return (
    <span className={cn("grid gap-x-8 gap-y-2.5", isWide && isRecipe(costs) && "sm:grid-cols-2")}>
      {costs.map((cost) => (
        <CostLine cost={cost} digits={digits} isShort={isRecipe(costs)} key={cost.name} />
      ))}
    </span>
  );
}

function CostLine({
  cost,
  digits,
  isShort,
}: Readonly<{ cost: Cost; digits: number; isShort: boolean }>) {
  const missing = missingOf(cost);
  return (
    <span className="flex items-center gap-2.5">
      <GamePicture className="size-8 shrink-0" src={cost.picture} />
      <b className="shrink-0 text-xl tabular-nums" style={{ minWidth: `${digits * 0.65}em` }}>
        {number.format(cost.amount)}
      </b>
      <span className="min-w-0 leading-tight">{cost.name}</span>
      {missing === undefined || (isShort && missing === 0) ? null : (
        <span
          className={cn(
            "ms-auto shrink-0 text-sm",
            missing > 0 ? "font-semibold text-warn" : "text-muted-foreground",
          )}
        >
          {missing > 0 ? `${number.format(missing)} to go` : "You have it"}
        </span>
      )}
    </span>
  );
}

function Where({ way }: Readonly<{ way: Way }>) {
  const { by, place } = way;
  const zone = place ? ` in ${place.zone}, X ${place.x}, Y ${place.y}` : "";
  if (by && (way.how === "exchange" || way.how === "gil"))
    return (
      <>
        <b className="text-foreground">{by}</b>
        {zone}
      </>
    );
  const words = describeWay(way);
  return `${words.charAt(0).toUpperCase()}${words.slice(1)}${zone}.`;
}

/** As it continues "You can also". */
function describeWay({ by, how }: Way) {
  switch (how) {
    case "exchange":
      return by ? `trade for it with ${by}` : "trade for it";
    case "gil":
      return by ? `buy it from ${by}` : "buy it for gil";
    case "craft":
      return by ? `craft it as ${by}` : "craft it";
    case "gather":
      return by ? `gather it as ${by}` : "gather it";
    case "duty":
      return by ? `get it in ${by}` : "get it in a duty";
    case "quest":
      return by ? `get it from the quest ${by}` : "get it from a quest";
    case "market":
      return "buy it on the market board";
    case "other":
      return by ? `get it from ${by}` : "get it another way";
  }
  return how satisfies never;
}
