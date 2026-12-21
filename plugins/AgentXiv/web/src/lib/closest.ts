import type { Place } from "@/app/place-map";
import type { GoalWish } from "@/app/use-goals";

type Part = { name?: string; picture?: string; have: number; need: number };

/** Something the player nearly has. `Game/Closest/ClosestFinder.cs` measures it in the running game. */
export type Find = {
  id: string;
  name: string;
  kind: string;
  picture?: string;
  percent?: number;
  /** They have it by now. */
  isDone?: boolean;
  /** They can pay for it, and nothing else is in the way. */
  isReady?: boolean;
  /** For a relic, what becomes this one. */
  from?: string;
  /** For an achievement, what to do and what it gives. */
  what?: string;
  gives?: string;
  parts?: Part[];
  /** What has to be done before anybody gives it: "the quest A Pup No Longer". */
  first?: string;
  by?: string;
  place?: Place;
  pin: GoalWish;
};
export type Closest = { found: Find[] };

/** The things that an address in an answer stands for: `/closest/21904.a303`. */
export function readClosest(href: string | undefined) {
  const [, id, inline] = /^\/closest\/(a?\d+(?:\.a?\d+)*)(\/inline)?$/u.exec(href ?? "") ?? [];
  return id ? { id, isInline: inline !== undefined } : undefined;
}

const isNow = ({ isDone, isReady }: Find) => isDone || isReady;

/** In the order of the card. What came true since stands with what can be had now. */
export function groupFinds(found: readonly Find[]) {
  return [
    { label: "You can get these now", finds: found.filter(isNow) },
    { label: "Not far off", finds: found.filter((one) => !isNow(one)) },
  ].filter(({ finds }) => finds.length > 0);
}

const number = new Intl.NumberFormat();

/** "18 Ananta Dreamstaff" once they have it all, and until then how far it is. */
export function describePart({ have, name, need }: Part) {
  const amount = number.format(need);
  return [have >= need && name ? amount : `${number.format(have)} of ${amount}`, name]
    .filter(Boolean)
    .join(" ");
}
