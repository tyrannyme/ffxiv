import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { guideSections } from "./authoring";
import { advance, type Run } from "./tracking";
import type { EncounterGuide } from "./types";

/**
 * What players really targeted, as the plugin logged it: seconds after the duty started, and the enemy or nothing.
 * The player has no target for long stretches, and looks at other enemies in the middle of a boss.
 */
type Targets = readonly (readonly [number, string | null])[];

const AMAUROT: Targets = [
  [26.3, "Terminus Pursuer"],
  [26.7, "Terminus Stalker"],
  [27.0, null],
  [27.7, "Terminus Pursuer"],
  [28.1, "Terminus Stalker"],
  [48.6, "Terminus Pursuer"],
  [53.2, null],
  [53.8, "Terminus Pursuer"],
  [64.2, "Terminus Crier"],
  [83.5, null],
  [84.2, "Terminus Crier"],
  [84.9, "Terminus Sprinter"],
  [94.5, null],
  [108.0, "Terminus Crier"],
  [108.5, "Terminus Sprinter"],
  [109.1, "Terminus Pursuer"],
  [131.4, "Terminus Crier"],
  [147.2, "Terminus Pursuer"],
  [154.9, null],
  [155.5, "Terminus Roiler"],
  [157.4, "Terminus Sprinter"],
  [157.5, null],
  [157.9, "Terminus Roiler"],
  [157.9, null],
  [158.5, "Terminus Stalker"],
  [166.0, null],
  [173.5, "The First Beast"],
  [322.2, null],
  [351.4, "Terminus Shadower"],
  [355.2, "Terminus Howler"],
  [374.2, null],
  [376.5, "Terminus Howler"],
  [384.0, "Terminus Roiler"],
  [385.2, "Terminus Shadower"],
  [395.7, null],
  [396.4, "Terminus Shadower"],
  [397.1, "Terminus Shriver"],
  [402.4, "Terminus Flesher"],
  [405.0, null],
  [424.1, "Terminus Beholder"],
  [449.0, null],
  [454.4, "Terminus Beholder"],
  [455.7, null],
  [456.3, "Terminus Detonator"],
  [471.8, "Terminus Flesher"],
  [477.5, "Terminus Shriver"],
  [500.9, null],
  [501.6, "Terminus Flesher"],
  [504.4, null],
  [520.0, "Terminus Bellwether"],
  [543.7, null],
  [544.7, "Terminus Detonator"],
  [561.2, null],
  [561.6, "Terminus Flesher"],
  [568.5, null],
  [568.7, "Terminus Beholder"],
  [577.2, null],
  [577.7, "Terminus Sprinter"],
  [592.8, "Terminus Roiler"],
  [595.7, null],
  [596.2, "Terminus Shriver"],
  [598.9, null],
  [599.5, "Terminus Beholder"],
  [600.5, "Terminus Crier"],
  [608.2, "Terminus Pursuer"],
  [608.9, "Terminus Crier"],
  [610.1, "Terminus Shriver"],
  [614.2, "Terminus Pursuer"],
  [617.2, null],
  [617.8, "Terminus Sprinter"],
  [624.1, "Terminus Flesher"],
  [627.0, null],
  [631.4, "Terminus Bellwether"],
  [642.7, null],
  [667.0, "Terminus Twitcher"],
  [683.4, "Terminus Reaper"],
  [706.7, null],
  [707.8, "Terminus Detonator"],
  [708.9, null],
  [709.5, "Terminus Drainer"],
  [709.7, null],
  [711.2, "Terminus Vanquisher"],
  [737.1, "Terminus Lacerator"],
  [737.2, null],
  [737.8, "Terminus Vanquisher"],
  [738.2, null],
  [744.0, "Terminus Vanquisher"],
  [763.2, "Terminus Reaper"],
  [789.9, null],
  [795.2, "Terminus Vanquisher"],
  [800.2, null],
  [800.8, "Terminus Drainer"],
  [804.7, "Terminus Idolizer"],
  [806.7, "Terminus Drainer"],
  [820.2, null],
  [820.2, "Terminus Idolizer"],
  [843.2, null],
  [887.1, "Therion"],
  [925.3, null],
  [931.9, "Therion"],
  [1067.5, null],
];

const ZURVAN: Targets = [
  [11.9, "Zurvan"],
  [60.2, null],
  [69.5, "Zurvan"],
  [88.9, null],
  [105.2, "Zurvan"],
  [129.9, null],
  [146.4, "Zurvan"],
  [167.0, null],
  [174.5, "Execrated Thew"],
  [186.6, null],
  [187.4, "Execrated Will"],
  [206.4, null],
  [210.4, "Execrated Will"],
  [213.8, "Execrated Wit"],
  [218.5, null],
  [219.0, "Execrated Will"],
  [232.7, null],
  [262.2, "Zurvan"],
  [334.2, null],
];

/** When each boss opened. */
function replay(file: string, targets: Targets) {
  const path = new URL(`../../../guides/${file}.json`, import.meta.url);
  const { guide } = JSON.parse(readFileSync(path, "utf8")) as { guide: EncounterGuide };
  const opened: [number, string][] = [];
  let run: Run = { bossIndex: -1, completed: false, id: "run", phaseIds: [] };
  for (const [at, name] of targets) {
    const target = name ? { castActionId: null, name, nameId: null } : undefined;
    const next = advance(
      guide,
      { at, casts: [], character: "1", job: null, level: null, target },
      run,
    );
    if (next.bossIndex !== run.bossIndex)
      opened.push([at, guideSections(guide, "boss")[next.bossIndex].name]);
    run = next;
  }
  return opened;
}

void test("a dungeon's bosses open when the player first targets them", () => {
  assert.deepEqual(replay("amaurot", AMAUROT), [
    [173.5, "The First Beast"],
    [520, "Terminus Bellwether"],
    [887.1, "Chthonic Riddle: Therion"],
  ]);
});

void test("a trial stays at its boss through adds and the times without a target", () => {
  assert.deepEqual(replay("containment-bay-z1t9", ZURVAN), [[11.9, "Zurvan"]]);
});
