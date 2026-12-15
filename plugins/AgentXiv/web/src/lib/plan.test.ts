import assert from "node:assert/strict";
import { test } from "node:test";

import { describeSets, type PlanItem, toggle } from "./plan";

const item = (...sets: string[]): PlanItem => ({ id: "", name: "", picture: "", sets });

void test("one more only goes when there is room", () => {
  assert.deepEqual(toggle(new Set(["a", "b"]), "a", 2), new Set(["b"]));
  assert.deepEqual(toggle(new Set(["b"]), "c", 2), new Set(["b", "c"]));
  assert.equal(toggle(new Set(["a", "b"]), "c", 2), undefined);
});

void test("names each gear set that loses a piece once", () => {
  assert.equal(describeSets([], "Saddlebag"), undefined);
  assert.equal(
    describeSets([item("Moon PLD"), item("Moon PLD", "Tide WAR")], "Saddlebag"),
    "Moon PLD and Tide WAR can’t reach into the saddlebag, so take them out before you use those sets.",
  );
});
