import type { Place } from "@/app/place-map";
import { gatherList } from "./gather-list";
import type { Node } from "./link-phrases";

export type UnlockStep = {
  kind: "quest" | "story" | "duty" | "person" | "machine";
  name: string;
  count?: number;
  isStarted?: true;
  needs?: string;
  person?: string;
  place?: Place;
};

export type Unlock = {
  name: string;
  kind?: string;
  picture?: string;
  level?: number;
  itemLevel?: number;
  isOpen?: true;
  needs?: { title: string; note?: string; isDone: boolean }[];
  steps?: UnlockStep[];
};

export function readUnlock(href: string | undefined) {
  const [, kind, id, inline] =
    /^\/unlock\/(duty|quest|job)\/(\d+)(\/inline)?$/u.exec(href ?? "") ?? [];
  return kind && id ? { kind, id, isInline: inline !== undefined } : undefined;
}

/** Several things to unlock, which the page puts behind one link: `/unlocks/quest/12,duty/34`. */
export function readUnlocks(href: string | undefined) {
  const [, list] =
    /^\/unlocks\/((?:duty|quest|job)\/\d+(?:,(?:duty|quest|job)\/\d+)*)$/u.exec(href ?? "") ?? [];
  return list?.split(",");
}

/** Makes one link of a list in which every item is something to unlock. */
export function gatherUnlocks(node: Node) {
  return gatherList(
    node,
    (href) => {
      const unlock = readUnlock(href);
      return unlock && `${unlock.kind}/${unlock.id}`;
    },
    (ids) => `/unlocks/${ids.join(",")}`,
  );
}

const LONE_UNLOCK = /^([ \t]*\[[^\]\n]+\]\(\/unlock)(\/(?:duty|quest|job)\/\d+\)[ \t]*)$/gmu;

/** One thing to unlock gets a large card. Several of those are a long way to scroll, so then each becomes a row. */
export function foldUnlocks(markdown: string) {
  return (markdown.match(LONE_UNLOCK)?.length ?? 0) > 1
    ? markdown.replace(LONE_UNLOCK, "$1s$2")
    : markdown;
}

/** How far it is, in one number. */
export function describeLeft({ steps = [] }: Unlock) {
  const count = steps.reduce((sum, step) => sum + (step.count ?? 1), 0);
  const word = steps.every(({ kind }) => kind === "quest" || kind === "story") ? "quest" : "step";
  return { count, label: `${word}${count === 1 ? "" : "s"} left` };
}

/** What to do first. A level comes before the quest that needs it. */
export function describeNext({ needs, steps }: Unlock) {
  const need = needs?.find(({ isDone }) => !isDone);
  if (need) return { label: "First", name: need.title, note: need.note };
  const step = steps?.[0];
  if (!step) return undefined;
  return {
    label: step.isStarted ? "In your journal" : "Next",
    name: step.kind === "story" ? step.name : describeStep(step),
    note: [step.kind === "person" ? undefined : step.person, step.place?.zone]
      .filter(Boolean)
      .join(" in "),
  };
}

export function describeUnlock({ kind, level, itemLevel }: Unlock) {
  return [kind, level && `level ${level}`, itemLevel && `item level ${itemLevel}`]
    .filter(Boolean)
    .join(", ");
}

export function describeStep({ kind, name, count }: UnlockStep) {
  if (kind === "story")
    return count && count > 1 ? `${count} main story quests` : "1 main story quest";
  if (kind === "duty") return `Clear ${name}`;
  if (kind === "person") return `Talk to ${name}`;
  if (kind === "machine") return `Use the ${name}`;
  return name;
}

/** Keep the last step in sight. Count repeated names from the end as completed steps disappear from the front. */
export function rowsOf(steps: UnlockStep[], expanded: boolean) {
  const foldAfter = steps.length > 8 ? 4 : undefined;
  const hidden = foldAfter && !expanded ? steps.length - foldAfter - 1 : 0;
  const seen = new Map<string, number>();
  const rows = steps.toReversed().map((step, index) => {
    // The next quest changes as the player goes through the story.
    const name = step.kind === "story" ? step.kind : `${step.kind}/${step.name}`;
    const repeats = seen.get(name) ?? 0;
    seen.set(name, repeats + 1);
    return { key: `${name}/${repeats}`, number: steps.length - index, step };
  });
  return {
    foldAfter,
    hidden,
    rows: rows.filter((_, index) => index === 0 || index > hidden).toReversed(),
  };
}
