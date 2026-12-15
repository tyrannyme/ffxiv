import assert from "node:assert/strict";
import { test } from "node:test";

import { describeSets, type Plan, type PlanItem, readChosen, toggle } from "./plan";

const item = (...sets: string[]): PlanItem => ({ id: "", name: "", picture: "", sets });

void test("one more only goes when there is room, and what makes room counts", () => {
  const items = (...ids: string[]) => ids.map((id) => ({ ...item(), id }));
  const plan: Plan = {
    free: 1,
    groups: [
      { items: items("a", "b"), kind: "goes" },
      { items: items("dye"), kind: "makesRoom" },
      { items: items("c"), kind: "noRoom" },
    ],
    id: "",
    to: "Saddlebag",
  };
  const all = new Set(["a", "b", "dye"]);
  assert.equal(readChosen(plan, all).room, 0);
  assert.deepEqual(toggle(plan, all, "a"), new Set(["b", "dye"]));
  assert.deepEqual(toggle(plan, new Set(["b", "dye"]), "c"), new Set(["b", "c", "dye"]));
  assert.equal(toggle(plan, all, "c"), undefined);
  assert.equal(toggle(plan, all, "dye"), undefined);
});

void test("names each gear set that loses a piece once", () => {
  assert.equal(describeSets([], "Saddlebag"), undefined);
  assert.equal(
    describeSets([item("Moon PLD"), item("Moon PLD", "Tide WAR")], "Saddlebag"),
    "Moon PLD and Tide WAR can’t reach into the saddlebag, so take them out before you use those sets.",
  );
});
