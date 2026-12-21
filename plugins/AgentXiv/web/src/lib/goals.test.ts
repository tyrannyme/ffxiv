import assert from "node:assert/strict";
import { test } from "node:test";

import { describeNow, type Goal, readGoal } from "./goals";
import { removeAppLinks } from "./places";

const goal: Goal = {
  id: "0a1b2c3d",
  name: "Moon Chair",
  parts: [{ name: "Moon Nut", percent: 50, text: "150 of 300" }],
  percent: 50,
};

void test("says the one thing that helps most right now", () => {
  const open = { text: "3 society quests left today" };
  const done = { isDone: true, text: "All roulettes done for today" };
  assert.deepEqual(describeNow({ ...goal, today: [open, done] }), open);
  assert.deepEqual(describeNow({ ...goal, today: [done] }), {
    isDone: true,
    text: "Done for today",
  });
  assert.deepEqual(describeNow({ ...goal, isReady: true }), { text: "You have everything for it" });
  assert.deepEqual(describeNow({ ...goal, isDone: true, today: [open] }), {
    isDone: true,
    text: "It’s yours",
  });
  // Without anything daily, how far it is. Two parts don't fit in a line.
  assert.deepEqual(describeNow(goal), { text: "150 of 300" });
  assert.equal(describeNow({ ...goal, parts: [...goal.parts, ...goal.parts] }), undefined);
});

void test("a goal's address is one of ours or nothing", () => {
  assert.deepEqual(readGoal("/goal/0a1b2c3d"), { id: "0a1b2c3d", isInline: false });
  for (const wrong of [undefined, "/goal/1", "/goal/0a1b2c3d/edit", "/goal/../../etc"])
    assert.equal(readGoal(wrong), undefined);
  assert.equal(removeAppLinks("[Moon Chair](/goal/0a1b2c3d)"), "Moon Chair");
});
