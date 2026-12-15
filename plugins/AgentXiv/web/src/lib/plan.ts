export type PlanItem = {
  id: string;
  name: string;
  picture: string;
  hq?: boolean;
  itemLevel?: number;
  /** A few words on why it's in its group. */
  reason?: string;
  /** The numbers behind that. */
  detail?: string;
  /** The gear sets that won't find it where it goes. */
  sets?: string[];
};
export type PlanGroup = { kind: "goes" | "noRoom" | "unsure"; items: PlanItem[] };
/** What the AI would like to move, from `/api/inventory/plans/…`. Nothing has moved yet. */
export type Plan = {
  id: string;
  to: string;
  /** How many fit in there. */
  free: number;
  groups: (PlanGroup | { kind: "stays"; count: number })[];
  /** Why it can't be done now. */
  problem?: string;
  /** What it became once the player had said yes. */
  change?: string;
};

export const groupsOf = (plan: Plan) =>
  plan.groups.filter((group): group is PlanGroup => group.kind !== "stays");

/** Takes one out or adds it, or says that there is no room for it. */
export function toggle(chosen: ReadonlySet<string>, id: string, free: number) {
  const next = new Set(chosen);
  if (next.delete(id)) return next;
  return next.size < free ? next.add(id) : undefined;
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
