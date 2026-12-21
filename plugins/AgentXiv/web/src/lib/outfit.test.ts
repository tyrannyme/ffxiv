import assert from "node:assert/strict";
import { test } from "node:test";

import { linkItems } from "./items";
import type { Node } from "./link-phrases";
import { describePress, findOnePlace, readOutfit } from "./outfit";
import { removeAppLinks } from "./places";

const piece = (where?: string) => ({ id: 1, isMissing: !where, name: "Hat", picture: "", where });

void test("only an outfit on its own gets a card", () => {
  const href = "/outfit/3228-6-12.12035";
  const link: Node = {
    children: [{ type: "text", value: "Haunted librarian" }],
    properties: { href },
    tagName: "a",
    type: "element",
  };
  const mark = linkItems({});
  mark({ type: "element", tagName: "p", children: [link] });
  assert.deepEqual(readOutfit(link.properties?.href as string), {
    id: "3228-6-12.12035",
    isInline: false,
  });
  mark({ type: "element", tagName: "p", children: [{ type: "text", value: "In " }, link] });
  assert.equal(readOutfit(link.properties?.href as string)?.isInline, true);
  assert.equal(removeAppLinks(`[Haunted librarian](${href})`), "Haunted librarian");
  for (const wrong of [undefined, "/outfit/", "/outfit/1-2-3-4", "/outfit/1..2", "/outfit/a"])
    assert.equal(readOutfit(wrong), undefined);
});

void test("says once where everything is, also when a piece is missing", () => {
  assert.equal(
    findOnePlace({ pieces: [piece("in the bags"), piece(), piece("in the bags")] }),
    "in the bags",
  );
  assert.equal(
    findOnePlace({ pieces: [piece("in the bags"), piece("in the armoire")] }),
    undefined,
  );
  assert.equal(findOnePlace({ pieces: [piece()] }), undefined);
});

void test("the card says what the game did, and what is different from the outfit", () => {
  assert.deepEqual(describePress({ problem: "Not now." }), ["Not now."]);
  assert.deepEqual(describePress({ shown: true }), ["It’s on you, in the game."]);
  assert.deepEqual(describePress({ filled: true, notes: ["The hat keeps its dye."] }), [
    "It’s on the plate. If you like it, save it in the game.",
    "The hat keeps its dye.",
  ]);
  assert.deepEqual(describePress({}), []);
});
