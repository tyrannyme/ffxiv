import assert from "node:assert/strict";
import { test } from "node:test";

import type { Now } from "./game";
import { readProgress } from "./progress";
import { advance, type Run } from "./tracking";
import type { EncounterGuide, GuideSection } from "./types";

const boss = (id: string, name: string, objectiveIndex?: number): GuideSection => ({
  cards: [],
  id,
  kind: "boss",
  name,
  order: 1,
  watch: { enterWhen: [{ names: [name], type: "target" }], objectiveIndex },
});
// The second and third have the same name, as in Toto-Rak.
const guide = {
  sections: [
    boss("a", "Moss Golem", 0),
    boss("b", "Twin"),
    boss("c", "Twin"),
    boss("d", "Quill", 1),
  ],
} as unknown as EncounterGuide;

const start: Run = { bossIndex: -1, completed: false, id: "run", phaseIds: [] };
const now = (name?: string, done: boolean[] = [false, false], completed = false): Now => ({
  at: 0,
  casts: [],
  character: "1",
  duty: {
    completed,
    contentFinderConditionId: 1,
    name: "The duty",
    objectives: done.map((isDone) => ({ completed: isDone, current: 0, required: 1, text: "" })),
    runId: "run",
    timeRemainingSeconds: null,
  },
  job: null,
  level: null,
  target: name ? { castActionId: null, name, nameId: null } : undefined,
});

void test("goes to the boss the player targets, and not back", () => {
  let run = advance(guide, now("Someone else"), start);
  assert.equal(run.bossIndex, -1);
  run = advance(guide, now("moss  golem"), run);
  assert.equal(run.bossIndex, 0);
  run = advance(guide, now("Twin"), run);
  assert.equal(run.bossIndex, 1);
  assert.equal(advance(guide, now("Moss Golem"), run).bossIndex, 1);
});

void test("stays at a boss whose name comes twice", () => {
  const run = advance(guide, now("Twin"), { ...start, bossIndex: 0 });
  assert.equal(advance(guide, now("Twin"), run).bossIndex, 1);
  assert.equal(advance(guide, now("Quill"), run).bossIndex, 3);
});

void test("the game's objectives decide which boss is done", () => {
  const fighting = readProgress(guide, now("Moss Golem").duty!, { ...start, bossIndex: 0 });
  assert.equal(fighting.current, 0);
  const won = readProgress(guide, now(undefined, [true, false]).duty!, { ...start, bossIndex: 0 });
  assert.deepEqual([won.bosses[0].done, won.current, won.bosses[1].reached], [true, 1, false]);
});

void test("a cleared duty has every boss done", () => {
  const cleared = readProgress(guide, now(undefined, [], true).duty!, start);
  assert.ok(cleared.done && cleared.bosses.every((one) => one.done));
});
