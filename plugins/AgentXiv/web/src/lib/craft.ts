import type { Place } from "@/app/place-map";

export type CraftLine = {
  id: number;
  name: string;
  picture?: string;
  need: number;
  have: number;
  saddlebag?: number;
  missing: number;
  /** What retainers have of it, which isn't counted: "12 with the retainer Pebble". */
  elsewhere?: string;
  /** What it goes into, when that is another part. */
  for?: string;
  how: "have" | "merchant" | "market" | "craft" | "gather" | "other";
  cost?: number;
  /** What buying and making the missing ones costs. */
  buy?: number;
  craft?: number;
  canCraft?: boolean;
  /** The job and level that make it. */
  crafter?: string;
  /** Why the player can't make it. */
  blocked?: string;
  /** The merchant. */
  by?: string;
  place?: Place;
  gather?: string;
};

export type Craft = {
  id: number;
  name: string;
  picture: string;
  amount: number;
  makes?: number;
  job: string;
  level: number;
  blocked?: string;
  /** Unknown when a price is missing. */
  cost?: number;
  sells?: { each: number; perDay: number; highQuality?: boolean };
  lines: CraftLine[];
  note?: string;
};

export type CraftChoices = Readonly<Record<number, "buy" | "craft">>;

const STEPS = [
  { hows: ["market", "merchant"], title: "Buy" },
  { hows: ["gather"], title: "Gather" },
  { hows: ["other"], title: "Find" },
  { hows: ["craft"], title: "Craft first" },
] as const;

/** What is left to do, in the order the player does it. What goes into another part is made before that part. */
export function stepsOf(lines: readonly CraftLine[]) {
  return STEPS.map(({ hows, title }) => {
    const found = lines.filter((line) => (hows as readonly string[]).includes(line.how));
    return { lines: title === "Craft first" ? found.toReversed() : found, title };
  }).filter((step) => step.lines.length > 0);
}

/** The address of a plan, with what the player chose on its card. */
export function craftAddress(id: string, amount: number, choices: CraftChoices) {
  const query = new URLSearchParams({ amount: `${amount}` });
  for (const way of ["buy", "craft"] as const) {
    const chosen = Object.keys(choices).filter((item) => choices[Number(item)] === way);
    if (chosen.length > 0) query.set(way, chosen.join(","));
  }
  return `/api/craft/${id}?${query}`;
}

const number = new Intl.NumberFormat();

/** What it costs and brings, in a sentence. */
export function describeMoney({ amount, cost, lines, makes = 1, sells }: Craft) {
  const isReady = lines.every((line) => line.how === "have");
  // One craft can give more than the player asked for.
  const count = Math.ceil(amount / makes) * makes;
  const price = isReady
    ? "You have everything."
    : cost === undefined
      ? "Some prices are missing."
      : cost === 0
        ? "Nothing to buy."
        : `${number.format(cost)} gil to finish.`;
  if (!sells) return price;
  const each = number.format(sells.each);
  const sale = count > 1 ? `They sell for ${each} each` : `Sells for ${each}`;
  return `${price} ${sale}${sells.highQuality ? " in high quality" : ""}, ${describePace(sells.perDay)}.`;
}

function describePace(perDay: number) {
  if (perDay >= 1.5) return `about ${number.format(Math.round(perDay))} a day`;
  if (perDay >= 0.75) return "about one a day";
  if (perDay >= 0.2) return "about one every few days";
  return perDay >= 0.1 ? "about one a week" : "but hardly anyone buys it";
}
