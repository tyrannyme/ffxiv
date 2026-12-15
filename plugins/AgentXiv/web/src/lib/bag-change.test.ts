import assert from "node:assert/strict";
import { test } from "node:test";

import { type BagChange, type BagItem, describeChange, placePages } from "./bag-change";

const spot = (x: number, page = 0) => ({ amount: 1, page, x, y: 0 });
const item = (from: number, to: number, more: Partial<BagItem> = {}): BagItem => ({
  after: spot(to),
  before: spot(from),
  name: "Potion",
  picture: "",
  ...more,
});
const change = (items: BagItem[], joined = 0): BagChange => ({
  id: "1",
  items,
  joined,
  pages: [{ columns: 10, rows: 14 }],
  putBack: { count: 1 },
});

void test("what only made room is counted apart, and what stayed isn't counted", () => {
  assert.deepEqual(
    describeChange(change([item(0, 5), item(5, 0, { madeRoom: true }), item(3, 3)])),
    {
      more: "1 other made room.",
      title: "1 thing moved",
    },
  );
});

void test("a stack that went onto another one isn't counted twice", () => {
  assert.deepEqual(
    describeChange(change([item(0, 5), item(1, 6), item(2, 5, { joined: true })], 1)),
    { more: "1 stack went onto another one.", title: "2 things moved" },
  );
});

void test("pages stand next to each other as far as there is room", () => {
  const bags = { columns: 10, rows: 14 };
  const saddlebag = { columns: 10, name: "Saddlebag", rows: 7 };
  assert.deepEqual(placePages([bags, saddlebag], 21), {
    columns: 21,
    pages: [
      { ...bags, left: 0, top: 0 },
      { ...saddlebag, left: 11, top: 1 },
    ],
    rows: 14,
  });
  assert.deepEqual(placePages([bags, saddlebag], 10), {
    columns: 10,
    pages: [
      { ...bags, left: 0, top: 0 },
      { ...saddlebag, left: 0, top: 15.5 },
    ],
    rows: 22.5,
  });
});
