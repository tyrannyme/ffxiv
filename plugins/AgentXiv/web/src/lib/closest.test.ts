import assert from "node:assert/strict";
import { test } from "node:test";

import { describePart, type Find, groupFinds, readClosest } from "./closest";
import { removeAppLinks } from "./places";

const horn: Find = { id: "9001", kind: "mount", name: "Moon Horn", pin: { item: 9001 } };

void test("what can be had now stands apart from what can't", () => {
  const ready = { ...horn, isReady: true };
  const far = { ...horn, id: "a7", percent: 80 };
  assert.deepEqual(
    groupFinds([far, ready]).map(({ finds, label }) => [label, finds.map(({ id }) => id)]),
    [
      ["You can get these now", ["9001"]],
      ["Not far off", ["a7"]],
    ],
  );
  assert.equal(groupFinds([far]).length, 1);
  assert.deepEqual(groupFinds([]), []);
});

void test("says how far a price is, and only the price once it is there", () => {
  assert.equal(describePart({ have: 12, name: "Moon Nut", need: 18 }), "12 of 18 Moon Nut");
  assert.equal(describePart({ have: 40, name: "Moon Nut", need: 18 }), "18 Moon Nut");
  // An achievement counts something without a name.
  assert.equal(describePart({ have: 100, need: 100 }), "100 of 100");
});

void test("the address of what is closest is numbers or nothing", () => {
  assert.deepEqual(readClosest("/closest/9001.a7"), { id: "9001.a7", isInline: false });
  for (const wrong of [undefined, "/closest/", "/closest/9001.", "/closest/b7", "/closest/../x"])
    assert.equal(readClosest(wrong), undefined);
  assert.equal(removeAppLinks("[Closest](/closest/9001.a7)"), "Closest");
});
