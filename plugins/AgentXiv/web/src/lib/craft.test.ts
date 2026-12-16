import assert from "node:assert/strict";
import { test } from "node:test";

import { type Craft, craftAddress, type CraftLine, describeMoney, stepsOf } from "./craft";

const line = (id: number, how: CraftLine["how"]): CraftLine => ({
  have: 0,
  how,
  id,
  missing: how === "have" ? 0 : 1,
  name: `Part ${id}`,
  need: 1,
});
const chair: Craft = {
  amount: 1,
  id: 100,
  job: "Carpenter",
  level: 50,
  lines: [line(1, "market")],
  name: "Moon Chair",
  picture: "",
};

void test("sorts what is left by what the player does, and makes the deepest part first", () => {
  const steps = stepsOf([
    line(1, "craft"),
    line(2, "have"),
    line(3, "merchant"),
    line(4, "craft"),
    line(5, "market"),
  ]);
  assert.deepEqual(
    steps.map(({ lines, title }) => [title, lines.map(({ id }) => id)]),
    [
      ["Buy", [3, 5]],
      ["Craft first", [4, 1]],
    ],
  );
});

void test("says what it costs and brings", () => {
  const sells = { each: 2000, perDay: 3.2 };
  assert.equal(
    describeMoney({ ...chair, cost: 1500, sells }),
    "1,500 gil to finish. Sells for 2,000, about 3 a day.",
  );
  assert.equal(
    describeMoney({ ...chair, cost: 0, lines: [line(1, "have")], makes: 3, sells }),
    "You have everything. They sell for 2,000 each, about 3 a day.",
  );
  assert.equal(describeMoney(chair), "Some prices are missing.");
});

void test("asks again with what the player chose", () => {
  assert.equal(craftAddress("100", 2, {}), "/api/craft/100?amount=2");
  assert.equal(
    craftAddress("100", 1, { 5: "craft", 6: "buy", 7: "craft" }),
    "/api/craft/100?amount=1&buy=6&craft=5%2C7",
  );
});
