import { useCallback, useEffect, useMemo, useState } from "react";

import { guideSections } from "./authoring";
import type { Now, Objective } from "./game";
import type { Progress } from "./progress";
import type { DutyCatalogEntry, EncounterGuide, GuideSection, PlayerRole } from "./types";
import { briefing, describe, type Mechanic } from "./glance";
import { comingUp, follow, isNews, newPull, type Pull } from "./pull";

export type Stage = "before" | "fight" | "cleared";

export type Fight = {
  duty: DutyCatalogEntry;
  guide: EncounterGuide;
  stage: Stage;
  role?: PlayerRole;
  now?: Now;
  bosses: { id: string; name: string; hidden: boolean; done: boolean; count?: string }[];
  bossIndex: number;
  hidden: boolean;
  bossName: string;
  /** Someone chose what kills. Without that the guide only says what comes first. */
  worded: boolean;
  mechanics: Mechanic[];
  brief: ReturnType<typeof briefing>;
  /** What to know before the first boss: the way there, or what the party agrees on. */
  onTheWay: Mechanic[];
  /** The one thing on screen. */
  main: Mechanic;
  /** It is happening now. Otherwise it's something to keep in mind. */
  hot: boolean;
  /** Why the main mechanic is on screen. */
  label: string;
  cast?: { key: string; startedAt: number; total: number };
  next?: Mechanic;
  nextLabel: string;
  seen: readonly string[];
  /** Where the main mechanic is in the guide, from 1. */
  position: number;
  openBoss: (id: string) => void;
  /** Shows a mechanic by hand. The next cast takes the screen back. */
  show: (id: string) => void;
  step: (by: 1 | -1) => void;
  leave?: () => void;
};

/** What the page remembers of a run. */
type Memory = { runId?: string; pull: Pull; over: readonly string[] };

/** How far the game's own list is, for an objective with more than one step. */
const readCount = (objective?: Objective) =>
  objective?.required && objective.required > 1
    ? `${objective.current ?? 0}/${objective.required}`
    : undefined;

const NOBODY: GuideSection = { id: "", order: 0, kind: "boss", name: "", cards: [] };

export function useFight({
  bossId,
  duty,
  guide,
  isHidden,
  now,
  onOpenBoss,
  progress,
  role,
}: Readonly<{
  bossId?: string;
  duty: DutyCatalogEntry;
  guide: EncounterGuide;
  isHidden: (bossId: string) => boolean;
  now?: Now;
  onOpenBoss: (bossId: string) => void;
  progress?: Progress;
  role?: PlayerRole;
}>): Fight {
  const bosses = useMemo(() => guideSections(guide, "boss"), [guide]);
  const runId = now?.duty?.runId;
  const [memory, setMemory] = useState<Memory>(() => ({ pull: newPull(""), over: [] }));
  const [lookedAt, setLookedAt] = useState<string>();
  const [shown, setShown] = useState<{ id: string; since: number }>();

  // The way to the next boss takes minutes, so when one is dead the page goes on to the next.
  const isOver = (index: number) =>
    Boolean(now) &&
    (progress?.bosses[index]?.done === true || memory.over.includes(bosses[index]?.id));
  const asked = bosses.findIndex((boss) => boss.id === bossId);
  const upcoming = bosses.findIndex((_, index) => index >= asked && !isOver(index));
  const bossIndex = Math.max(
    0,
    asked >= 0 && (lookedAt === bossId || upcoming < 0) ? asked : upcoming,
  );
  const boss = bosses[bossIndex] ?? NOBODY;
  const isDone = isOver(bossIndex) && bossIndex < bosses.length - 1;

  useEffect(() => {
    setMemory((last) => {
      const isSameRun = last.runId === runId;
      const pull = isSameRun && last.pull.bossId === boss.id ? last.pull : newPull(boss.id);
      const over = isSameRun ? last.over : [];
      const next = now ? follow(pull, boss, now) : pull;
      return {
        runId,
        pull: next,
        over: next.down && !over.includes(boss.id) ? [...over, boss.id] : over,
      };
    });
  }, [boss, now, runId]);
  useEffect(() => setShown(undefined), [boss.id]);

  const pull = memory.pull.bossId === boss.id ? memory.pull : newPull(boss.id);
  const { active } = pull;
  // A new cast is more important than what the player was looking at.
  const manual = shown && !(active && active.startedAt > shown.since) ? shown.id : undefined;
  const coming = comingUp(pull);
  const mechanics = useMemo(
    () => boss.cards.map((candidate) => describe(candidate, role)),
    [boss, role],
  );
  const most = mechanics.find((mechanic) => mechanic.deadly) ?? mechanics[0];
  const ended = pull.dead ? pull.seen.at(-1) : pull.endedOn;
  const mainId = manual ?? active?.cardId ?? ended ?? coming ?? most?.id;
  const card = boss.cards.find((candidate) => candidate.id === mainId) ?? boss.cards[0];
  const position = boss.cards.indexOf(card) + 1;
  const hot = !manual && active !== undefined && isNews(active, now?.at ?? 0);

  const phases = boss.watch?.phases ?? [];
  const phase = phases.findIndex((one) => one.id === progress?.phaseIds.at(-1)) + 1;
  const readLabel = () => {
    if (manual) return `${position} of ${boss.cards.length}`;
    if (active) return "Still going";
    if (ended) return pull.dead ? "This was up when you died" : "The last try ended here";
    return coming ? "Next, like last time" : "Keep this in mind";
  };
  const readNext = (): [string | undefined, string] => {
    if (manual) return [boss.cards[position]?.id, "Then"];
    if (pull.alsoId && pull.alsoId !== mainId) return [pull.alsoId, "At the same time"];
    if (coming && coming !== mainId) return [coming, "Next"];
    return [boss.cards.find((one) => one.id !== mainId && !pull.seen.includes(one.id))?.id, "Also"];
  };
  const [nextId, nextLabel] = readNext();

  const step = useCallback(
    (by: 1 | -1) => {
      const id = boss.cards.at((position - 1 + by) % boss.cards.length)?.id;
      if (id) setShown({ id, since: Date.now() });
    },
    [boss, position],
  );
  const show = useCallback((id: string) => setShown({ id, since: Date.now() }), []);
  const openBoss = useCallback(
    (id: string) => {
      setLookedAt(id);
      setShown(undefined);
      onOpenBoss(id);
    },
    [onOpenBoss],
  );

  const onTheWay = useMemo(
    () =>
      guide.sections
        .filter((section) => section.kind !== "boss" && section.kind !== "note")
        .flatMap((section) => section.cards.map((one) => describe(one, role))),
    [guide, role],
  );
  const isFighting = Boolean(now) && !isDone && pull.engaged;
  return {
    duty,
    guide,
    stage: now?.duty?.completed ? "cleared" : isFighting || manual ? "fight" : "before",
    role,
    now,
    bosses: bosses.map(({ id, name }, index) => ({
      id,
      name,
      hidden: isHidden(id),
      done: isOver(index),
      count: readCount(progress?.bosses[index]?.objective),
    })),
    bossIndex,
    hidden: isHidden(boss.id),
    bossName: boss.name,
    worded: boss.cards.some((one) => one.glance),
    mechanics,
    brief: useMemo(() => briefing(boss, role), [boss, role]),
    onTheWay: bossIndex === 0 ? onTheWay : [],
    main: describe(card, role, manual ? undefined : active?.action),
    hot,
    label: hot
      ? (describe(card).name ?? "Now")
      : phase > 0 && phases.length > 1 && !manual
        ? `Phase ${phase} of ${phases.length} · ${readLabel()}`
        : readLabel(),
    cast:
      hot && active.total
        ? {
            key: `${active.cardId}:${active.startedAt}`,
            startedAt: active.startedAt,
            total: active.total,
          }
        : undefined,
    next: mechanics.find((one) => one.id === nextId),
    nextLabel,
    seen: pull.seen,
    position,
    openBoss,
    show,
    step,
    leave: manual ? () => setShown(undefined) : undefined,
  };
}
