import assert from "node:assert/strict";
import { test } from "node:test";

import { formatTimeLeft, readOccasion, readTime } from "./time-left";

const now = new Date("2026-03-02T12:00:00Z");
const after = (minutes: number) => new Date(now.getTime() + minutes * 60_000);

void test("time left says at most two things", () => {
  assert.equal(formatTimeLeft(after(55), now), "in 55 min");
  assert.equal(formatTimeLeft(after(190), now), "in 3 h 10 min");
  assert.equal(formatTimeLeft(after(180), now), "in 3 h");
  assert.equal(formatTimeLeft(after(24 * 60 + 5), now), "in 1 day");
  assert.equal(formatTimeLeft(after(2 * 24 * 60 + 20 * 60 + 7), now), "in 2 days 20 h");
});

void test("an answer that is read later says how long ago it was", () => {
  assert.equal(formatTimeLeft(after(0.5), now), "in 1 min");
  assert.equal(formatTimeLeft(after(-0.5), now), "now");
  assert.equal(formatTimeLeft(after(-65), now), "1 h 5 min ago");
});

void test("only a link to a time is one", () => {
  assert.equal(readTime("/time/1772452800")?.toISOString(), now.toISOString());
  for (const href of [
    undefined,
    "/time/",
    "/time/12",
    "/time/1772452800/x",
    "https://x.example/time/1772452800",
  ])
    assert.equal(readTime(href), undefined);
});

void test("the words of a link say more than the moment", () => {
  assert.equal(readOccasion("08:00 weekly reset"), "weekly reset");
  assert.equal(readOccasion("Weekly reset on Tuesday at 8:00 am"), "Weekly reset");
  assert.equal(readOccasion("Fashion Report (Friday 08:00)"), "Fashion Report");
  for (const words of [
    "15:00",
    "today 15:00",
    "Friday, 3 pm",
    "15:00, in 1 h 45 min",
    "March 2, 15:00",
    "",
  ])
    assert.equal(readOccasion(words), undefined);
});
