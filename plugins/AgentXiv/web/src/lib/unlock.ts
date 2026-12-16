import type { Place } from "@/app/place-map";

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
