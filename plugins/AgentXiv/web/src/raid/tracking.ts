import { useEffect, useState } from "react";

import { guideSections } from "./authoring";
import type { Now, Target } from "./game";
import type { EncounterGuide, EncounterWatchTrigger, GuideSection } from "./types";

/** How far the player is in this run of a duty. */
export type Run = {
  id: string;
  bossIndex: number;
  phaseIds: string[];
  completed: boolean;
};

const STORAGE_KEY = "agent-xiv:raid-run";

const normalize = (name: string) =>
  name.normalize("NFKC").trim().replace(/\s+/g, " ").toLocaleLowerCase("en");

function matches(trigger: EncounterWatchTrigger, target: Target) {
  if (trigger.type === "cast")
    return target.castActionId !== null && trigger.actionIds.includes(target.castActionId);
  return Boolean(
    (target.nameId && trigger.nameIds?.includes(target.nameId)) ||
    trigger.names?.some((name) => normalize(name) === normalize(target.name)),
  );
}

const starts = (boss: GuideSection, target: Target) =>
  (
    boss.watch?.enterWhen ?? [
      {
        type: "target",
        names: [boss.name],
        nameIds: boss.bossNameId ? [boss.bossNameId] : undefined,
      },
    ]
  ).some((trigger) => matches(trigger, target));

function load(id: string): Run | undefined {
  try {
    const run = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null") as Run | null;
    return run?.id === id ? run : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Follows a run. A boss opens when the player first targets it, and only goes forward, so that looking back at
 * something or another page that the player opened stays as it is.
 */
export function advance(guide: EncounterGuide, now: Now, run: Run): Run {
  if (now.duty?.completed) return run.completed ? run : { ...run, completed: true };
  if (!now.target) return run;
  const { target } = now;
  const bosses = guideSections(guide, "boss");
  // Some duties have the same boss twice.
  const stays = run.bossIndex >= 0 && starts(bosses[run.bossIndex], target);
  const found = stays
    ? -1
    : bosses.findIndex((boss, index) => index > run.bossIndex && starts(boss, target));
  const next = found < 0 ? run : { ...run, bossIndex: found };
  const phase = bosses[next.bossIndex]?.watch?.phases?.find(
    (candidate) =>
      !next.phaseIds.includes(candidate.id) &&
      candidate.enterWhen.some((trigger) => matches(trigger, target)),
  );
  return phase ? { ...next, phaseIds: [...next.phaseIds, phase.id] } : next;
}

export function useRun(
  guide: EncounterGuide | undefined,
  now: Now | undefined,
  onBoss: (bossId: string) => void,
) {
  const [run, setRun] = useState<Run>();
  useEffect(() => {
    const id = now?.duty ? `${now.character}:${now.duty.runId}` : undefined;
    if (!guide || !now || !id) {
      setRun(undefined);
      return;
    }
    const before = load(id) ?? { id, bossIndex: -1, phaseIds: [], completed: false };
    const next = advance(guide, now, before);
    if (next !== before) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    if (next.bossIndex > before.bossIndex) onBoss(guideSections(guide, "boss")[next.bossIndex].id);
    setRun((current) => (JSON.stringify(current) === JSON.stringify(next) ? current : next));
  }, [guide, now, onBoss]);
  return run;
}
