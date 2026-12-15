import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { briefing } from "./glance";
import type { EncounterGuide, GuideCard } from "./types";

/**
 * The most that fits. An order that is longer breaks into a second line on the Poster and pushes the rest off the
 * page. The other two are what the Sign has room for on a phone, below a picture.
 */
const MOST = { do: 40, see: 60, say: 160 };
const MOST_DEADLY = 3;

const folder = new URL("../../../guides/", import.meta.url);
const bosses = readdirSync(folder)
  .filter((file) => file.endsWith(".json"))
  .flatMap((file) => {
    const { guide } = JSON.parse(readFileSync(new URL(file, folder), "utf8")) as {
      guide: EncounterGuide;
    };
    return guide.sections.map((section) => ({ ...section, name: `${file}: ${section.name}` }));
  })
  .filter((section) => section.cards.some((card) => card.glance));

type Said = { do: string; say: string; see?: string };

function readWords({ glance, id }: GuideCard) {
  if (!glance) return [];
  const versions: Said[] = [glance, ...(glance.cases ?? [])].flatMap((version) => [
    version,
    ...Object.values(version.roles ?? {}),
  ]);
  return versions.flatMap((said) =>
    (["see", "do", "say"] as const).map((field) => ({ field, id, text: said[field] ?? "." })),
  );
}

void test("every sentence of a guide fits on the Sign and the Poster", () => {
  const long = bosses.flatMap((section) =>
    section.cards
      .flatMap(readWords)
      .filter(({ field, text }) => text.length > MOST[field])
      .map(
        ({ field, id, text }) =>
          `${section.name}, ${id}: "${field}" has ${text.length} characters and at most ${MOST[field]} fit. ${text}`,
      ),
  );
  assert.deepEqual(long, []);
});

void test("a cast is on one card of its boss, because only the first one is shown", () => {
  const twice = bosses.flatMap((section) => {
    const casts = section.cards.flatMap((card) =>
      "castActionIds" in card ? (card.castActionIds ?? []) : [],
    );
    return casts
      .filter((cast, index) => casts.indexOf(cast) !== index)
      .map((cast) => `${section.name}: ${cast}`);
  });
  assert.deepEqual(twice, []);
});

void test("every sentence is one, and an order isn't two", () => {
  const odd = bosses.flatMap((section) =>
    section.cards
      .flatMap(readWords)
      .filter(({ field, text }) => !/[.!?]$/u.test(text) || (field === "do" && /[;·—]/u.test(text)))
      .map(({ field, id, text }) => `${section.name}, ${id}, "${field}": ${text}`),
  );
  assert.deepEqual(odd, []);
});

void test("a boss has words for all of its cards, and few that kill", () => {
  const wrong = bosses.flatMap((section) => {
    const missing = section.cards.filter((card) => !card.glance).map((card) => card.id);
    const deadly = section.cards.filter((card) => card.glance?.deadly).length;
    return [
      ...missing.map((id) => `${section.name}, ${id} has no "glance"`),
      ...(deadly > MOST_DEADLY ? [`${section.name} has ${deadly} that kill`] : []),
    ];
  });
  assert.deepEqual(wrong, []);
});

void test("the Poster has something for every boss and role", () => {
  const empty = bosses.filter((section) =>
    ([undefined, "tank", "healer", "melee", "ranged", "caster"] as const).some((role) => {
      const { main, mine } = briefing(section, role);
      return main.length + mine.length === 0;
    }),
  );
  assert.deepEqual(
    empty.map((section) => section.name),
    [],
  );
});
