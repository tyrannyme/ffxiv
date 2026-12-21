import assert from "node:assert/strict";
import { test } from "node:test";

import { describeDuty, describeQueue, describeSettings, formatWait, readDuty } from "./duty";
import { linkItems } from "./items";
import type { Node } from "./link-phrases";
import { removeAppLinks } from "./places";

void test("only something to queue for on its own gets a card", () => {
  const link: Node = {
    children: [{ type: "text", value: "Moon Vault" }],
    properties: { href: "/duty/825-PCT" },
    tagName: "a",
    type: "element",
  };
  const mark = linkItems({});
  mark({ type: "element", tagName: "p", children: [link] });
  assert.deepEqual(readDuty(link.properties?.href as string), { id: "825-PCT", isInline: false });
  mark({ type: "element", tagName: "p", children: [{ type: "text", value: "Try " }, link] });
  assert.equal(readDuty(link.properties?.href as string)?.isInline, true);
});

void test("knows a roulette and a few duties at once, and nothing else", () => {
  for (const id of ["4", "4.5.6", "r1", "r15-WAR", "1.2.3.4.5"]) {
    assert.equal(readDuty(`/duty/${id}`)?.id, id);
    assert.equal(removeAppLinks(`Try [Moon Vault](/duty/${id}).`), "Try Moon Vault.");
  }
  for (const wrong of ["", "r", "1.2.3.4.5.6", "4-pct", "4/join", "r1.2", "1..2"])
    assert.equal(readDuty(`/duty/${wrong}`), undefined);
});

void test("says what is in the way of going in as usual", () => {
  assert.equal(describeSettings(undefined), undefined);
  assert.equal(
    describeSettings(["Unrestricted Party"]),
    "Unrestricted Party is on in your Duty Finder, so you’d go in with your own party and nobody else.",
  );
  assert.equal(
    describeSettings(["Minimum IL", "Silence Echo"]),
    "Minimum IL and Silence Echo are on in your Duty Finder.",
  );
  assert.equal(describeDuty({ kind: "Dungeon", level: 15 }), "Dungeon, level 15");
});

void test("says how the queue is doing", () => {
  const queue = { isThis: true, names: ["Moon Vault"], step: "waiting" } as const;
  assert.equal(describeQueue({ ...queue, names: [...queue.names] }), "You’re in the queue");
  assert.equal(
    describeQueue({ isThis: false, names: ["Moon Vault", "Toad Keep"], step: "waiting" }),
    "You’re in the queue for Moon Vault and Toad Keep.",
  );
  assert.match(describeQueue({ isThis: false, names: [], step: "ready" }), /Commence/u);
  assert.equal(formatWait(9), "0:09");
  assert.equal(formatWait(754.6), "12:34");
  assert.equal(formatWait(3_725), "1:02:05");
});
