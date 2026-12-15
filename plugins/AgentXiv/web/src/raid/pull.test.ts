import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { guideSections } from "./authoring";
import type { Cast, Now } from "./game";
import type { EncounterGuide } from "./types";
import { describe } from "./glance";
import { comingUp, findCard, follow, newPull, type Pull } from "./pull";

function readBoss(file: string, index = 0) {
  const path = new URL(`../../../guides/${file}.json`, import.meta.url);
  const { guide } = JSON.parse(readFileSync(path, "utf8")) as { guide: EncounterGuide };
  return guideSections(guide, "boss")[index];
}

const titan = readBoss("the-navel-hard");
const cast = (actionId: number, elapsed: number, total: number, more?: Partial<Cast>): Cast => ({
  action: `Action ${actionId}`,
  actionId,
  elapsed,
  entityId: actionId,
  name: "Titan",
  nameId: 1801,
  total,
  ...more,
});
const moment = (at: number, more: Partial<Now> = {}): Now => ({
  at: at * 1000,
  casts: [],
  character: "1",
  job: null,
  level: null,
  ...more,
});
const target = (name: string, hp = 50) => ({
  castActionId: null,
  hp,
  maxHp: 100,
  name,
  nameId: null,
});
const play = (moments: readonly Now[], from: Pull = newPull(titan.id)) =>
  moments.reduce((pull, now) => follow(pull, titan, now), from);

const LANDSLIDE = 1364;
const GEOCRUSH = 1365;
const landslide = "landslide-leave-line";
const geocrush = "geocrush-inside-ring";

void test("a cast takes the screen without a target, and stays until it has hit", () => {
  const casting = play([moment(1, { casts: [cast(LANDSLIDE, 0.2, 3)] })]);
  assert.equal(casting.active?.cardId, landslide);
  assert.equal(play([moment(5)], casting).active?.cardId, landslide);
  const after = play([moment(5), moment(8)], casting);
  assert.equal(after.active, undefined);
  assert.ok(after.engaged);
});

void test("helpers with the same action are one cast, and the first to end counts", () => {
  const pull = play([
    moment(1, { casts: [cast(LANDSLIDE, 1, 3, { entityId: 7 }), cast(LANDSLIDE, 2, 3)] }),
  ]);
  assert.equal(pull.active?.startedAt, -1000);
  assert.deepEqual(pull.seen, [landslide]);
});

void test("the same cast doesn't start over while it goes on", () => {
  const first = play([moment(1, { casts: [cast(LANDSLIDE, 0.2, 3)] })]);
  const later = play([moment(1.3, { casts: [cast(LANDSLIDE, 0.6, 3)] })], first);
  assert.equal(later.active?.startedAt, first.active?.startedAt);
});

void test("of two casts the more urgent one has the screen, and the other comes back", () => {
  const both = play([moment(1, { casts: [cast(GEOCRUSH, 0, 8), cast(LANDSLIDE, 0, 2)] })]);
  assert.equal(both.active?.cardId, landslide);
  assert.equal(both.alsoId, geocrush);
  const hitting = play([moment(3.2, { casts: [cast(GEOCRUSH, 2.2, 8)] })], both);
  assert.equal(hitting.active?.cardId, landslide);
  const back = play([moment(4.2, { casts: [cast(GEOCRUSH, 3.2, 8)] })], hitting);
  assert.equal(back.active?.cardId, geocrush);
});

void test("full health is a new try only for someone who died, and the last try tells what comes", () => {
  const fought = play([
    moment(1, { target: target("Titan", 90) }),
    moment(2, { casts: [cast(LANDSLIDE, 0, 2)] }),
    moment(8, { casts: [cast(GEOCRUSH, 0, 2)] }),
    moment(16, { target: target("Titan") }),
  ]);
  assert.equal(play([moment(20, { target: target("Titan", 100) })], fought).seen.length, 2);
  const again = play(
    [moment(20, { dead: true }), moment(30), moment(40, { target: target("Titan", 100) })],
    fought,
  );
  assert.equal(again.endedOn, geocrush);
  assert.equal(comingUp(again), landslide);
  const going = play([moment(42, { casts: [cast(LANDSLIDE, 0, 2)] })], again);
  assert.equal(comingUp(going), geocrush);
});

void test("a boss that was nearly dead and stays away is down, and one that jumped off isn't", () => {
  const low = play([moment(1, { target: target("Titan", 2) }), moment(9)]);
  assert.ok(low.down);
  const jumped = play([moment(1, { target: target("Titan", 60) }), moment(90)]);
  assert.ok(!jumped.down && jumped.engaged);
});

void test("an enemy to target can be the mechanic", () => {
  const pull = play([
    moment(1, { target: target("Titan") }),
    moment(9, { target: target("Titan's Heart") }),
  ]);
  assert.equal(pull.active?.cardId, "heart-dps-check");
});

void test("a cast is found by its number, then its cast bar, then the card's own name", () => {
  const wall = readBoss("amdapor-keep", 1);
  assert.equal(findCard(wall, { action: "", actionId: 1046 })?.id, "demon-wall-liquefy-repel");
  assert.equal(
    findCard(wall, { action: "Thunderstorm", actionId: 1 })?.id,
    "demon-wall-thunderstorm",
  );
  const { cards, ...boss } = readBoss("containment-bay-z1t9");
  const zurvan = {
    ...boss,
    cards: cards.map((card) => ({
      ...card,
      castActionIds: undefined,
      castBar: undefined,
      glance: undefined,
    })),
  };
  for (const action of ["Biting Halberd", "Ciclicle"])
    assert.ok(findCard(zurvan, { action, actionId: 1 }), action);
  assert.equal(findCard(zurvan, { action: "Attack", actionId: 1 }), undefined);
});

void test("a card that knows its casts isn't found by others that its words name", () => {
  const card = (mechanicName: string, see: string, castActionIds?: number[]) => ({
    ...readBoss("amdapor-keep", 1).cards[0],
    castActionIds,
    castBar: undefined,
    glance: undefined,
    id: mechanicName,
    mechanicName,
    see,
  });
  const boss = {
    ...readBoss("amdapor-keep", 1),
    cards: [
      card("Galloping Thunder", "Thunder in lines, then Earthquake", [10]),
      card("Dark II / Soul Douse", "A cone", [11]),
      card("Puddles", "Frost Bite leaves ice"),
    ],
  };
  const find = (action: string) => findCard(boss, { action, actionId: 1 })?.id;
  assert.equal(find("Thunder"), undefined);
  assert.equal(find("Earthquake"), undefined);
  assert.equal(find("Galloping Thunder"), "Galloping Thunder");
  assert.equal(find("Soul Douse"), "Dark II / Soul Douse");
  assert.equal(find("Frost Bite"), "Puddles");
});

void test("the cast says which version of a mechanic it is", () => {
  const wall = readBoss("amdapor-keep", 1).cards[0];
  assert.equal(describe(wall, undefined, 1045).do, "Go to a side.");
  assert.equal(describe(wall, undefined, 1046).do, "Go to the middle.");
});

void test("a tank is the tank in the picture", () => {
  const beam = readBoss("the-cloud-of-darkness-chaotic").cards.find((card) =>
    card.id.startsWith("particle-beam"),
  );
  assert.ok(beam);
  const you = (role: "healer" | "tank") =>
    describe(beam, role, 40461).scene?.marks.filter((mark) => mark.kind === "you");
  assert.deepEqual(
    you("tank")?.map((mark) => mark.y),
    [34],
  );
  assert.deepEqual(
    you("healer")?.map((mark) => mark.y),
    [66],
  );
});
