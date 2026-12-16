import assert from "node:assert/strict";
import { test } from "node:test";

import { linkItems } from "./items";
import { describeOthers, describeParty, readParties, timeLeft } from "./parties";
import { removeAppLinks } from "./places";

void test("only a party link on its own gets a card", () => {
  const href = "/parties/42";
  const link = { type: "element", tagName: "a", properties: { href } };
  const mark = linkItems({});
  mark({ type: "element", tagName: "p", children: [link] });
  assert.deepEqual(readParties(link.properties.href), { id: "42", isInline: false });
  mark({ type: "element", tagName: "p", children: [link, { type: "text", value: "." }] });
  assert.deepEqual(readParties(link.properties.href), { id: "42", isInline: true });
  for (const path of [href, link.properties.href])
    assert.equal(removeAppLinks(`See [Moon Bay](${path}).`), "See Moon Bay.");
  for (const path of [undefined, "/parties/name", "/parties/42/edit", "/parties/42?x"])
    assert.equal(readParties(path), undefined);
});

void test("counts down in minutes", () => {
  assert.equal(timeLeft(32 * 60_000), "32 minutes left");
  assert.equal(timeLeft(60_000), "1 minute left");
  assert.equal(timeLeft(1), "1 minute left");
});

void test("counts other parties even when none fit", () => {
  assert.equal(describeOthers(1, false), "1 doesn’t fit");
  assert.equal(describeOthers(3, true), "3 more don’t fit");
});

void test("only lists requirements the host gave", () => {
  const party = {
    host: "Pebble of Exampleworld",
    id: "a",
    words: "",
    members: 1,
    size: 8,
    joined: [],
    endsAt: 123,
  };
  assert.equal(describeParty(party), party.host);
  assert.equal(
    describeParty({ ...party, itemLevel: 500, notes: ["Practice"] }),
    "Pebble of Exampleworld · Item level 500 · Practice",
  );
});
