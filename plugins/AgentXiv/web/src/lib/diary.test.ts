import assert from "node:assert/strict";
import { test } from "node:test";

import {
  describeDay,
  describeResult,
  describeTimes,
  describeTitle,
  describeUnder,
  type DiaryLine,
  readDiary,
} from "./diary";

const HOUR = 3_600_000;
const line = (more: Partial<DiaryLine>): DiaryLine => ({
  at: 0,
  kind: "duty",
  name: "Moon Harbor",
  picture: "",
  ...more,
});

void test("a page of the diary is a card only on its own", () => {
  assert.deepEqual(readDiary("/diary/12"), { id: "12", isInline: false });
  assert.deepEqual(readDiary("/diary/12/inline"), { id: "12", isInline: true });
  assert.equal(readDiary("/diary/12/edit"), undefined);
});

void test("a day has the name that the player would give it", () => {
  const now = new Date(2026, 11, 16, 13, 0);
  const name = (day: number, hour: number, hours = 2, month = 11) => {
    const start = new Date(2026, month, day, hour, 10).getTime();
    return describeDay({ end: start + hours * HOUR, start }, now);
  };
  assert.equal(name(16, 9), "This morning");
  assert.equal(name(16, 6, 7), "Today");
  assert.equal(name(15, 20), "Yesterday evening");
  assert.equal(name(15, 23), "Last night");
  // After midnight it is still the night before.
  assert.equal(name(16, 1), "Last night");
  assert.equal(name(15, 1), "Monday night");
  assert.equal(name(11, 14), "Friday afternoon");
  assert.equal(name(12, 10, 9), "Saturday");
  assert.equal(name(3, 20), "The evening of December 3");
});

void test("says how long it was", () => {
  const start = new Date(2026, 11, 15, 20, 10).getTime();
  const times = (minutes: number, isNow = false) =>
    describeTimes({ end: start + minutes * 60_000, isNow, lines: [], start });
  assert.match(times(184), /, 3 hours and 4 minutes$/u);
  assert.match(times(60), /, 1 hour$/u);
  assert.match(times(1, true), / to now, 1 minute$/u);
});

void test("a duty says who it was and how it went", () => {
  const raid = line({ cleared: 1, job: "Dragoon", times: 3, wipedOn: ["Moon Cat"], wipes: 5 });
  assert.equal(describeUnder(raid), "Dragoon, 3 runs, 5 wipes on Moon Cat");
  assert.equal(describeResult(raid), "Cleared");
  assert.equal(describeUnder(line({ job: "Dragoon", wipes: 1 })), "Dragoon, 1 wipe");
  assert.equal(describeResult(line({ cleared: 0, wipes: 1 })), "Not cleared");
  assert.equal(describeResult(line({ cleared: 3, times: 3 })), "Cleared 3 times");
  assert.equal(describeResult(line({ cleared: 2, times: 5 })), "Cleared 2 of 5");
  assert.equal(describeResult(line({ cleared: 0 })), undefined);
  assert.equal(describeResult(line({})), undefined);
});

void test("levels, quests and new things have their own words", () => {
  const level = line({ from: 95, kind: "level", name: "Dragoon", to: 97 });
  assert.equal(describeTitle(level), "Dragoon 95 to 97");
  assert.equal(describeTitle({ ...level, from: 0, to: 80 }), "Dragoon 80");
  assert.equal(describeUnder({ ...level, from: 0 }), "New job");
  const quests = line({ kind: "quest", names: ["One", "Two"], story: true });
  assert.equal(describeTitle(quests), "2 story quests");
  assert.equal(describeUnder(line({ kind: "quest", story: true })), "Story quest");
  assert.equal(describeUnder(line({ kind: "mount" })), "New mount");
});
