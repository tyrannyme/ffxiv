import assert from "node:assert/strict";
import { test } from "node:test";

import { linkItems } from "./items";
import { removeAppLinks } from "./places";
import { describeStep, describeUnlock, readUnlock, rowsOf, type UnlockStep } from "./unlock";

void test("only a duty, quest or job on its own gets a card", () => {
  for (const kind of ["duty", "quest", "job"]) {
    const href = `/unlock/${kind}/42`;
    const link = { type: "element", tagName: "a", properties: { href } };
    const mark = linkItems({});
    mark({ type: "element", tagName: "p", children: [link] });
    assert.deepEqual(readUnlock(link.properties.href), { kind, id: "42", isInline: false });
    mark({ type: "element", tagName: "p", children: [link, { type: "text", value: "." }] });
    assert.deepEqual(readUnlock(link.properties.href), { kind, id: "42", isInline: true });
    assert.equal(removeAppLinks(`See [Moon Harbor](${href}).`), "See Moon Harbor.");
  }
  for (const href of [undefined, "/unlock/item/42", "/unlock/job/name", "/unlock/duty/42/edit"])
    assert.equal(readUnlock(href), undefined);
});

void test("only the levels and kind the game gave appear under the name", () => {
  assert.equal(
    describeUnlock({ name: "Bay", kind: "Alliance Raid", level: 70, itemLevel: 305 }),
    "Alliance Raid, level 70, item level 305",
  );
  assert.equal(describeUnlock({ name: "Bay", level: 50 }), "level 50");
  assert.equal(describeUnlock({ name: "Bay" }), "");
});

void test("names quests, counts the story and says who to see or what to clear", () => {
  assert.equal(describeStep({ kind: "quest", name: "A Sail" }), "A Sail");
  assert.equal(
    describeStep({ kind: "story", name: "A Sail", count: 142 }),
    "142 main story quests",
  );
  assert.equal(describeStep({ kind: "story", name: "A Sail" }), "1 main story quest");
  assert.equal(describeStep({ kind: "person", name: "Moss" }), "Talk to Moss");
  assert.equal(describeStep({ kind: "machine", name: "Old Terminal" }), "Use the Old Terminal");
  assert.equal(describeStep({ kind: "duty", name: "Bay" }), "Clear Bay");
});

void test("folds the middle and keeps the same rows as earlier quests disappear", () => {
  const steps = Array.from(
    { length: 19 },
    (_, i): UnlockStep => ({ kind: "quest", name: `Step ${i % 8}` }),
  );
  const { rows, hidden } = rowsOf(steps, false);
  assert.equal(hidden, 14);
  assert.deepEqual(
    rows.map((r) => r.number),
    [1, 2, 3, 4, 19],
  );
  assert.equal(rowsOf(steps.slice(0, 8), false).rows.length, 8);
  const all = rowsOf(steps, true).rows.map((r) => r.key);
  assert.equal(new Set(all).size, 19);
  assert.deepEqual(
    rowsOf(steps.slice(1), true).rows.map((r) => r.key),
    all.slice(1),
  );
});
