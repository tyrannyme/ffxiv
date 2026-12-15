export type PlanItem = {
  id: string;
  name: string;
  picture: string;
  hq?: boolean;
  amount?: number;
  itemLevel?: number;
  /** A few words on why it's in its group. */
  reason?: string;
  /** The numbers behind that. */
  detail?: string;
  /** The gear sets that won't find it where it goes. */
  sets?: string[];
};
/** `makesRoom` goes the other way, out of a place that is too full. */
export type PlanGroup = { kind: "goes" | "makesRoom" | "noRoom" | "unsure"; items: PlanItem[] };
/** What the AI would like to move, from `/api/inventory/plans/…`. Nothing has moved yet. */
export type Plan = {
  id: string;
  to: string;
  /** How many fit in there now. */
  free: number;
  groups: (PlanGroup | { kind: "stays"; count: number })[];
  /** Why it can't be done now. */
  problem?: string;
  /** What it became once the player had said yes. */
  change?: string;
};

export const groupsOf = (plan: Plan) =>
  plan.groups.filter((group): group is PlanGroup => group.kind !== "stays");

/** What goes there, what makes room for it, and how many more fit. */
export function readChosen(plan: Plan, chosen: ReadonlySet<string>) {
  const lit = (isWanted: (group: PlanGroup) => boolean) =>
    groupsOf(plan)
      .filter(isWanted)
      .flatMap((group) => group.items)
      .filter((item) => chosen.has(item.id));
  const makesRoom = lit((group) => group.kind === "makesRoom");
  const going = lit((group) => group.kind !== "makesRoom");
  return { going, makesRoom, room: plan.free + makesRoom.length - going.length };
}

/** Takes one out or adds it, or says that there is no room for it. */
export function toggle(plan: Plan, chosen: ReadonlySet<string>, id: string) {
  const next = new Set(chosen);
  if (!next.delete(id)) next.add(id);
  return readChosen(plan, next).room < 0 ? undefined : next;
}

const list = new Intl.ListFormat("en", { type: "conjunction" });

/** The gear sets that lose a piece, as the player reads it. */
export function describeSets(items: readonly PlanItem[], to: string) {
  const sets = [...new Set(items.flatMap((item) => item.sets ?? []))];
  if (sets.length === 0) return undefined;
  const place = to.toLowerCase();
  if (sets.length > 4) return `${sets.length} of your gear sets can’t reach into the ${place}.`;
  return `${list.format(sets)} can’t reach into the ${place}, so take ${items.length === 1 ? "it" : "them"} out before you use ${sets.length === 1 ? "that set" : "those sets"}.`;
}
