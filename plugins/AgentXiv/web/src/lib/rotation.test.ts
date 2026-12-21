import assert from "node:assert/strict";
import { test } from "node:test";

import { removeAppLinks } from "./places";
import { describeTiming, layOut, readRotation, type Rotation, shortenName } from "./rotation";

const things: Rotation["things"] = {
  "1": { does: "Hops.", name: "Big Hop", recast: 2.5 },
  "2": { does: "Hops higher.", isAbility: true, name: "Moonlight", recast: 60 },
  i3: { isAbility: true, name: "Grade 4 Gemdraught of Strength" },
};

void test("a rotation has a number of its own in an address", () => {
  assert.deepEqual(readRotation("/rotation/0a1b2c3d4e"), { id: "0a1b2c3d4e", isInline: false });
  assert.equal(readRotation("/rotation/0a1b2c3d4e/inline")?.isInline, true);
  assert.equal(readRotation("/rotation/../../x"), undefined);
  assert.equal(readRotation("/rotation/0a1b2c3d4"), undefined);
  assert.equal(removeAppLinks("[Opener](/rotation/0a1b2c3d4e)"), "Opener");
});

void test("the pull comes after the last step that is before it", () => {
  const steps = [{ before: 14, thing: "2" }, { before: 1.5, thing: "i3" }, { thing: "1" }];
  const { hasAbilities, pull, row } = layOut({ name: "Opener", steps }, things);
  assert.deepEqual([hasAbilities, pull], [true, 2]);
  assert.deepEqual(
    row.map(({ before }) => before),
    ["-14 s", "-1.5 s", undefined],
  );
});

void test("the middle of a fight has no pull, and a choice is only a name", () => {
  const { hasAbilities, pull, row } = layOut(
    { name: "Filler", repeats: true, steps: [{ thing: "1" }, { any: "Filler" }] },
    things,
  );
  assert.deepEqual([hasAbilities, pull], [false, 0]);
  assert.deepEqual([row[1].isChoice, row[1].name], [true, "Filler"]);
});

void test("says what is worth knowing about when a skill is back", () => {
  assert.equal(describeTiming(things["2"]), "Between two others, every 60 s");
  assert.equal(describeTiming({ ...things["1"], cast: 1.5 }), "1.5 s cast");
  assert.equal(describeTiming(things.i3), "");
  assert.equal(shortenName(things.i3.name), "Gemdraught of Strength");
});
