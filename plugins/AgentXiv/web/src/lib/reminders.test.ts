import assert from "node:assert/strict";
import { test } from "node:test";

import { removeAppLinks } from "./places";
import { describeNotice, describeWhen, readReminder, type Reminder } from "./reminders";

const now = new Date(2026, 11, 16, 20, 0);
const seconds = now.getTime() / 1000;
const dragon: Reminder = { id: "0a1b2c3d", kind: "catch", name: "The Ruby Dragon" };

void test("says how long it is until then, and that it is there while it is", () => {
  assert.match(describeWhen({ ...dragon, at: seconds + 90 * 60 }, now), /, in 1 h 30 min$/u);
  assert.match(
    describeWhen({ ...dragon, at: seconds - 60, until: seconds + 600 }, now),
    /^There now, until /u,
  );
  assert.equal(describeWhen({ ...dragon, isOver: true, told: "It was up." }, now), "It was up.");
  // Their own words stand above it already, so the time is what is left to say.
  assert.match(
    describeWhen({ ...dragon, at: seconds - 120, isOver: true, told: dragon.name }, now),
    /, 2 min ago$/u,
  );
  assert.equal(describeWhen(dragon, now), "No time known yet");
});

void test("counts what is about an amount", () => {
  const stones: Reminder = { ...dragon, kind: "items", need: 2000 };
  assert.equal(
    describeWhen({ ...stones, have: 1480 }, now),
    `${(1480).toLocaleString()} of ${(2000).toLocaleString()}`,
  );
  assert.equal(describeWhen(stones, now), `When you have ${(2000).toLocaleString()}`);
  assert.equal(
    describeWhen({ ...stones, have: 84, kind: "level", need: 90 }, now),
    "Level 84 of 90",
  );
});

void test("says when the player hears about it only if that isn't then", () => {
  assert.equal(describeNotice(dragon), undefined);
  assert.equal(describeNotice({ ...dragon, minutesBefore: 5 }), "You’ll hear it 5 min before");
  assert.equal(
    describeNotice({ ...dragon, everyTime: true, minutesBefore: 5 }),
    "Every time, 5 min before",
  );
  assert.equal(describeNotice({ ...dragon, everyTime: true, isOver: true }), undefined);
});

void test("a reminder's address is one of ours or nothing", () => {
  assert.deepEqual(readReminder("/reminder/0a1b2c3d"), { id: "0a1b2c3d", isInline: false });
  for (const wrong of [undefined, "/reminder/1", "/reminder/0a1b2c3d/x"])
    assert.equal(readReminder(wrong), undefined);
  assert.equal(removeAppLinks("[The dragon](/reminder/0a1b2c3d)"), "The dragon");
});
